import test from 'node:test'
import assert from 'node:assert/strict'
import { isHuman } from '../api/_lib/turnstile.js'

test('refuses a missing token and follows Cloudflare verdicts', async (t) => {
  process.env.TURNSTILE_SECRET_KEY = 'secret'
  let success = false
  t.mock.method(globalThis, 'fetch', async () => Response.json({ success }))
  assert.equal(await isHuman(''), false)
  assert.equal(await isHuman('token'), false)
  success = true
  assert.equal(await isHuman('token'), true)
})

test('cannot be skipped when real codes are sent', async () => {
  delete process.env.TURNSTILE_SECRET_KEY
  process.env.VERIFY_PROVIDER = 'verifyway'
  await assert.rejects(isHuman('token'))
  process.env.VERIFY_PROVIDER = 'console'
  assert.equal(await isHuman(undefined), true)
})
