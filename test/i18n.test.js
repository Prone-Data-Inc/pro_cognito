import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import fr from '../src/i18n/fr.js'
import { FORMS } from '../src/shared/options.js'

const assertTranslated = (texts) => assert.deepEqual(texts.filter((text) => !(text in fr)), [])

test('every question and choice has a French translation', () => {
  const fields = Object.values(FORMS).flatMap((form) => form.fields)
  assertTranslated(fields.flatMap((f) => [f.label, f.otherLabel, f.placeholder, ...(f.options || [])]).filter(Boolean))
})

test('every literal t() call has a French translation', () => {
  const files = ['src/components', 'src/pages'].flatMap((dir) => readdirSync(dir).map((name) => `${dir}/${name}`))
  assertTranslated(files.flatMap((file) => [...readFileSync(file, 'utf8').matchAll(/\bt\('([^']+)'\)/g)].map((m) => m[1])))
})
