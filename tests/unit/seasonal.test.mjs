import assert from 'node:assert/strict'
import test from 'node:test'
import {isChristmasSeason} from '../../lib/seasonal.ts'

test('Christmas decorations turn on in December and end after 6 January',()=>{
  for(const date of ['2026-12-01','2026-12-24','2026-12-31','2027-01-01','2027-01-06']) assert.equal(isChristmasSeason(date),true,date)
  for(const date of ['2026-11-30','2027-01-07','2027-07-12','','2026-12-99']) assert.equal(isChristmasSeason(date),false,date)
})
