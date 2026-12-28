import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CircleAlert,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  Lock,
  ShieldCheck,
  TriangleAlert,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { links } from '../config/links'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { btnPrimary, cn, externalLinkProps } from '../lib/ui'
import { KanjiMark } from '../components/Brand'
import {
  browserRecoveryDeps,
  createRecoveryFlow,
  type RecoveryFlow,
  type RecoveryFlowState,
} from '../lib/passwordReset'

const MIN_LENGTH = 8

/** Forced-dark brand panel shared by every state of the reset flow. */
function BrandPanel() {
  return (
    <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#09090b] p-9 text-white lg:flex xl:p-11">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.34),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-[0.14] [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_bottom_left,black,transparent_72%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-4 select-none font-serif text-[230px] leading-none tracking-[0.04em] text-white/[0.04]"
      >
        斬月
      </span>

      <div className="relative flex items-center gap-3">
        <img
          src="/brand/zangetsu-mark.png"
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 rounded-[12px] object-cover ring-1 ring-white/15"
        />
        <span className="text-[1.35rem] font-bold leading-none tracking-[-0.04em]">
          ZANGE<span className="text-[#f87171]">†</span>SU
        </span>
        <span className="ml-1 h-4 w-px bg-white/15" aria-hidden="true" />
        <KanjiMark className="text-white/45" />
      </div>

      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[13px] font-medium text-white/70">
          <KeyRound className="h-3.5 w-3.5 text-[#f87171]" aria-hidden="true" />
          Account recovery
        </span>
        <h2 className="mt-6 font-display text-[2.6rem] xl:text-[3.1rem]">Back in, in one quiet step.</h2>
        <p className="mt-4 max-w-sm text-[1.0625rem] leading-relaxed text-white/65">
          Pick a new password for your Zangetsu account. Your library, trackers and watch history stay
          exactly as you left them.
        </p>

        <ul className="mt-8 space-y-3">
          {[
            'At least 8 characters — longer is better.',
            'Something you haven’t used on Zangetsu before.',
            'A password manager makes it effortless.',
          ].map((tip) => (
            <li key={tip} className="flex items-start gap-3 text-[0.875rem] leading-relaxed text-white/65">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#f87171]">
                <Check className="h-3 w-3" strokeWidth={2.8} aria-hidden="true" />
              </span>
              {tip}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative flex items-center gap-2.5 text-xs font-medium text-white/40">
        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        Free &amp; open source · GPL-3.0 · No ads, no trackers
      </div>
    </aside>
  )
}

function InvalidLink({ message }: { message: string }) {
  return (
    <div>
      <span className="flex h-14 w-14 items-center justify-center rounded-[1rem] bg-accent-soft text-accent-ink">
        <TriangleAlert className="h-6 w-6" aria-hidden="true" />
      </span>
      <p className="mt-6 text-[13px] font-medium text-faint">Reset password</p>
      <h1 className="mt-2 font-display text-[2.3rem] text-ink sm:text-[2.75rem]">
        This link won&apos;t work.
      </h1>
      <p className="mt-3.5 text-[1.0625rem] leading-relaxed text-muted" role="alert">
        {message}
      </p>

      <div className="mt-6 rounded-[1.35rem] border border-ink/8 bg-surface p-5 dark:border-white/10">
        <p className="text-[13px] font-medium text-faint">How to get a fresh link</p>
        <ol className="mt-3.5 space-y-3">
          {[
            'Open the Zangetsu app and head to the sign-in screen.',
            'Choose “Forgot password” and enter your account email.',
            'Open the new link from your inbox on this device — it brings you right back here.',
          ].map((step, index) => (
            <li key={step} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-muted">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[0.45rem] border border-ink/10 bg-white font-mono text-[10.5px] font-medium text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                {index + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Link to="/" className={cn(btnPrimary, 'px-5')}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to zangetsu.online
        </Link>
        <a
          href={links.community.discord}
          {...externalLinkProps}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/20 bg-canvas px-5 text-[0.9375rem] font-medium text-ink transition-colors hover:border-ink/45 hover:bg-surface dark:border-white/20 dark:hover:border-white/45"
        >
          Need help?
          <ArrowUpRight className="h-4 w-4 text-faint" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}

export function ResetPasswordPage() {
  useDocumentTitle(
    'Reset your password — Zangetsu',
    'Choose a new password for your Zangetsu account. Reset links are securely verified with Zangetsu’s account service.',
  )

  const location = useLocation()
  const flowRef = useRef<RecoveryFlow | null>(null)
  const [flowState, setFlowState] = useState<RecoveryFlowState>({
    status: 'verifying',
    message: '',
    canSubmit: false,
  })

  useEffect(() => {
    let cancelled = false
    const flow = createRecoveryFlow(
      { search: location.search, hash: location.hash },
      browserRecoveryDeps(),
    )
    flowRef.current = flow
    const unsubscribe = flow.subscribe(setFlowState)
    // Sync the initial snapshot after mount so React's effect phase stays pure.
    queueMicrotask(() => {
      if (!cancelled) setFlowState(flow.getState())
    })
    return () => {
      cancelled = true
      unsubscribe()
      flow.destroy()
      if (flowRef.current === flow) flowRef.current = null
    }
  }, [location.search, location.hash])

  const status = flowState.status
  const error = flowState.message

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [touched, setTouched] = useState(false)

  const longEnough = password.length >= MIN_LENGTH
  const matches = confirm.length > 0 && confirm === password
  const canSubmit = longEnough && matches && flowState.canSubmit && status !== 'submitting'

  const passwordError = useMemo(() => {
    if (!touched) return ''
    if (!password) return 'Choose a new password.'
    if (!longEnough) return `Password must be at least ${MIN_LENGTH} characters.`
    return ''
  }, [touched, password, longEnough])

  const confirmError = useMemo(() => {
    if (!touched) return ''
    if (!confirm) return 'Re-enter your new password.'
    if (!matches) return 'Passwords do not match.'
    return ''
  }, [touched, confirm, matches])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTouched(true)
    await flowRef.current?.submit(password, confirm)
  }

  return (
    <div className="relative overflow-hidden py-10 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(58%_58%_at_50%_0%,rgba(220,38,38,0.11),rgba(220,38,38,0.04)_46%,transparent_76%)] dark:bg-[radial-gradient(58%_56%_at_50%_0%,rgba(220,38,38,0.2),rgba(220,38,38,0.06)_46%,transparent_76%)]"
      />
      <div className="wrap">
        <div className="mx-auto max-w-[68rem]">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>

          <div className="overflow-hidden rounded-[1.9rem] border border-ink/10 bg-canvas shadow-lift dark:border-white/10 md:rounded-[2.25rem]">
            <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
              <BrandPanel />

              {/* Form side */}
              <div className="relative px-5 py-8 sm:px-10 sm:py-11 lg:px-12 xl:px-14">
                {status === 'invalid' ? (
                  <InvalidLink message={flowState.message} />
                ) : status === 'success' ? (
                  <div role="status" aria-live="polite">
                    <span className="flex h-14 w-14 items-center justify-center rounded-[1rem] bg-crimson text-white">
                      <Check className="h-7 w-7" strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    <p className="mt-6 text-[13px] font-medium text-faint">All done</p>
                    <h1 className="mt-2 font-display text-[2.3rem] text-ink sm:text-[2.75rem]">
                      Password updated.
                    </h1>
                    <p className="mt-3.5 text-[1.0625rem] leading-relaxed text-muted">
                      ✓ Password updated. Open the Zangetsu app and sign in.
                    </p>

                    <div className="mt-6 rounded-[1.35rem] border border-ink/8 bg-surface p-5 dark:border-white/10">
                      <p className="flex items-center gap-2.5 text-[0.9375rem] font-medium tracking-[-0.015em] text-ink">
                        <Lock className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                        A couple of things to know
                      </p>
                      <ul className="mt-3 space-y-2.5 text-[0.9375rem] leading-relaxed text-muted">
                        <li>Use the new password the next time you sign in on any device.</li>
                        <li>This reset link can&apos;t be used again — you can close this tab safely.</li>
                        <li>Your library, trackers and downloads are untouched.</li>
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Link to="/" className={cn(btnPrimary, 'px-5')}>
                        Back to zangetsu.online
                      </Link>
                      <Link
                        to="/guide"
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/20 bg-canvas px-5 text-[0.9375rem] font-medium text-ink transition-colors hover:border-ink/45 hover:bg-surface dark:border-white/20 dark:hover:border-white/45"
                      >
                        Open the setup guide
                      </Link>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-[13px] font-medium text-faint">Reset password</p>
                    <h1 className="mt-2 font-display text-[2.3rem] text-ink sm:text-[2.75rem]">
                      Set a new password.
                    </h1>
                    <p className="mt-3.5 text-[1.0625rem] leading-relaxed text-muted">
                      Choose something new for your Zangetsu account. It needs to be at least{' '}
                      {MIN_LENGTH} characters long.
                    </p>

                    <form className="mt-7 space-y-5" onSubmit={handleSubmit} noValidate>
                      {/* New password */}
                      <div>
                        <label htmlFor="new-password" className="mb-2 block text-sm font-medium text-ink">
                          New password
                        </label>
                        <div className="relative">
                          <input
                            id="new-password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            autoCapitalize="none"
                            autoCorrect="off"
                            spellCheck={false}
                            placeholder={`At least ${MIN_LENGTH} characters`}
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            onBlur={() => setTouched(true)}
                            disabled={status === 'submitting'}
                            aria-invalid={Boolean(passwordError)}
                            aria-describedby={passwordError ? 'new-password-error' : 'password-rules'}
                            className="form-input pr-12"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((shown) => !shown)}
                            aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
                            aria-pressed={showPassword}
                            className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-faint transition-colors hover:bg-surface hover:text-ink"
                          >
                            {showPassword ? (
                              <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" />
                            ) : (
                              <Eye className="h-[18px] w-[18px]" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                        {passwordError ? (
                          <p id="new-password-error" role="alert" className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-accent-ink">
                            <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                            {passwordError}
                          </p>
                        ) : (
                          <p id="password-rules" className="mt-2 text-xs text-faint">
                            Use a mix of letters, numbers and symbols if you can.
                          </p>
                        )}
                      </div>

                      {/* Confirm password */}
                      <div>
                        <label htmlFor="confirm-password" className="mb-2 block text-sm font-medium text-ink">
                          Confirm password
                        </label>
                        <div className="relative">
                          <input
                            id="confirm-password"
                            name="confirm-password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            autoCapitalize="none"
                            autoCorrect="off"
                            spellCheck={false}
                            placeholder="Re-enter password"
                            value={confirm}
                            onChange={(event) => setConfirm(event.target.value)}
                            onBlur={() => setTouched(true)}
                            disabled={status === 'submitting'}
                            aria-invalid={Boolean(confirmError)}
                            aria-describedby={confirmError ? 'confirm-password-error' : 'password-match'}
                            className={cn('form-input pr-12', matches && 'border-crimson/50')}
                          />
                          <span
                            className="pointer-events-none absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center"
                            aria-hidden="true"
                          >
                            {matches ? (
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-crimson text-white">
                                <Check className="h-3.5 w-3.5" strokeWidth={3} />
                              </span>
                            ) : (
                              <Lock className="h-[17px] w-[17px] text-faint" />
                            )}
                          </span>
                        </div>
                        {confirmError ? (
                          <p id="confirm-password-error" role="alert" className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-accent-ink">
                            <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                            {confirmError}
                          </p>
                        ) : (
                          <p id="password-match" className="mt-2 text-xs text-faint">
                            Type the same password again to confirm.
                          </p>
                        )}
                      </div>

                      {/* Live requirements */}
                      <ul className="grid gap-2 rounded-[1.25rem] border border-ink/8 bg-surface p-4 dark:border-white/10 sm:grid-cols-2">
                        {[
                          { ok: longEnough, label: `At least ${MIN_LENGTH} characters` },
                          { ok: matches, label: 'Both passwords match' },
                        ].map((rule) => (
                          <li
                            key={rule.label}
                            className={cn(
                              'flex items-center gap-2 text-[13px] font-medium transition-colors',
                              rule.ok ? 'text-ink' : 'text-faint',
                            )}
                          >
                            <span
                              className={cn(
                                'flex h-4.5 h-5 w-5 items-center justify-center rounded-full border transition-colors',
                                rule.ok ? 'border-crimson bg-crimson text-white' : 'border-line-strong bg-canvas',
                              )}
                              aria-hidden="true"
                            >
                              {rule.ok && <Check className="h-3 w-3" strokeWidth={3} />}
                            </span>
                            {rule.label}
                            <span className="sr-only">{rule.ok ? '— met' : '— not met yet'}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Server / network error */}
                      {status === 'error' && error && (
                        <div
                          role="alert"
                          className="flex items-start gap-3 rounded-[1.15rem] border border-crimson/25 bg-accent-soft p-4 text-[0.875rem] leading-relaxed text-ink"
                        >
                          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                          <div>
                            <p className="font-medium">{error}</p>
                            <p className="mt-1 text-[13px] text-muted">
                              Links are single-use and expire after a while. If this keeps failing, request a fresh one
                              from the app.
                            </p>
                          </div>
                        </div>
                      )}

                      {status === 'verifying' && (
                        <p role="status" className="text-center text-[13px] font-medium text-muted">
                          Verifying your reset link…
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={status === 'submitting' || !flowState.canSubmit}
                        aria-busy={status === 'submitting'}
                        className={cn(
                          btnPrimary,
                          'h-12 w-full px-6',
                          !canSubmit && status !== 'submitting' && 'opacity-80',
                        )}
                      >
                        {status === 'submitting' ? (
                          <>
                            <LoaderCircle className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
                            Updating password…
                          </>
                        ) : (
                          <>
                            <KeyRound className="h-[18px] w-[18px]" aria-hidden="true" />
                            Reset password
                          </>
                        )}
                      </button>

                      <p className="text-center text-xs leading-relaxed text-faint">
                        Remembered it after all?{' '}
                        <Link to="/" className="font-medium text-muted underline decoration-line-strong underline-offset-4 hover:text-ink">
                          Back to zangetsu.online
                        </Link>
                        . Reset links are single-use and expire, so request a fresh one from the app if this one stops
                        working.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-faint">
            Having trouble resetting your password?{' '}
            <a
              href={links.community.discord}
              {...externalLinkProps}
              className="font-medium text-muted underline decoration-line-strong underline-offset-4 hover:text-ink"
            >
              Ask the community on Discord
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
