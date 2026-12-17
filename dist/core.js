/* Pure, shared domain functions. No DOM or storage dependencies. */
// @ts-check
/** @typedef {import('./models').ReviewState} ReviewState */
/** @typedef {import('./models').Rating} Rating */
const PrepCore = (() => {
  const DAY_MS = 86400000;
  /** @param {Date} [date] */
  function dayKey(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  }
  /** @param {Partial<ReviewState>} previous @param {Rating} rating @param {number} now @returns {ReviewState} */
  function schedule(previous, rating, now) {
    if (!['again','hard','good','easy'].includes(rating)) throw new Error('Unknown rating');
    const p = { introduced: true, repetitions: 0, lapses: 0, interval: 0, due: 0, ...previous };
    p.introduced = true;
    if (rating === 'again') { p.repetitions = 0; p.lapses++; p.interval = 0; p.due = now + 60000; }
    else if (rating === 'hard') { p.interval = 0; p.due = now + 600000; }
    else {
      p.repetitions++;
      p.interval = rating === 'good' ? (p.interval ? Math.round(p.interval * 2.2) : 1) : (p.interval ? Math.round(p.interval * 3) : 3);
      p.interval = Math.min(365, Math.max(1, p.interval));
      p.due = now + p.interval * DAY_MS;
    }
    p.lastReviewed = now;
    return p;
  }
  /** @param {string} value */
  function normalize(value) { return value.trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/[.!?]+$/,''); }
  /** @param {string} text */
  function wordCount(text) { return text.trim() ? text.trim().split(/\s+/).length : 0; }
  /** @param {import('./models').Question[]} questions @param {Record<string,string>} answers */
  function grade(questions, answers) {
    const details = questions.map(q => ({ id:q.id, correct:q.answers.some(a => normalize(a) === normalize(answers[q.id] || '')), explanation:q.explanation, answer:q.answers[0] }));
    return { correct:details.filter(q => q.correct).length, total:questions.length, details };
  }
  /** @param {string[]} dates @param {Date} [today] */
  function streak(dates, today = new Date()) {
    const days = new Set(dates); const cursor = new Date(today); let count = 0;
    if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate()-1);
    while (days.has(dayKey(cursor))) { count++; cursor.setDate(cursor.getDate()-1); }
    return count;
  }
  /** @param {Record<string,Partial<ReviewState>>} progress @param {number} now */
  function vocabularyStats(progress, now) {
    const values = Object.values(progress);
    return { introduced:values.filter(p=>p.introduced).length, mastered:values.filter(p=>p.introduced && (p.interval || 0)>=7).length, due:values.filter(p=>p.introduced && (p.due || 0)<=now).length };
  }
  /** @returns {import('./models').PrepState} */
  function initialState() { return {version:1,profile:null,drafts:{},attempts:[],lastView:'home',reviewLog:[]}; }
  /** @param {unknown} raw @returns {import('./models').PrepState} */
  function migrate(raw) {
    const base = initialState();
    if (!raw || typeof raw !== 'object') return base;
    const value = /** @type {Partial<import('./models').PrepState>} */ (raw);
    if (value.version && value.version > 1) throw new Error('Данные созданы более новой версией. Обнови приложение.');
    if (value.profile) {
      const p=value.profile;
      if (![p.current,p.target,p.minutes,p.newLimit].every(Number.isFinite) || p.current<0 || p.current>9 || p.target<0 || p.target>9 || p.minutes<10 || p.minutes>180 || p.newLimit<1 || p.newLimit>50 || !['academic','general'].includes(p.module) || typeof p.exam!=='string' || (p.exam && !/^\d{4}-\d{2}-\d{2}$/.test(p.exam))) throw new Error('Повреждены настройки профиля');
    }
    if (value.attempts && (!Array.isArray(value.attempts) || value.attempts.some(a=>!a || typeof a.title!=='string' || !Number.isFinite(a.at) || (a.correct!==undefined&&!Number.isFinite(a.correct)) || (a.total!==undefined&&!Number.isFinite(a.total)) || (a.words!==undefined&&!Number.isFinite(a.words)) || (a.text!==undefined&&typeof a.text!=='string')))) throw new Error('Повреждена история');
    if (value.drafts) for (const d of Object.values(value.drafts)) {
      if (!d || typeof d!=='object' || (d.text!==undefined&&typeof d.text!=='string') || (d.answers && Object.values(d.answers).some(a=>typeof a!=='string')) || (d.checked && (!Array.isArray(d.checked)||d.checked.some(c=>typeof c!=='boolean')))) throw new Error('Повреждён черновик');
    }
    return {...base,...value, version:1, drafts:value.drafts && typeof value.drafts==='object' ? value.drafts : {}, attempts:Array.isArray(value.attempts)?value.attempts:[], reviewLog:Array.isArray(value.reviewLog)?value.reviewLog:[]};
  }
  /** @param {number} seconds */
  function clock(seconds) { const s=Math.max(0,Math.ceil(seconds)); return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`; }
  return {dayKey,schedule,normalize,wordCount,grade,streak,vocabularyStats,initialState,migrate,clock};
})();
if (typeof module !== 'undefined') module.exports = PrepCore;
