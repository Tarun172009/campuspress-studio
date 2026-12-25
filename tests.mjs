import {normalize,build,samples,audit,limits,fixDraft,SCHOOL} from './compose.mjs'
import assert from 'node:assert/strict'
for(let n of [SCHOOL,'SSB','S.S.B.','Stride B-School','STRIDE SCHOOL OF BUSINESS','stride','Stride School of buisness','SSB (Stride School of Business)','Stride Business School','S S B'])assert.equal(normalize(n),SCHOOL,n)
for(let v of [...samples.map(s=>s[1]),'A new campus café opens tomorrow.','SSB is hosting Startup Fest. '+('all students welcome '.repeat(90))+' Register at https://example.com','SSB case challenge '+'xyz '.repeat(990),'SSB is OPEN!!! Register at https://ssb.in/test?a=1&b=2','Meet our alumni in Lab 4 on Friday at 5 PM. Register now.','SSB organised a blood donation drive.']){
let {drafts,changes,input}=build(v)
assert.equal(drafts.length,3);assert.equal(new Set(drafts.map(d=>d.text)).size,3)
assert.equal(normalize(input),input)
assert.ok(audit(drafts).every(c=>c[1]),JSON.stringify(drafts))
for(let [i,d] of drafts.entries()){assert.ok(d.text.includes(SCHOOL)&&Array.from(d.text).length<=limits[i]);assert.ok(d.time&&d.reason);assert.ok(!d.text.includes('at  for'))}
}
assert.ok(build(samples[1][1]).changes.length===4)
for(let i=0;i<3;i++){let {text,changes}=fixDraft('SSB is AWESOME!!! #a #b #c #d #e',i);assert.ok(text.includes(SCHOOL)&&!text.includes('AWESOME')&&changes.length>=3);assert.ok((text.match(/#/g)||[]).length<=[2,4,0][i])}
console.log('Passed name correction, samples, channel formats, long updates, editing, checklist, reasons and times.')
