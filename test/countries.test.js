import test from 'node:test'
import assert from 'node:assert/strict'
import { localizedCountries, searchCountries } from '../src/shared/countries.js'
import { pickLanguage } from '../src/i18n/languages.js'

const codes = (lang, query) => searchCountries(localizedCountries(lang), query).map((c) => c.code)

test('finds countries by dial code, name or accent-free spelling', () => {
  assert.deepEqual(codes('en', '+237'), ['CM'])
  assert.deepEqual(codes('en', 'cote'), ['CI'])
  assert.equal(codes('fr', 'senegal')[0], 'SN')
  assert.equal(codes('fr', 'allem')[0], 'DE')
  assert.equal(codes('fr', 'germany')[0], 'DE') // the English name works too
  assert.equal(codes('en', 'niger')[0], 'NE')
  assert.deepEqual(codes('en', 'zzz'), [])
})

test('follows the phone language, falling back to English', () => {
  assert.equal(pickLanguage(['fr-CM', 'en-US']), 'fr')
  assert.equal(pickLanguage(['de-DE', 'fr-FR']), 'fr')
  assert.equal(pickLanguage(['en-NG', 'fr']), 'en')
  assert.equal(pickLanguage(['sw-KE']), 'en')
  assert.equal(pickLanguage([null, undefined, 'FR']), 'fr')
})
