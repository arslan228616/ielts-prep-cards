/* Storage and feedback adapters. No remote service receives drafts or recordings. */
const PrepServices = (() => {
  const KEY = 'ielts-mini-prep-v1';
  let failed = false;
  let blocked = false;
  function warn(message) {
    failed = true;
    const box = document.getElementById('storageWarning');
    if (box) { box.hidden = false; box.textContent = message; }
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      return PrepCore.migrate(raw ? JSON.parse(raw) : null);
    } catch {
      blocked = true;
      warn('Сохранённые данные не удалось прочитать. Они не перезаписаны. Скачай резервную копию в профиле и проверь доступ к хранилищу.');
      return PrepCore.initialState();
    }
  }
  function save(data) {
    if (blocked) return false;
    try { localStorage.setItem(KEY,JSON.stringify(data)); failed = false; return true; }
    catch { warn('Не удалось сохранить изменения: хранилище недоступно или заполнено. Не закрывай страницу. Скачай резервную копию в профиле.'); return false; }
  }
  function download(name, content, type='application/json') {
    const blob = content instanceof Blob ? content : new Blob([content],{type});
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href=url; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function exportData(data, cards) {
    let raw = null;
    let rawCards = null;
    try { raw = localStorage.getItem(KEY); } catch { /* In-memory backup remains available. */ }
    try { rawCards = localStorage.getItem('ielts-card-sprint-v1'); } catch { /* Keep in-memory cards. */ }
    download('ielts-mini-prep-backup.json',JSON.stringify({format:'ielts-mini-prep-backup',version:1,prep:data,cards,raw,rawCards},null,2));
  }
  function importData(text) {
    const value = JSON.parse(text);
    if (value.format !== 'ielts-mini-prep-backup' || value.version !== 1 || !value.prep || !value.cards || typeof value.cards.progress !== 'object' || !Array.isArray(value.cards.studyDays)) throw new Error('Неверный формат резервной копии');
    const prep = PrepCore.migrate(value.prep);
    for (const p of Object.values(value.cards.progress)) {
      if (!p || typeof p !== 'object' || ['due','interval','repetitions','lapses','lastReviewed'].some(key=>p[key]!==undefined&&(!Number.isFinite(p[key])||p[key]<0))) throw new Error('Повреждён прогресс карточек');
    }
    return {prep,cards:value.cards};
  }
  function restore(imported) {
    const oldPrep=localStorage.getItem(KEY);
    const oldCards=localStorage.getItem('ielts-card-sprint-v1');
    try {
      localStorage.setItem(KEY,JSON.stringify(imported.prep));
      localStorage.setItem('ielts-card-sprint-v1',JSON.stringify(imported.cards));
    } catch(error) {
      // A quota failure on the second write must not leave mismatched states.
      if(oldPrep!==null)localStorage.setItem(KEY,oldPrep);else localStorage.removeItem(KEY);
      if(oldCards!==null)localStorage.setItem('ielts-card-sprint-v1',oldCards);else localStorage.removeItem('ielts-card-sprint-v1');
      throw error;
    }
  }
  // Replace this adapter with an authenticated API only after configuring a real service.
  function writingFeedback(text, task, checks) {
    return {
      kind:'self-check', label:'Самопроверка · не оценка экзаменатора', words:PrepCore.wordCount(text),
      criteria:[
        {title:task.task===1?'Task Achievement':'Task Response',text:`${PrepCore.wordCount(text)} слов из ориентира ${task.minWords}. Проверь, раскрыты ли все пункты задания. Количество слов не показывает качество ответа.`},
        {title:'Coherence and Cohesion',text:`Абзацев: ${text.trim().split(/\n\s*\n/).filter(Boolean).length}. Прочитай первые предложения: образуют ли они понятную последовательность идей?`},
        {title:'Lexical Resource',text:'Проверь точность словосочетаний. Не заменяй каждое слово синонимом только ради разнообразия.'},
        {title:'Grammar',text:'Проверь subject–verb agreement, артикли и форму после модальных глаголов. Due to + noun, although + clause.'}
      ], completed:checks.filter(Boolean).length, total:task.checklist.length
    };
  }
  function audioStore() {
    return new Promise((resolve,reject)=>{
      if (!window.indexedDB) {reject(new Error('Хранилище записей недоступно'));return;}
      const req=indexedDB.open('ielts-mini-prep-audio',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('recordings');
      req.onerror=()=>reject(req.error);
      req.onsuccess=()=>resolve(req.result);
    });
  }
  async function saveAudio(id,blob) {
    const db=await audioStore();
    return new Promise((resolve,reject)=>{const tx=db.transaction('recordings','readwrite');tx.objectStore('recordings').put(blob,id);tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>{db.close();reject(tx.error);};});
  }
  async function getAudio(id) {
    const db=await audioStore();
    return new Promise((resolve,reject)=>{const tx=db.transaction('recordings');const req=tx.objectStore('recordings').get(id);req.onsuccess=()=>{db.close();resolve(req.result);};req.onerror=()=>{db.close();reject(req.error);};});
  }
  return {load,save,warn,download,exportData,importData,restore,writingFeedback,saveAudio,getAudio,hasFailure:()=>failed};
})();
