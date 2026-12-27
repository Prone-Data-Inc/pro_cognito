import test from 'node:test'
import assert from 'node:assert/strict'
import { toE164, validateForm, UNDER_AGE_MESSAGE } from '../src/shared/validate.js'

const earner = {
  name: 'Ada', profession: 'Other', profession_other: 'Designer', status_views: '50 – 100',
  age_range: '18 – 24', city: 'Douala', country: 'CM', phone: '6 70 00 00 00', consent: true,
}

test('normalizes phone numbers per country', () => {
  assert.equal(toE164('CM', '6 70 00 00 00'), '+237670000000')
  assert.equal(toE164('NG', '0803 123 4567'), '+2348031234567')
  assert.equal(toE164('CI', '07 01 02 03 04'), '+2250701020304')
  assert.equal(toE164('CM', 'abc'), null)
  assert.equal(toE164('FR', '06 12 34 56 78'), '+33612345678')
  assert.equal(toE164('GB', '07400 123456'), '+447400123456')
  assert.equal(toE164('US', '1 (202) 555-0123'), '+12025550123')
  assert.equal(toE164('CA', '514 555 0123'), '+15145550123')
  assert.equal(toE164('XX', '612345678'), null)
})

test('accepts a complete form and keeps the "Other" text', () => {
  const { errors, data } = validateForm('earn', earner)
  assert.deepEqual(errors, {})
  assert.equal(data.profession, 'Designer')
  assert.equal(data.phone, '+237670000000')
  assert.ok(!('consent' in data) && !('profession_other' in data))
})

test('refuses minors, unknown choices and missing consent', () => {
  const { errors } = validateForm('earn', { ...earner, age_range: 'Under 18', status_views: 'a billion', consent: false })
  assert.equal(errors.age_range, UNDER_AGE_MESSAGE)
  assert.ok(errors.status_views && errors.consent)
})

test('email is optional for businesses but checked when given', () => {
  assert.equal(validateForm('business', {}).errors.email, undefined)
  assert.ok(validateForm('business', { email: 'nope' }).errors.email)
})
