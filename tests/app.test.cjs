const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'../dist');
// jsdom evals use separate lexical scopes; load the classic scripts together as in a page.
function boot(storage={}){
  const dom=new JSDOM(fs.readFileSync(path.join(root,'index.html'),'utf8'),{url:'http://localhost/#home',runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window;w.confirm=()=>true;w.URL.createObjectURL=()=> 'blob:test';w.URL.revokeObjectURL=()=>{};
  // jsdom has no audio output. Exercise player UI in the real browser separately.
  w.HTMLMediaElement.prototype.pause=function(){};
  for(const [key,value]of Object.entries(storage))w.localStorage.setItem(key,value);
  w.eval(['core.js','cards.js','practice-data.js','prep-services.js','app.js','prep.js'].map(file=>fs.readFileSync(path.join(root,file),'utf8')).join('\n')+';window.testServices=PrepServices;');
  return {w,d:w.document,close:()=>w.close()};
}
const submit=(w,form)=>form.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
const input=(w,el,value)=>{el.value=value;el.dispatchEvent(new w.Event('input',{bubbles:true}));};
const saved=w=>Object.fromEntries(Array.from({length:w.localStorage.length},(_,i)=>{const key=w.localStorage.key(i);return[key,w.localStorage.getItem(key)];}));
test('onboarding preserves legacy progress and settings survive reload',()=>{
  const legacy={direction:'en-ru',progress:{g01:{introduced:true,interval:9,repetitions:3,lapses:0,due:9999999999999,starred:true}},studyDays:['2026-09-29'],daily:{date:'2000-01-01',introduced:0,limit:15}};
  const a=boot({'ielts-card-sprint-v1':JSON.stringify(legacy)});
  assert.equal(a.d.getElementById('profileView').hidden,false);submit(a.w,a.d.getElementById('profileForm'));
  assert.equal(a.d.getElementById('homeView').hidden,false);
  const storage=saved(a.w);assert.equal(JSON.parse(storage['ielts-card-sprint-v1']).progress.g01.starred,true);a.close();
  const b=boot(storage);assert.equal(b.d.getElementById('homeView').hidden,false);assert.equal(b.w.prepApp.data.profile.target,7);b.close();
});
test('reading can be completed once, produces explanations and history',()=>{
  const a=boot();a.w.setView('reading');const form=a.d.querySelector('[data-quiz=reading]');
  for(const [name,value]of Object.entries({r1:'FALSE',r2:'TRUE',r3:'NOT GIVEN'}))form.querySelector(`[name=${name}][value="${value}"]`).checked=true;
  input(a.w,form.querySelector('[name=r4]'),'reservations');submit(a.w,form);submit(a.w,form);
  assert.match(a.d.getElementById('readingResult').textContent,/4 \/ 4/);assert.equal(a.w.prepApp.data.attempts.length,1);assert.ok(a.d.getElementById('feedback-r4').textContent.includes('множественное'));a.close();
});
test('writing draft, word count and completed result survive navigation/reload',()=>{
  const a=boot();a.w.setView('writing');input(a.w,a.d.getElementById('writingText'),'This is my own answer.\n\nAnother paragraph.');
  assert.match(a.d.getElementById('wordCount').textContent,/7 слов/);a.w.setView('reading');a.w.setView('writing');assert.match(a.d.getElementById('writingText').value,/my own answer/);
  a.d.querySelector('[data-action=finish-writing]').click();assert.match(a.d.getElementById('writingResult').textContent,/не оценка экзаменатора/);
  const storage=saved(a.w);a.close();const b=boot(storage);b.w.setView('writing');assert.match(b.d.getElementById('writingText').value,/Another paragraph/);assert.equal(b.w.prepApp.data.attempts.length,1);b.close();
});
test('new/due queues, hidden answer, rating lock, undo and shuffle',async()=>{
  const a=boot();a.w.setView('review');const front=a.d.getElementById('cardFront').textContent;a.d.getElementById('shuffleButton').click();assert.notEqual(a.d.getElementById('cardFront').textContent,front);assert.equal(a.d.getElementById('answer').hidden,true);
  a.d.getElementById('revealButton').click();assert.equal(a.d.getElementById('answer').hidden,false);
  const good=a.d.querySelector('[data-rating=good]');good.click();good.click();await new Promise(resolve=>setTimeout(resolve,180));assert.equal(a.w.prepApp.data.reviewLog.length,1);
  a.d.getElementById('undoButton').click();assert.equal(a.w.prepApp.data.reviewLog.length,0);
  a.d.getElementById('reviewMode').value='due';a.d.getElementById('reviewMode').dispatchEvent(new a.w.Event('change'));assert.equal(a.d.getElementById('emptyState').hidden,false);a.close();
});
test('all routes render and speaking text fallback saves result',()=>{
  const a=boot();for(const route of ['home','profile','reading','listening','writing','speaking','progress','review','browse','mistakes','trainer']){a.w.setView(route);assert.equal(a.d.getElementById(route+'View').hidden,false);}
  a.w.setView('speaking');input(a.w,a.d.getElementById('speakingNotes'),'I learned to cook.');a.d.querySelector('[data-action=finish-speaking]').click();assert.equal(a.w.prepApp.data.attempts[0].section,'speaking');a.close();
});
test('General module provides a letter, not an Academic table',()=>{const a=boot();a.d.querySelector('[name=module]').value='general';submit(a.w,a.d.getElementById('profileForm'));a.w.setView('writing');assert.match(a.d.getElementById('writingView').textContent,/Dear Sir or Madam/);assert.equal(a.d.querySelector('.prep-table'),null);a.close();});
test('future-version storage is not overwritten',()=>{const raw=JSON.stringify({version:999,drafts:{secret:'keep'}});const a=boot({'ielts-mini-prep-v1':raw});a.w.setView('writing');input(a.w,a.d.getElementById('writingText'),'A new draft');assert.equal(a.w.localStorage.getItem('ielts-mini-prep-v1'),raw);assert.equal(a.d.getElementById('storageWarning').hidden,false);a.close();});
test('completed quiz survives reload without another recorded attempt',()=>{const a=boot();a.w.setView('listening');const form=a.d.querySelector('[data-quiz=listening]');for(const [key,value]of Object.entries({l1:'Saturday',l2:'garden',l3:'12',l4:'jacket'}))input(a.w,form.querySelector(`[name=${key}]`),value);submit(a.w,form);assert.match(a.d.getElementById('listeningResult').textContent,/4 \/ 4/);const storage=saved(a.w);a.close();const b=boot(storage);b.w.setView('listening');assert.match(b.d.getElementById('listeningResult').textContent,/4 \/ 4/);assert.equal(b.w.prepApp.data.attempts.length,1);b.close();});
test('timer state survives route navigation and reset does not clear draft',()=>{const a=boot();a.w.setView('writing');input(a.w,a.d.getElementById('writingText'),'Keep this draft');a.d.querySelector('[data-action=timer-writing-academic-1]').click();assert.ok(a.w.prepApp.data.drafts['writing-academic-1'].deadline>Date.now());a.w.setView('home');a.w.setView('writing');assert.match(a.d.querySelector('[data-action=timer-writing-academic-1]').textContent,/Пауза/);a.d.querySelector('[data-action=reset-timer-writing-academic-1]').click();assert.equal(a.d.getElementById('writingText').value,'Keep this draft');assert.equal(a.w.prepApp.data.drafts['writing-academic-1'].deadline,null);a.close();});
test('corrupt legacy state remains intact',()=>{const a=boot({'ielts-card-sprint-v1':'broken json'});a.w.setView('review');a.d.getElementById('starButton').click();assert.equal(a.w.localStorage.getItem('ielts-card-sprint-v1'),'broken json');assert.equal(a.d.getElementById('storageWarning').hidden,false);a.close();});
test('microphone rejection offers text fallback and unlocks navigation',async()=>{const a=boot();Object.defineProperty(a.w.navigator,'mediaDevices',{value:{getUserMedia:async()=>{throw new Error('Permission denied');}}});a.w.MediaRecorder=class{};a.w.setView('speaking');a.d.querySelector('[data-action=record]').click();await new Promise(resolve=>setTimeout(resolve,0));assert.match(a.d.getElementById('recordStatus').textContent,/не разрешён/);a.w.setView('home');assert.equal(a.d.getElementById('homeView').hidden,false);a.close();});
test('backup roundtrip preserves cards and drafts, malformed import is rejected',()=>{const a=boot();const s=a.w.testServices;const cards={progress:{g01:{introduced:true,due:10,interval:1,repetitions:1,lapses:0}},studyDays:[]};const backup={format:'ielts-mini-prep-backup',version:1,prep:{version:1,drafts:{x:{text:'Do not lose me'}}},cards};const imported=s.importData(JSON.stringify(backup));s.restore(imported);assert.equal(JSON.parse(a.w.localStorage.getItem('ielts-mini-prep-v1')).drafts.x.text,'Do not lose me');assert.equal(JSON.parse(a.w.localStorage.getItem('ielts-card-sprint-v1')).progress.g01.due,10);backup.cards.progress.g01.interval='<script>';assert.throws(()=>s.importData(JSON.stringify(backup)));a.close();});
test('recording flow saves a blob, stops microphone and supports replay',async()=>{const a=boot();let stopped=false;let recorded;Object.defineProperty(a.w.navigator,'mediaDevices',{value:{getUserMedia:async()=>({getTracks:()=>[{stop(){stopped=true;}}]})}});a.w.MediaRecorder=class{constructor(){this.mimeType='audio/webm';this.state='inactive';}start(){this.state='recording';}stop(){this.state='inactive';this.ondataavailable({data:new a.w.Blob(['test'],{type:'audio/webm'})});this.onstop();}};a.w.testServices.saveAudio=async(id,blob)=>{recorded={id,blob};};a.w.testServices.getAudio=async()=>recorded.blob;a.w.setView('speaking');a.d.querySelector('[data-action=record]').click();await new Promise(r=>setTimeout(r,0));a.w.setView('home');assert.equal(a.d.getElementById('speakingView').hidden,false);a.d.querySelector('[data-action=stop-record]').click();await new Promise(r=>setTimeout(r,0));assert.equal(stopped,true);assert.equal(recorded.id,'speaking-1');assert.equal(a.d.getElementById('speakingPlayer').hidden,false);assert.match(a.d.getElementById('downloadRecording').download,/webm/);a.d.querySelector('[data-action=load-recording]').click();await new Promise(r=>setTimeout(r,0));assert.equal(a.d.getElementById('speakingPlayer').src,'blob:test');a.close();});
