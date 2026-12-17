/* UI layer: shared components, routes and events. Domain/data/services are separate. */
const PrepApp = (() => {
  const data = PrepServices.load();
  const routes = ['home','profile','progress','reading','listening','writing','speaking'];
  const vocabularyRoutes = ['review','browse','mistakes','trainer'];
  const ui = {locale:'ru',ru:{home:'Главная',review:'Слова',reading:'Reading',listening:'Listening',writing:'Writing',speaking:'Speaking',progress:'Прогресс',profile:'Профиль'}};
  const t = key => ui[ui.locale][key] || key;
  const esc = value => escapeHtml(String(value ?? ''));
  const $ = id => document.getElementById(id);
  const button = (text,action,primary=false) => `<button type="button" class="prep-btn ${primary?'primary':''}" data-action="${action}">${text}</button>`;
  const link = (text,route,primary=false) => `<a class="prep-btn ${primary?'primary':''}" href="#${route}">${text}</a>`;
  const heading = (tag,title,description) => `<span class="eyebrow">${tag}</span><h1 tabindex="-1">${title}</h1><p class="prep-lead">${description}</p>`;
  let writingId = data.profile?.module==='general'?'writing-general-1':'writing-academic-1';
  let speakingId = 'speaking-1';
  let recorder = null;
  let recordingBusy = false;
  let recordingStopTimer = null;
  let recordingUrl = null;
  let localAudioUrl = null;
  let customListening = false;
  const result = {};
  for (const section of ['reading','listening']) {
    const stored = data.drafts[PREP_DATA[section].id];
    if (stored?.completed) result[section] = PrepCore.grade(PREP_DATA[section].questions,stored.answers || {});
  }
  const root = document.createElement('div'); root.id='prepRoot';
  document.querySelector('.app-shell').append(root);
  const nav = document.createElement('nav');nav.className='main-nav';nav.setAttribute('aria-label','Основные разделы');
  nav.innerHTML=Object.keys(ui.ru).map(id=>`<a href="#${id}" data-route="${id}">${t(id)}</a>`).join('');
  document.querySelector('.topbar').after(nav);
  routes.forEach(id=>{const section=document.createElement('section');section.id=`${id}View`;section.className='prep-page';section.hidden=true;root.append(section);});
  document.querySelector('.brand strong').textContent='IELTS Mini Prep';
  document.querySelector('.brand').href='#home';
  document.querySelector('.brand').setAttribute('aria-label','IELTS Mini Prep — главная');
  document.querySelector('.set-summary h1').textContent='Твоя ежедневная практика';

  function save() { return PrepServices.save(data); }
  function draft(id) { return data.drafts[id] || (data.drafts[id]={}); }
  function saveDraft(id,patch) { Object.assign(draft(id),patch,{updated:Date.now()});return save(); }
  function addAttempt(attempt) {
    data.attempts.push({...attempt,id:crypto.randomUUID(),at:Date.now()});
    recordStudyDay();saveState();save();
  }
  function dates() { return [...state.studyDays,...data.attempts.map(a=>PrepCore.dayKey(new Date(a.at)))]; }
  function activity() {
    const active=new Set(dates());
    return `<div class="prep-week" aria-label="Активность за 7 дней">${Array.from({length:7},(_,i)=>{
      const d=new Date();d.setDate(d.getDate()-6+i);const key=PrepCore.dayKey(d);const yes=active.has(key);
      return `<div class="prep-day ${yes?'active':''}" aria-label="${key}: ${yes?'занимался':'нет занятий'}"><b>${yes?'✓':'·'}</b>${d.toLocaleDateString('ru',{weekday:'short'})}</div>`;
    }).join('')}</div>`;
  }
  function updateHeader() {
    const p=data.profile;
    let text=p?`Цель ${p.target} · ${p.minutes} мин в день`:'Настрой свой план подготовки';
    if(p?.exam){const days=Math.ceil((new Date(p.exam+'T23:59:59')-new Date())/86400000);text+=days>=0?` · до экзамена ${days} дн.`:' · дата экзамена прошла';}
    $('examCountdown').textContent=text;
  }
  function renderHome() {
    ensureToday();
    const stats=PrepCore.vocabularyStats(state.progress,Date.now());
    const today=PrepCore.dayKey();
    const reviews=data.reviewLog.filter(a=>PrepCore.dayKey(new Date(a.at))===today);
    const practice=data.attempts.filter(a=>PrepCore.dayKey(new Date(a.at))===today);
    const reviewed=reviews.filter(a=>!a.isNew).length;
    const limit=data.profile?.newLimit || 10;
    const completed=Number(state.daily.introduced>=limit)+Number(stats.due===0)+Number(practice.length>0);
    const graded=data.attempts.filter(a=>a.total);
    const total=graded.reduce((n,a)=>n+a.total,0)+state.trainerStats.attempts;
    const correct=graded.reduce((n,a)=>n+a.correct,0)+state.trainerStats.correct;
    const next=data.lastView!=='home'&&data.lastView!=='profile'&&data.lastView!=='progress'?data.lastView:'review';
    $('homeView').innerHTML=heading('Твоя подготовка','Продолжим?','Слова и одна короткая практика на сегодня.')+
      `<div class="prep-grid"><section class="prep-panel prep-hero"><span class="prep-tag">${data.profile?.minutes || 30} минут в день</span><h2 style="margin-top:18px">Вернись к своему занятию</h2><p>Последний раздел: ${t(next) || 'Слова'}. Черновики и ответы сохранены на этом устройстве.</p>${link('Продолжить занятие',next,true)}<p class="prep-muted">${data.profile?.module==='general'?'General Training':'Academic'} · цель ${data.profile?.target || '7'} · исходный уровень ${data.profile?.current || '—'}</p></section>
      <section class="prep-panel"><div class="prep-row"><h2>План на сегодня</h2><span>${completed} / 3</span></div><progress class="prep-progress" max="3" value="${completed}" aria-label="Выполнено пунктов плана"></progress><ul class="prep-plan"><li><span><strong>Новые слова</strong><br><small>${Math.min(state.daily.introduced,limit)} / ${limit} карточек</small></span><button class="prep-btn" data-action="new-words">Учить</button></li><li><span><strong>Повторение</strong><br><small>${stats.due} сейчас · ${reviewed} повторено сегодня</small></span><button class="prep-btn" data-action="due-words">Повторить</button></li><li><span><strong>Короткая практика</strong><br><small>${practice.length?'Выполнено сегодня':'Reading · около 5 минут'}</small></span>${link(practice.length?'Ещё задание':'Начать','reading')}</li></ul></section></div>
      <div class="prep-metrics"><div class="prep-metric"><strong>${PrepCore.streak(dates())}</strong><span>дней подряд</span></div><div class="prep-metric"><strong>${stats.mastered}</strong><span>слов закреплено · интервал от 7 дней</span></div><div class="prep-metric"><strong>${total?Math.round(correct/total*100)+'%':'—'}</strong><span>точность проверяемых ответов</span></div></div>
      <section class="prep-panel"><h2>Твоя неделя</h2>${activity()}</section><h2 style="margin-top:28px">Выбери направление</h2><div class="prep-shortcuts">${[['review','Vocabulary','Карточки и тренажёр'],['reading','Reading','Читать внимательно'],['listening','Listening','Слушать и замечать'],['writing','Writing','Развивать аргументы'],['speaking','Speaking','Говорить увереннее']].map(([id,name,desc])=>`<a href="#${id}"><strong>${name}</strong><small>${desc}</small></a>`).join('')}</div>`;
  }
  function renderProfile() {
    const p=data.profile || {current:6,target:7,exam:'',minutes:30,module:'academic',newLimit:10};
    $('profileView').innerHTML=heading('Твой ориентир',data.profile?'Настройки подготовки':'Начнём с твоей цели','Настройки можно поменять в любой момент. Старые карточки и результаты сохранятся.')+
      `<form id="profileForm" class="prep-panel"><div class="prep-grid"><label class="prep-label">Текущий IELTS band<select name="current">${[3,3.5,4,4.5,5,5.5,6,6.5,7,7.5,8,8.5,9].map(n=>`<option ${n===p.current?'selected':''}>${n}</option>`).join('')}</select></label><label class="prep-label">Целевой IELTS band<select name="target">${[4,4.5,5,5.5,6,6.5,7,7.5,8,8.5,9].map(n=>`<option ${n===p.target?'selected':''}>${n}</option>`).join('')}</select></label><label class="prep-label">Дата экзамена<input type="date" name="exam" value="${esc(p.exam)}"><small class="prep-muted">Оставь пустой, если пока без даты.</small></label><label class="prep-label">Время в день, минут<input type="number" name="minutes" min="10" max="180" step="5" required value="${p.minutes}"></label><label class="prep-label">Модуль<select name="module"><option value="academic" ${p.module==='academic'?'selected':''}>Academic</option><option value="general" ${p.module==='general'?'selected':''}>General Training</option></select></label><label class="prep-label">Новых карточек в день<input type="number" name="newLimit" min="1" max="50" required value="${p.newLimit}"></label></div><button class="prep-btn primary" type="submit">Сохранить и открыть план</button></form>
      <section class="prep-panel" style="margin-top:20px"><h2>Твои данные</h2><p>Прогресс и черновики хранятся в этом браузере. Между телефоном, локальным запуском и сайтом автоматической синхронизации нет. Резервная копия переносит результаты и тексты, но не аудиозаписи — их скачивай отдельно.</p><div class="prep-actions">${button('Скачать резервную копию','export')}</div><label class="prep-label" style="margin-top:18px">Восстановить из файла<input id="importBackup" type="file" accept="application/json,.json"></label><p class="prep-muted" id="importStatus" role="status"></p></section>`;
  }
  function renderProgress() {
    const stats=PrepCore.vocabularyStats(state.progress,Date.now());
    $('progressView').innerHTML=heading('Прогресс','Видно, что ты уже сделал','Точность мини-заданий и самооценка не переводятся в официальный IELTS band.')+
      `<div class="prep-metrics"><div class="prep-metric"><strong>${stats.introduced}</strong><span>карточек начато</span></div><div class="prep-metric"><strong>${data.attempts.length}</strong><span>заданий завершено</span></div><div class="prep-metric"><strong>${PrepCore.streak(dates())}</strong><span>дней подряд</span></div></div><section class="prep-panel"><h2>Последние семь дней</h2>${activity()}</section><div class="prep-grid">${PREP_DATA.themes.map(theme=>{const cards=CARDS.filter(c=>c.theme===theme.id);const done=cards.filter(c=>cardProgress(c).introduced).length;return `<section class="prep-panel"><div class="prep-row"><h3>${theme.title}</h3><span>${done} / ${cards.length}</span></div><p class="prep-muted">${theme.description} · начатые карточки</p><progress class="prep-progress" value="${done}" max="${cards.length}" aria-label="${theme.title}"></progress><button class="prep-btn" style="margin-top:14px" data-theme="${theme.id}">Открыть колоду</button></section>`;}).join('')}</div><section class="prep-panel"><h2>История практики</h2>${data.attempts.length?[...data.attempts].reverse().map(a=>`<details class="prep-history"><summary><strong>${esc(a.title)}</strong> · ${new Date(a.at).toLocaleString('ru')}<br><small>${a.total?`${a.correct} / ${a.total} верно`:a.words!==undefined?`${a.words} слов · самопроверка`:esc(a.note || 'Практика завершена')}</small></summary>${a.text?`<pre lang="en">${esc(a.text)}</pre>`:'<p>Ответы проверены по ключу авторского мини-задания.</p>'}</details>`).join(''):'<p class="prep-muted">Здесь появятся завершённые задания. Начни с короткого Reading.</p>'}</section>`;
  }
  function renderQuestions(task) {
    const answers=draft(task.id).answers || {};
    return `<form data-quiz="${task.section}">${task.questions.map((q,i)=>`<fieldset class="prep-question"><legend>${i+1}. ${esc(q.prompt)}</legend>${q.options?`<div class="prep-options">${q.options.map(option=>`<label class="prep-check"><input type="radio" name="${q.id}" value="${esc(option)}" ${answers[q.id]===option?'checked':''} required>${option}</label>`).join('')}</div>`:`<label class="prep-label">Ответ ${i+1}<input name="${q.id}" required value="${esc(answers[q.id] || '')}" autocomplete="off" lang="en"></label>`}<div id="feedback-${q.id}"></div></fieldset>`).join('')}<button class="prep-btn primary" type="submit">Проверить ответы</button><div id="${task.section}Result" role="status"></div></form>`;
  }
  function renderReading() {
    const task=PREP_DATA.reading;
    $('readingView').innerHTML=heading('Reading · мини-практика',task.title,task.instructions)+`<p class="prep-muted">${PREP_DATA.source} Подходит для тренировки чтения в обоих модулях.</p><div class="prep-grid"><article class="prep-panel prep-passage" lang="en">${task.passage.map(p=>`<p>${p}</p>`).join('')}</article><section class="prep-panel">${renderQuestions(task)}</section></div>`;
    if(result.reading) showQuizResult(task,result.reading,false);
  }
  function renderListening() {
    const task=PREP_DATA.listening;
    $('listeningView').innerHTML=heading('Listening · демо',task.title,task.instructions)+
      `<section class="prep-panel"><h2>Прослушивание</h2><div class="prep-actions">${button('Слушать демо','listen',true)}${button('Пауза / продолжить','pause-audio')}${button('Остановить','stop-audio')}</div><p class="prep-muted" id="audioStatus" role="status">Для демо используется английский голос устройства. Доступность зависит от браузера.</p><label class="prep-label">Или открой свой разрешённый аудиофайл<input type="file" id="localAudio" accept="audio/*"></label><audio id="listeningPlayer" controls ${localAudioUrl?'':'hidden'} ${localAudioUrl?`src="${localAudioUrl}"`:''}></audio><p class="prep-muted">Свой файл воспроизводится только локально. Вопросы ниже относятся к демо, а не к загруженному файлу. Вернись к демо, чтобы проверить их по ключу.</p><details><summary>Показать текст демо</summary><p lang="en">${esc(task.transcript)}</p></details></section><section class="prep-panel" style="margin-top:20px">${renderQuestions(task)}</section>`;
    if(result.listening)showQuizResult(task,result.listening,false);
  }
  function showQuizResult(task,score,persist=true) {
    score.details.forEach(q=>{$(`feedback-${q.id}`).innerHTML=`<div class="prep-feedback ${q.correct?'correct':'wrong'}">${q.correct?'Верно':'Правильный ответ: '+esc(q.answer)}. ${esc(q.explanation)}</div>`;});
    const form=document.querySelector(`[data-quiz="${task.section}"]`);
    form.querySelectorAll('input,button[type=submit]').forEach(el=>el.disabled=true);
    $(`${task.section}Result`).innerHTML=`<div class="prep-feedback"><strong>${score.correct} / ${score.total} верно</strong><p>Разбери объяснения. Это результат мини-задания, не IELTS band.</p>${button('Попробовать заново',`retry-${task.section}`)} ${link('К плану','home')}</div>`;
    if(persist){saveDraft(task.id,{completed:true});addAttempt({taskId:task.id,section:task.section,title:task.title,correct:score.correct,total:score.total});}
  }
  function writingTask() {return PREP_DATA.writing.find(task=>task.id===writingId);}
  function timerMarkup(id,seconds) {const d=draft(id);return `<div class="prep-row"><span class="prep-timer" id="timer-${id}" role="timer" aria-label="Оставшееся время">${PrepCore.clock(d.deadline?(d.deadline-Date.now())/1000:d.remaining??seconds)}</span><div class="prep-actions">${button(d.deadline?'Пауза':'Запустить таймер','timer-'+id)}${button('Сбросить таймер','reset-timer-'+id)}</div></div>`;}
  function renderWriting() {
    const task=writingTask();const d=draft(task.id);
    $('writingView').innerHTML=heading('Writing · твоя мастерская','Сначала мысль, потом формулировка','Пиши самостоятельно. Черновик сохраняется после каждого изменения; таймер не стирает текст.')+
      `<label class="prep-label">Задание<select id="writingTask">${PREP_DATA.writing.filter(task=>task.module==='both'||task.module===(data.profile?.module || 'academic')).map(task=>`<option value="${task.id}" ${task.id===writingId?'selected':''}>${task.title}</option>`).join('')}</select></label><section class="prep-panel"><h2>${task.title}</h2><p lang="en">${task.prompt}</p>${task.table?`<div class="prep-table-wrap"><table class="prep-table"><thead><tr>${task.table.head.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${task.table.rows.map(row=>`<tr>${row.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}<p class="prep-muted">Авторское демо · ориентир ${task.minWords}+ слов · ${task.minutes} минут</p>${timerMarkup(task.id,task.minutes*60)}</section><section class="prep-panel" style="margin-top:20px"><label class="prep-label" for="writingText">Твой ответ</label><textarea id="writingText" lang="en" spellcheck="false" placeholder="Write your answer here…">${esc(d.text || '')}</textarea><div class="prep-row"><span id="wordCount">${PrepCore.wordCount(d.text || '')} слов</span><span class="prep-muted" id="draftStatus" role="status">${d.updated?'Черновик восстановлен':'Начни писать — сохраним автоматически'}</span></div><h3 style="margin-top:22px">Проверь перед завершением</h3>${task.checklist.map((text,i)=>`<label class="prep-check"><input type="checkbox" data-writing-check="${i}" ${d.checked?.[i]?'checked':''}>${text}</label>`).join('')}${button('Завершить и проверить себя','finish-writing',true)}<div id="writingResult" aria-live="polite"></div></section>`;
  }
  function renderSpeaking() {
    const task=PREP_DATA.speaking.find(task=>task.id===speakingId);const d=draft(task.id);
    $('speakingView').innerHTML=heading('Speaking · говорить регулярно','Твой голос важнее идеального ответа','Выбери часть, подумай над вопросом и ответь вслух. При желании сохрани запись только на этом устройстве.')+
      `<label class="prep-label">Часть<select id="speakingTask">${PREP_DATA.speaking.map(s=>`<option value="${s.id}" ${s.id===speakingId?'selected':''}>${s.title}</option>`).join('')}</select></label><section class="prep-panel"><h2>${task.title}</h2><p lang="en">${task.prompt}</p>${task.prep?`<h3>Подготовка · 1 минута</h3>${timerMarkup(task.id+'-prep',task.prep)}`:''}<h3 style="margin-top:20px">Ответ · ${task.seconds} секунд</h3>${timerMarkup(task.id,task.seconds)}<div class="prep-actions">${button('Записать ответ','record',true)}${button('Остановить запись','stop-record')}${button('Послушать сохранённую','load-recording')}</div><p class="prep-muted" id="recordStatus" role="status">${window.MediaRecorder&&navigator.mediaDevices?'Микрофон включится только по нажатию и после разрешения.':'Запись недоступна. Используй таймер и текстовые заметки — результат всё равно сохранится.'}</p><audio id="speakingPlayer" controls hidden></audio><a id="downloadRecording" class="prep-btn" hidden>Скачать запись</a><label class="prep-label" style="margin-top:20px">Заметки или текст ответа<textarea class="notes" id="speakingNotes" lang="en">${esc(d.text || '')}</textarea></label><p class="prep-muted">После ответа проверь: была ли прямая мысль, пояснение и пример? Какие слова хотелось заменить? Автоматической оценки произношения здесь нет.</p>${button('Сохранить результат','finish-speaking',true)}<div id="speakingResult" role="status"></div></section>`;
    $('recordStatus').textContent=recordingBusy?'Запись идёт. Останови её перед сменой раздела.':$('recordStatus').textContent;
    document.querySelector('[data-action="stop-record"]').disabled=!recordingBusy;
  }
  function route(view) {
    routes.forEach(id=>{$(`${id}View`).hidden=id!==view;});
    const vocab=vocabularyRoutes.includes(view);
    document.querySelectorAll('.stats,.set-summary,.view-tabs,.vocab-extra').forEach(el=>el.hidden=!vocab);
    $('directionToggle').hidden=!vocab;
    nav.querySelectorAll('a').forEach(a=>{if(a.dataset.route===view || (a.dataset.route==='review'&&vocab))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    updateHeader();
    if(view!=='home'&&view!=='profile'&&view!=='progress'){data.lastView=view;save();}
    ({home:renderHome,profile:renderProfile,progress:renderProgress,reading:renderReading,listening:renderListening,writing:renderWriting,speaking:renderSpeaking}[view])?.();
  }
  function stopAudio() {window.speechSynthesis?.cancel();$('listeningPlayer')?.pause();}
  async function record() {
    if(recordingBusy)return;
    if(!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder){$('recordStatus').textContent='Запись недоступна. Используй таймер и заметки.';return;}
    recordingBusy=true;
    const taskId=speakingId;
    let stream;
    try {
      stream=await navigator.mediaDevices.getUserMedia({audio:true});
      const chunks=[];recorder=new MediaRecorder(stream);
      recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
      recorder.onstop=async()=>{
        clearTimeout(recordingStopTimer);
        stream.getTracks().forEach(track=>track.stop());recordingBusy=false;
        const blob=new Blob(chunks,{type:recorder.mimeType});
        try{await PrepServices.saveAudio(taskId,blob);$('recordStatus').textContent='Запись сохранена на устройстве. Можно послушать и скачать.';}catch{$('recordStatus').textContent='Хранилище записей недоступно. Скачай запись сейчас.';}
        attachRecording(blob);document.querySelector('[data-action="stop-record"]').disabled=true;
      };
      recorder.start();recordingStopTimer=setTimeout(()=>{if(recorder?.state==='recording')recorder.stop();},300000);$('recordStatus').textContent='Запись идёт. Остановится автоматически через 5 минут или по кнопке.';document.querySelector('[data-action="stop-record"]').disabled=false;
    }catch{stream?.getTracks().forEach(track=>track.stop());recordingBusy=false;$('recordStatus').textContent='Микрофон недоступен или доступ не разрешён. Продолжай с таймером и заметками.';}
  }
  function attachRecording(blob) {
    if(recordingUrl)URL.revokeObjectURL(recordingUrl);recordingUrl=URL.createObjectURL(blob);
    $('speakingPlayer').src=recordingUrl;$('speakingPlayer').hidden=false;
    const a=$('downloadRecording');a.href=recordingUrl;a.download=`${speakingId}.${blob.type.includes('mp4')?'m4a':'webm'}`;a.hidden=false;
  }
  function toggleTimer(id,reset=false) {
    const writing=PREP_DATA.writing.find(t=>t.id===id);const speaking=PREP_DATA.speaking.find(t=>id===t.id || id===t.id+'-prep');
    const duration=writing?writing.minutes*60:id.endsWith('-prep')?speaking.prep:speaking.seconds;
    const d=draft(id);
    if(reset){d.remaining=duration;d.deadline=null;}
    else if(d.deadline){d.remaining=Math.max(0,(d.deadline-Date.now())/1000);d.deadline=null;}
    else {d.remaining=d.remaining>0?d.remaining:duration;d.deadline=Date.now()+d.remaining*1000;}
    save();
    const control=document.querySelector(`[data-action="timer-${id}"]`);if(control)control.textContent=d.deadline?'Пауза':'Запустить таймер';tick();
  }
  function tick() {
    document.querySelectorAll('[role="timer"]').forEach(el=>{
      const id=el.id.slice(6);const d=draft(id);
      if(d.deadline){const left=(d.deadline-Date.now())/1000;el.textContent=PrepCore.clock(left);if(left<=0){d.deadline=null;d.remaining=0;save();showToast('Время вышло. Ответ сохранён, можно продолжить редактирование.');const control=document.querySelector(`[data-action="timer-${id}"]`);if(control)control.textContent='Запустить таймер';}}
      else if(d.remaining!==undefined)el.textContent=PrepCore.clock(d.remaining);
    });
  }
  root.addEventListener('submit',event=>{
    event.preventDefault();const form=event.target;
    if(form.id==='profileForm'){
      const values=new FormData(form);data.profile={current:Number(values.get('current')),target:Number(values.get('target')),exam:String(values.get('exam')),minutes:Number(values.get('minutes')),module:String(values.get('module')),newLimit:Number(values.get('newLimit'))};
      writingId=data.profile.module==='general'?'writing-general-1':'writing-academic-1';
      state.daily.limit=data.profile.newLimit;saveState();save();buildQueue();setView('home');showToast('План сохранён');
    }else if(form.dataset.quiz){
      const section=form.dataset.quiz;if(section==='listening'&&customListening){showToast('Для проверки сначала включи демо-запись');return;}
      if(result[section])return;
      const task=PREP_DATA[section];const answers=Object.fromEntries(new FormData(form));saveDraft(task.id,{answers});
      const score=PrepCore.grade(task.questions,answers);result[section]=score;showQuizResult(task,score);
    }
  });
  root.addEventListener('input',event=>{
    const el=event.target;
    if(el.id==='writingText'){const ok=saveDraft(writingId,{text:el.value});$('wordCount').textContent=`${PrepCore.wordCount(el.value)} слов`;$('draftStatus').textContent=ok?'Сохранено на устройстве':'Не сохранено — скачай резервную копию';}
    if(el.id==='speakingNotes')saveDraft(speakingId,{text:el.value});
    if(el.closest('[data-quiz]')){const form=el.closest('form');saveDraft(PREP_DATA[form.dataset.quiz].id,{answers:Object.fromEntries(new FormData(form))});}
  });
  root.addEventListener('change',async event=>{
    const el=event.target;
    if(el.id==='writingTask'){writingId=el.value;renderWriting();}
    if(el.id==='speakingTask'){if(recordingBusy){el.value=speakingId;showToast('Сначала останови запись');return;}speakingId=el.value;renderSpeaking();}
    if(el.dataset.writingCheck!==undefined){const checks=[...document.querySelectorAll('[data-writing-check]')].map(c=>c.checked);saveDraft(writingId,{checked:checks});}
    if(el.id==='localAudio'&&el.files[0]){stopAudio();if(localAudioUrl)URL.revokeObjectURL(localAudioUrl);localAudioUrl=URL.createObjectURL(el.files[0]);customListening=true;$('listeningPlayer').src=localAudioUrl;$('listeningPlayer').hidden=false;$('audioStatus').textContent='Открыт локальный файл. Проверка демо-вопросов приостановлена.';}
    if(el.id==='importBackup'&&el.files[0]){
      try{if(el.files[0].size>10000000)throw new Error('Слишком большой файл');const imported=PrepServices.importData(await el.files[0].text());if(!confirm('Заменить прогресс данными из копии? Сначала будет скачана резервная копия текущего прогресса.'))return;PrepServices.exportData(data,state);PrepServices.restore(imported);location.reload();}
      catch{$('importStatus').textContent='Не удалось восстановить копию. Проверь файл и доступ к хранилищу.';}
    }
  });
  root.addEventListener('click',async event=>{
    const theme=event.target.closest('[data-theme]');if(theme){$('topicFilter').value=theme.dataset.theme;buildQueue();setView('review');return;}
    const el=event.target.closest('[data-action]');if(!el)return;const action=el.dataset.action;
    if(action==='new-words'||action==='due-words'){$('reviewMode').value=action==='new-words'?'new':'due';$('topicFilter').value='all';els.categoryFilter.value='all';buildQueue();setView('review');}
    if(action==='export')PrepServices.exportData(data,state);
    if(action.startsWith('retry-')){const section=action.slice(6);delete result[section];saveDraft(PREP_DATA[section].id,{answers:{},completed:false});route(section);}
    if(action==='listen'){
      stopAudio();customListening=false;
      if(!window.speechSynthesis){$('audioStatus').textContent='Синтез речи недоступен. Открой свой аудиофайл или прочитай транскрипт в демо.';return;}
      const utterance=new SpeechSynthesisUtterance(PREP_DATA.listening.transcript);utterance.lang='en-GB';utterance.rate=.9;
      utterance.onstart=()=>{$('audioStatus').textContent='Демо воспроизводится';};utterance.onend=()=>{if($('audioStatus'))$('audioStatus').textContent='Прослушивание завершено';};utterance.onerror=()=>{if($('audioStatus'))$('audioStatus').textContent='Голос устройства недоступен. Можно открыть аудиофайл или транскрипт.';};window.speechSynthesis.speak(utterance);
    }
    if(action==='pause-audio'){if(window.speechSynthesis?.paused){speechSynthesis.resume();$('audioStatus').textContent='Продолжаем';}else {window.speechSynthesis?.pause();$('audioStatus').textContent='Пауза';}}
    if(action==='stop-audio'){stopAudio();$('audioStatus').textContent='Остановлено';}
    if(action.startsWith('timer-'))toggleTimer(action.slice(6));
    if(action.startsWith('reset-timer-'))toggleTimer(action.slice(12),true);
    if(action==='finish-writing'){
      const text=$('writingText').value.trim();if(!text){showToast('Сначала напиши ответ');return;}
      const task=writingTask();const checks=[...document.querySelectorAll('[data-writing-check]')].map(c=>c.checked);
      const feedback=PrepServices.writingFeedback(text,task,checks);
      if(draft(task.id).deadline)toggleTimer(task.id);
      addAttempt({section:'writing',taskId:task.id,title:task.title,text,words:feedback.words});el.disabled=true;
      $('writingResult').innerHTML=`<div class="prep-feedback"><h3>${feedback.label}</h3><p>Отмечено ${feedback.completed} / ${feedback.total} пунктов. AI-проверка не подключена. Ниже — ориентиры для самостоятельного разбора, а не анализ качества текста.</p>${feedback.criteria.map(c=>`<h3>${c.title}</h3><p>${c.text}</p>`).join('')}${link('Посмотреть историю','progress')}</div>`;
    }
    if(action==='record')await record();
    if(action==='stop-record'&&recorder?.state==='recording')recorder.stop();
    if(action==='load-recording'){try{const blob=await PrepServices.getAudio(speakingId);if(blob)attachRecording(blob);else $('recordStatus').textContent='Для этой части пока нет сохранённой записи.';}catch{$('recordStatus').textContent='Не удалось открыть хранилище. Текстовый режим по-прежнему доступен.';}}
    if(action==='finish-speaking'){
      if(recordingBusy){showToast('Сначала останови запись');return;}
      const task=PREP_DATA.speaking.find(t=>t.id===speakingId);if(draft(task.id).deadline)toggleTimer(task.id);
      addAttempt({section:'speaking',taskId:task.id,title:task.title,text:$('speakingNotes').value,note:'Самостоятельная устная практика'});el.disabled=true;$('speakingResult').innerHTML='<div class="prep-feedback">Практика сохранена. Прослушай себя и выбери одну вещь для улучшения. Это не оценка IELTS band.</div>';
    }
  });
  document.addEventListener('prep:route',event=>{stopAudio();route(event.detail);});
  window.addEventListener('beforeunload',event=>{if(recordingBusy||PrepServices.hasFailure()){event.preventDefault();event.returnValue='';}});
  setInterval(tick,500);
  if(data.profile){state.daily.limit=data.profile.newLimit+(state.daily.extra || 0);buildQueue();}
  updateHeader();
  setView(data.profile?currentView:'profile');
  return {data,route,save,canLeave:()=>!recordingBusy,recordReview(cardId,rating,isNew){data.reviewLog.push({cardId,rating,isNew,at:Date.now()});save();},undoReview(){data.reviewLog.pop();save();}};
})();
window.prepApp = PrepApp;
