import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  createRecoveryFlow,
  isPasswordRecoveryLink,
  parseRecoveryLocation,
} from '../site/src/lib/passwordReset.ts'
import { authConfig } from '../site/src/config/auth.ts'

const cloud = 'https://eogwzrlfoercfwcfwlmv.supabase.co'
const vps = 'https://sb.zangetsu.online'
const jwt = (issuer) =>
  'e30.' + Buffer.from(JSON.stringify({ iss: issuer })).toString('base64url') + '.signature'
const hash = (issuer) =>
  '#' +
  new URLSearchParams({ access_token: jwt(issuer), refresh_token: 'fixture-refresh', type: 'recovery' })
const tick = () => new Promise((resolve) => setImmediate(resolve))

async function page({
  fragment = '',
  search = '',
  sessionError = false,
  verifyDelay,
  updateError = false,
} = {}) {
  const calls = []
  const session = { access_token: 'verified-token', user: { id: 'fixture-user' } }
  const deps = {
    loadSdk(callback) {
      calls.push(['loadSdk'])
      callback()
    },
    createClient(url, anonKey, options) {
      calls.push(['client', url, anonKey, options])
      return {
        auth: {
          async setSession(tokens) {
            calls.push(['setSession', tokens])
            if (verifyDelay) await verifyDelay
            return { data: { session }, error: sessionError ? new Error('Invalid session') : null }
          },
          async verifyOtp(tokens) {
            calls.push(['verifyOtp', tokens])
            if (verifyDelay) await verifyDelay
            return { data: { session }, error: sessionError ? new Error('Invalid link') : null }
          },
          async getUser() {
            calls.push(['getUser'])
            return {
              data: { user: { id: 'fixture-user' } },
              error: sessionError ? new Error('Invalid user') : null,
            }
          },
          async updateUser(value) {
            calls.push(['updateUser', value])
            return {
              data: { user: { id: 'fixture-user' } },
              error: updateError ? new Error('Reset rejected') : null,
            }
          },
        },
        from() {
          return {
            update(values) {
              calls.push(['profileUpdate', values])
              return { eq() { return Promise.resolve({}) } }
            },
          }
        },
      }
    },
  }
  const flow = createRecoveryFlow({ search, hash: fragment }, deps)
  await tick()
  await tick()
  return {
    calls,
    flow,
    async submit(password = 'test-password', confirm = 'test-password') {
      await flow.submit(password, confirm)
      await tick()
      await tick()
    },
  }
}

test('VPS recovery uses its issuer, never the live Cloud default', async () => {
  const p = await page({ fragment: hash(vps + '/auth/v1') })
  assert.equal(p.calls.find((c) => c[0] === 'client')[1], vps)
  assert.equal(p.flow.getState().canSubmit, true)
  await p.submit()
  assert.equal(p.calls.filter((c) => c[0] === 'updateUser').length, 1)
  assert.equal(p.flow.getState().status, 'success')
})

test('Cloud recovery stays on Cloud even when query requests VPS', async () => {
  const p = await page({ fragment: hash(cloud + '/auth/v1'), search: '?auth=vps' })
  assert.equal(p.calls.find((c) => c[0] === 'client')[1], cloud)
  assert.equal(p.flow.getState().canSubmit, true)
})

test('old token-hash links keep Cloud; explicit VPS token-hash links use VPS', async () => {
  for (const [search, url] of [
    ['?token_hash=fixture&type=recovery', cloud],
    ['?token_hash=fixture&type=recovery&auth=vps', vps],
  ]) {
    const p = await page({ search })
    assert.equal(p.calls.find((c) => c[0] === 'client')[1], url)
    assert.equal(p.calls.filter((c) => c[0] === 'verifyOtp').length, 1)
    assert.equal(p.flow.getState().canSubmit, true)
  }
})

test('foreign, malformed and incomplete access-token links never contact Auth', async () => {
  for (const fragment of [
    hash('https://attacker.invalid/auth/v1'),
    hash(vps + '/auth/v1/extra'),
    '#access_token=broken&refresh_token=x&type=recovery',
    '#access_token=' + jwt(vps + '/auth/v1') + '&type=recovery',
  ]) {
    const p = await page({ fragment })
    assert.equal(p.calls.length, 0)
    assert.equal(p.flow.getState().canSubmit, false)
    assert.equal(p.flow.getState().status, 'invalid')
    assert.match(p.flow.getState().message, /link/i)
  }
})

test('unknown token-hash selector and conflicting link formats fail closed', async () => {
  for (const x of [
    { search: '?token_hash=x&type=recovery&auth=https://attacker.invalid' },
    { search: '?token_hash=x&type=recovery', fragment: hash(vps + '/auth/v1') },
    { search: '?token_hash=x&type=recovery&auth=vps&auth=vps' },
    { search: '?token_hash=x&token_hash=y&type=recovery' },
  ]) {
    const p = await page(x)
    assert.equal(p.calls.length, 0)
    assert.equal(p.flow.getState().canSubmit, false)
  }
})

test('submit waits for session verification and cannot run while disabled', async () => {
  let done
  const pending = new Promise((resolve) => {
    done = resolve
  })
  const p = await page({ fragment: hash(vps + '/auth/v1'), verifyDelay: pending })
  assert.equal(p.flow.getState().canSubmit, false)
  await p.submit()
  assert.equal(p.calls.filter((c) => c[0] === 'updateUser').length, 0)
  done()
  await tick()
  await tick()
  assert.equal(p.flow.getState().canSubmit, true)
})

test('invalid sessions keep reset disabled and never submit a new password', async () => {
  const p = await page({ fragment: hash(vps + '/auth/v1'), sessionError: true })
  assert.equal(p.flow.getState().canSubmit, false)
  await p.submit()
  assert.equal(p.calls.filter((c) => c[0] === 'updateUser').length, 0)
  assert.equal(p.flow.getState().status, 'error')
})

test('landing visitors do not initialize Auth', async () => {
  assert.equal(isPasswordRecoveryLink({ search: '', hash: '' }), false)
  assert.equal(parseRecoveryLocation({ search: '', hash: '' }).kind, 'invalid')
  const p = await page()
  assert.equal(p.calls.length, 0)
})

test('a rejected password update can be retried', async () => {
  const p = await page({ fragment: hash(vps + '/auth/v1'), updateError: true })
  await p.submit()
  assert.equal(p.flow.getState().status, 'error')
  assert.equal(p.flow.getState().canSubmit, true)
  await p.submit()
  assert.equal(p.calls.filter((c) => c[0] === 'updateUser').length, 2)
})

test('short and mismatched passwords never reach Auth', async () => {
  const p = await page({ fragment: hash(vps + '/auth/v1') })
  await p.submit('short', 'short')
  assert.equal(p.calls.filter((c) => c[0] === 'updateUser').length, 0)
  assert.match(p.flow.getState().message, /at least 8/i)
  await p.submit('long-password', 'different-password')
  assert.equal(p.calls.filter((c) => c[0] === 'updateUser').length, 0)
  assert.match(p.flow.getState().message, /do not match/i)
  assert.equal(p.flow.getState().canSubmit, true)
})

test('VPS ships only a public anon key and keeps reset sessions isolated', async () => {
  const p = await page({ fragment: hash(vps + '/auth/v1') })
  const client = p.calls.find((c) => c[0] === 'client')
  assert.equal(client[1], vps)
  const payload = JSON.parse(Buffer.from(client[2].split('.')[1], 'base64url').toString())
  assert.equal(payload.role, 'anon')
  assert.equal(client[3].auth.persistSession, false)
  assert.equal(client[3].auth.detectSessionInUrl, false)
  assert.equal(client[3].auth.autoRefreshToken, false)
  assert.equal(client[3].auth.flowType, 'implicit')
  assert.equal(authConfig.cloud.url, cloud)
})

test('provider error descriptions are surfaced without enabling submit', async () => {
  const p = await page({ fragment: '#error_description=Expired+link' })
  assert.equal(p.calls.length, 0)
  assert.equal(p.flow.getState().canSubmit, false)
  assert.match(p.flow.getState().message, /Expired link/)
})
