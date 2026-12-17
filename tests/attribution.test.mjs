import test from 'node:test'
import assert from 'node:assert/strict'
import { attribution } from '../src/attribution.mjs'

test('keeps only campaign fields', () => {
  assert.deepEqual(attribution('https://example.com/?utm_source=email&utm_campaign=June+sale&other=x'),
    {source:'email', campaign:'June sale'})
})
test('handles blank and absent fields', () => {
  assert.deepEqual(attribution('https://example.com/?utm_source=%20'), {source:null, campaign:null})
})
test('rejects invalid and non-web links', () => {
  for (const link of ['bad', 'file:///demo']) assert.throws(() => attribution(link), TypeError)
})
