import test from 'node:test'
import assert from 'node:assert/strict'
import { ipKey } from '../api/_lib/ip.js'

test('IPv4 addresses are kept as they are', () => {
  assert.equal(ipKey('102.16.4.9'), '102.16.4.9')
  assert.equal(ipKey('::ffff:102.16.4.9'), '102.16.4.9')
})

test('IPv6 addresses from the same /64 share one key', () => {
  assert.equal(ipKey('2001:db8:aa:1::5'), ipKey('2001:0DB8:00aa:0001:9f:1:2:3'))
  assert.notEqual(ipKey('2001:db8:aa:1::5'), ipKey('2001:db8:aa:2::5'))
  assert.equal(ipKey('2001:db8::1'), '2001:db8:0:0')
})
