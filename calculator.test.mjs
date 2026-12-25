import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

// Run the actual calculator engine offline. No duplicated implementation or build step.
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const source = read('calculator.html').match(/<script id="model">([\s\S]*?)<\/script>/)[1]
const {run, defaults, csvFor} = runInNewContext(source + '\n;({run,defaults,csvFor})')
const calc = (changes={}) => run({...defaults,...changes})
// The published CSV snapshot uses unquoted fields with no embedded commas.
const [headers,...lines] = read('surplus-lines-filings.csv').trimEnd().split(/\r?\n/).map(s=>s.split(','))
const rows = lines.map(r=>{
  assert.equal(r.length,headers.length)
  return Object.fromEntries(headers.map((name,i)=>[name,r[i]]))
})
test('CSV export includes the methodology and version',()=>{
  const text = csvFor(calc())
  assert.ok(text.includes('https://actigy.com/resources/'))
  assert.ok(text.includes('1.0.0'))
})
test('negative, empty and nonfinite numeric inputs are rejected',()=>{
  for(const n of [-1,'',Infinity,NaN]) assert.throws(()=>calc({volume:n}))
})

test('800 submissions and 120 exceptions use 5,000 minutes',()=>{
  assert.equal(calc().value,'83 h 20 min')
  assert.equal(calc().out.exception_hours,30)
  assert.equal(calc({exceptions:80}).value,'73 h 20 min')
})
test('intake is counted once in both timing conventions',()=>{
  assert.equal(calc({volume:10,exceptions:2}).value,'1 h 10 min')
  assert.equal(calc({volume:10,exceptions:2,mode:1}).value,'1 h 2 min')
  assert.equal(calc({volume:0,exceptions:0}).out.total_hours,0)
})
test('reject inconsistent counts and durations',()=>{
  for(const x of [{exceptions:801},{mode:1,duration:3},{volume:0.1},{line:10}]) assert.throws(()=>calc(x))
})
test('market data tracks all ten lines and never changes the chosen volume',()=>{
  assert.equal(rows.length,10)
  rows.forEach((row,line)=>{
    const r=calc({line}).out
    assert.equal(r.total_hours,calc().out.total_hours)
    assert.equal(r.line_name,row.business_line)
    assert.equal(r.filing_change_pct.toFixed(2),row.filing_change_pct)
    assert.equal(r.per_filing_change_pct.toFixed(2),row.per_filing_change_pct)
    assert.equal(row.filings_h1_2026-row.filings_h1_2025,Number(row.filing_change))
    for (const year of [2025,2026]) {
      assert.equal((row['premium_usd_h1_'+year]/row['filings_h1_'+year]).toFixed(2),row['usd_per_filing_'+year])
    }
  })
})
test('source row sums stay distinct from printed totals',()=>{
  const sum=k=>rows.reduce((s,r)=>s+Number(r[k]),0)
  assert.equal(3663960-sum('filings_h1_2025'),1)
  assert.equal(4281444-sum('filings_h1_2026'),0)
  assert.equal(46267052597-sum('premium_usd_h1_2025'),2)
  assert.equal(47583194507-sum('premium_usd_h1_2026'),2)
})
