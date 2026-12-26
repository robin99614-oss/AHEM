import assert from 'node:assert/strict'
import { makeBag } from './bag.ts'

const draw = makeBag(6)
let previous = -1
for (let round = 0; round < 500; round++) {
  const seen = new Set<number>()
  for (let i = 0; i < 6; i++) {
    const n = draw()
    assert.notEqual(n, previous, 'same card twice in a row')
    seen.add((previous = n))
  }
  assert.equal(seen.size, 6, 'a card repeated before all were seen')
}
console.log('bag ok')
