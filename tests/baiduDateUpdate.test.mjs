import {
  BAIDU_DATE_UPDATE_PLACEHOLDER,
  getBaiduDateUpdate
} from '../src/utils/baiduDateUpdate.js'

function assert(cond, msg) {
  if (!cond) throw new Error(msg)
}

const prev = process.env.BAIDU_DATE_UPDATE
delete process.env.BAIDU_DATE_UPDATE

assert(
  getBaiduDateUpdate(new Date('2026-01-01T15:30:00.000Z')) === '2026-01-01',
  'UTC afternoon Jan 1 is still Shanghai Jan 1'
)
assert(
  getBaiduDateUpdate(new Date('2025-12-31T18:00:00.000Z')) === '2026-01-01',
  'UTC eve Dec 31 crosses to Shanghai New Year'
)

process.env.BAIDU_DATE_UPDATE = '2026-06-15'
assert(getBaiduDateUpdate() === '2026-06-15', 'env override')

let threw = false
try {
  process.env.BAIDU_DATE_UPDATE = 'not-a-date'
  getBaiduDateUpdate()
} catch {
  threw = true
}
assert(threw, 'invalid env override throws')

assert(BAIDU_DATE_UPDATE_PLACEHOLDER === '__BAIDU_DATE_UPDATE__', 'placeholder')

if (prev === undefined) delete process.env.BAIDU_DATE_UPDATE
else process.env.BAIDU_DATE_UPDATE = prev

console.log('baiduDateUpdate ok')