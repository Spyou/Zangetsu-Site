/**
 * Supabase password-recovery flow used by zangetsu.online.
 *
 * Ported from the live static site's inline recovery script so the exact same
 * security rules are testable in Node and reusable by the React reset page:
 * - Only the JWT issuer (or an explicit `auth=vps` selector for token-hash
 *   links) chooses between the Cloud and VPS backends.
 * - Foreign, malformed, incomplete or conflicting links fail closed.
 * - The SDK is loaded lazily, only on a recovery link.
 * - Reset sessions are isolated (no URL detection, no persistence).
 */

import { authConfig } from '../config/auth.ts'

export interface RecoveryLocation {
  search: string
  hash: string
}

interface AuthResult<T> {
  data?: T
  error?: { message?: string } | null
}

export interface SupabaseAuthClient {
  auth: {
    verifyOtp(args: { token_hash: string; type: 'recovery' }): Promise<AuthResult<{ session?: unknown }>>
    setSession(args: {
      access_token: string
      refresh_token: string
    }): Promise<AuthResult<{ session?: unknown }>>
    getUser(): Promise<AuthResult<{ user?: { id?: string } }>>
    updateUser(args: { password: string }): Promise<AuthResult<{ user?: { id?: string } }>>
  }
  from(table: string): {
    update(values: Record<string, unknown>): {
      eq(column: string, value: string): PromiseLike<unknown>
    }
  }
}

export interface RecoveryDeps {
  loadSdk: (callback: (error?: Error) => void) => void
  createClient: (
    url: string,
    anonKey: string,
    options: {
      auth: {
        detectSessionInUrl: boolean
        persistSession: boolean
        autoRefreshToken: boolean
        flowType: 'implicit'
      }
    },
  ) => SupabaseAuthClient
}

export type RecoveryPlan =
  | { kind: 'invalid'; message: string }
  | {
      kind: 'ready'
      authUrl: string
      authKey: string
      flow: 'token_hash'
      tokenHash: string
    }
  | {
      kind: 'ready'
      authUrl: string
      authKey: string
      flow: 'access_token'
      accessToken: string
      refreshToken: string
    }

export type RecoveryStatus = 'invalid' | 'verifying' | 'ready' | 'submitting' | 'success' | 'error'

export interface RecoveryFlowState {
  status: RecoveryStatus
  message: string
  canSubmit: boolean
}

export interface RecoveryFlow {
  getState: () => RecoveryFlowState
  subscribe: (listener: (state: RecoveryFlowState) => void) => () => void
  submit: (password: string, confirm: string) => Promise<void>
  destroy: () => void
}

function decodeErrorDescription(raw: string): string {
  try {
    return decodeURIComponent(raw.replace(/\+/g, ' '))
  } catch {
    return raw
  }
}

function decodeJwtIssuer(token: string): string {
  const pieces = token.split('.')
  if (pieces.length !== 3) throw new Error('Invalid token')
  const payload = pieces[1].replace(/-/g, '+').replace(/_/g, '/')
  const padded = payload.padEnd(Math.ceil(payload.length / 4) * 4, '=')
  const decoded = JSON.parse(atob(padded)) as { iss?: unknown }
  if (typeof decoded.iss !== 'string') throw new Error('Missing issuer')
  return decoded.iss
}

/** True when the URL looks like a Supabase password-recovery link. */
export function isPasswordRecoveryLink(location: RecoveryLocation): boolean {
  const qp = new URLSearchParams(location.search)
  const hp = new URLSearchParams((location.hash || '').replace(/^#/, ''))
  return Boolean(
    hp.get('access_token') ||
      hp.get('type') === 'recovery' ||
      (qp.get('token_hash') && qp.get('type') === 'recovery') ||
      qp.get('error_description') ||
      qp.get('error') ||
      hp.get('error_description') ||
      hp.get('error'),
  )
}

/** Decide which backend to trust without ever contacting it. */
export function parseRecoveryLocation(location: RecoveryLocation): RecoveryPlan {
  if (!isPasswordRecoveryLink(location)) {
    return { kind: 'invalid', message: 'Invalid or expired reset link. Request a new one from the app.' }
  }

  const qp = new URLSearchParams(location.search)
  const hp = new URLSearchParams((location.hash || '').replace(/^#/, ''))
  const tokenHash = qp.get('token_hash')
  const accessToken = hp.get('access_token')
  const refreshToken = hp.get('refresh_token')
  const errDesc =
    hp.get('error_description') ||
    qp.get('error_description') ||
    hp.get('error') ||
    qp.get('error')

  if (errDesc) {
    return {
      kind: 'invalid',
      message: `${decodeErrorDescription(String(errDesc))} — request a new reset email from the app.`,
    }
  }

  try {
    // Duplicate parameters are a classic way to smuggle conflicting selectors.
    for (const params of [qp, hp]) {
      for (const key of ['auth', 'token_hash', 'type', 'access_token', 'refresh_token']) {
        if (params.getAll(key).length > 1) throw new Error('Duplicate recovery parameter')
      }
    }

    let useVps = false
    if (tokenHash) {
      if (accessToken || (qp.has('auth') && qp.get('auth') !== 'cloud' && qp.get('auth') !== 'vps')) {
        throw new Error('Invalid reset link')
      }
      useVps = qp.get('auth') === 'vps'
    } else {
      if (!accessToken || !refreshToken || hp.get('type') !== 'recovery') {
        throw new Error('Invalid reset link')
      }
      const issuer = decodeJwtIssuer(accessToken)
      if (issuer === authConfig.vps.issuer) useVps = true
      else if (issuer !== authConfig.cloud.issuer) throw new Error('Unknown reset link')
    }

    const target = useVps ? authConfig.vps : authConfig.cloud
    if (tokenHash) {
      return {
        kind: 'ready',
        authUrl: target.url,
        authKey: target.anonKey,
        flow: 'token_hash',
        tokenHash,
      }
    }
    return {
      kind: 'ready',
      authUrl: target.url,
      authKey: target.anonKey,
      flow: 'access_token',
      accessToken: accessToken!,
      refreshToken: refreshToken!,
    }
  } catch {
    return { kind: 'invalid', message: 'Invalid reset link. Request a new one from the app.' }
  }
}

/** Browser implementation: loads the Supabase SDK only when needed. */
export function browserRecoveryDeps(): RecoveryDeps {
  return {
    loadSdk(callback) {
      const win = window as Window & { supabase?: unknown }
      if (win.supabase) {
        callback()
        return
      }
      const script = document.createElement('script')
      script.src = authConfig.sdkUrl
      script.onload = () => callback()
      script.onerror = () => callback(new Error('network'))
      document.head.appendChild(script)
    },
    createClient(url, anonKey, options) {
      const win = window as unknown as Window & {
        supabase: { createClient: RecoveryDeps['createClient'] }
      }
      return win.supabase.createClient(url, anonKey, options)
    },
  }
}

/**
 * Creates the stateful recovery controller shared by the React page and tests.
 * `submit` is gated on a verified session, but stays retryable after a rejected
 * password update — matching the live static page.
 */
export function createRecoveryFlow(location: RecoveryLocation, deps: RecoveryDeps): RecoveryFlow {
  const plan = parseRecoveryLocation(location)
  const listeners = new Set<(state: RecoveryFlowState) => void>()
  let disposed = false
  let verified = false
  let client: SupabaseAuthClient | null = null
  let state: RecoveryFlowState =
    plan.kind === 'invalid'
      ? { status: 'invalid', message: plan.message, canSubmit: false }
      : { status: 'verifying', message: '', canSubmit: false }

  const setState = (next: RecoveryFlowState) => {
    if (disposed) return
    state = next
    for (const listener of listeners) listener(state)
  }

  if (plan.kind === 'ready') {
    deps.loadSdk((error) => {
      if (disposed) return
      if (error || !deps.createClient) {
        setState({
          status: 'error',
          message: "Couldn't load the reset library — check your connection and reload the page.",
          canSubmit: false,
        })
        return
      }
      try {
        client = deps.createClient(plan.authUrl, plan.authKey, {
          auth: {
            detectSessionInUrl: false,
            persistSession: false,
            autoRefreshToken: false,
            flowType: 'implicit',
          },
        })
      } catch {
        setState({
          status: 'error',
          message: "Couldn't load the reset library — check your connection and reload the page.",
          canSubmit: false,
        })
        return
      }

      const verification =
        plan.flow === 'token_hash'
          ? client.auth.verifyOtp({ token_hash: plan.tokenHash, type: 'recovery' })
          : client.auth.setSession({
              access_token: plan.accessToken,
              refresh_token: plan.refreshToken,
            })

      verification
        .then((result) => {
          if (result.error || !result.data || !result.data.session) {
            throw new Error('Invalid recovery session')
          }
          return client!.auth.getUser()
        })
        .then((result) => {
          if (result.error || !result.data || !result.data.user) {
            throw new Error('Invalid recovery user')
          }
          verified = true
          setState({ status: 'ready', message: '', canSubmit: true })
        })
        .catch(() => {
          verified = false
          setState({
            status: 'error',
            message: "This link has expired or couldn't be verified. Request a new reset email from the app.",
            canSubmit: false,
          })
        })
    })
  }

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    async submit(password, confirm) {
      if (password.length < 8) {
        setState({
          status: 'error',
          message: 'Password must be at least 8 characters.',
          canSubmit: verified,
        })
        return
      }
      if (password !== confirm) {
        setState({ status: 'error', message: 'Passwords do not match.', canSubmit: verified })
        return
      }
      if (!verified || !client) {
        setState({
          status: 'error',
          message: 'Verify your reset link before updating the password.',
          canSubmit: false,
        })
        return
      }

      setState({ status: 'submitting', message: 'Updating…', canSubmit: false })
      try {
        const result = await client.auth.updateUser({ password })
        if (result.error) {
          setState({
            status: 'error',
            message: result.error.message || 'Reset failed — the link may have expired. Request a new one.',
            canSubmit: true,
          })
          return
        }
        const uid = result.data?.user?.id
        if (uid) {
          try {
            await client.from('profiles').update({ needs_password_capture: false }).eq('id', uid)
          } catch {
            /* Best-effort: never block password reset on profile cleanup. */
          }
        }
        setState({
          status: 'success',
          message: 'Password updated. Open the Zangetsu app and sign in.',
          canSubmit: false,
        })
      } catch {
        setState({ status: 'error', message: 'Network error. Please try again.', canSubmit: true })
      }
    },
    destroy() {
      disposed = true
      listeners.clear()
    },
  }
}
