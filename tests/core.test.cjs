const test=require('node:test');const assert=require('node:assert/strict');const core=require('../dist/core.js');
test('new cards: four stable review intervals and immutable input',()=>{
  const p={introduced:false,repetitions:0,lapses:0,interval:0,due:0,starred:true};
  for(const [rating,delay] of [['again',60000],['hard',600000],['good',86400000],['easy',3*86400000]]){
    const next=core.schedule(p,rating,1000);assert.equal(next.due,1000+delay);assert.equal(next.starred,true);assert.equal(next.introduced,true);
  }assert.equal(p.introduced,false);
});
test('hard does not pretend a word is learned; again resets interval',()=>{
  let p=core.schedule({},'good',0);p=core.schedule(p,'easy',0);p=core.schedule(p,'easy',0);assert.equal(p.interval,9);
  p=core.schedule(p,'hard',10);assert.equal(p.interval,0);assert.equal(core.vocabularyStats({x:p},10).mastered,0);
  p=core.schedule(p,'again',20);assert.equal(p.repetitions,0);assert.equal(p.lapses,1);
});
test('schedule caps intervals and rejects invalid ratings',()=>{assert.equal(core.schedule({interval:365},'easy',0).interval,365);assert.throws(()=>core.schedule({},'wrong',0));});
test('grading handles capitalization and keeps plurality significant',()=>{
  const q=[{id:'a',answers:['reservations'],explanation:'plural'},{id:'b',answers:['12','twelve'],explanation:'number'}];
  assert.equal(core.grade(q,{a:' Reservations ',b:'twelve'}).correct,2);assert.equal(core.grade(q,{a:'reservation'}).correct,0);
});
test('streak respects yesterday, gaps and local dates',()=>{assert.equal(core.streak(['2026-09-29','2026-09-28'],new Date(2026,8,30,12)),2);assert.equal(core.streak(['2026-09-27'],new Date(2026,8,30)),0);});
test('state migration keeps drafts and unknown data, rejects future versions',()=>{const p={version:1,drafts:{x:{text:'Keep me'}},extra:'keep'};assert.equal(core.migrate(p).drafts.x.text,'Keep me');assert.equal(core.migrate(p).extra,'keep');assert.throws(()=>core.migrate({version:999}));assert.deepEqual(core.migrate(null).attempts,[]);});
test('word counter and timer edge cases',()=>{assert.equal(core.wordCount('  '),0);assert.equal(core.wordCount('One\n two three.'),3);assert.equal(core.clock(-3),'00:00');assert.equal(core.clock(61),'01:01');});
