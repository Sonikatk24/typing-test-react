import test from 'node:test'
import assert from 'node:assert'
import { accuracy } from '../src/logic.js'

test('accuracy', () => {
  assert.strictEqual(accuracy('ab','ax'), 50)
})
