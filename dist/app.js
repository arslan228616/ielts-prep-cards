const CATEGORY_NAMES = {
  grammar: "Красная грамматика",
  linkers: "Связки",
  task2: "Task 2",
  task1: "Task 1",
  spelling: "Орфография",
  vocab: "Словарь 6.5–7"
};

const CORRECTION_EXERCISES = [
  { id: "c01", prompt: "It it proposed that all undergraduate's programmes should include a work placement.", answer: "It has been proposed that all undergraduate programmes should include a work placement.", tip: "Пассив: has been proposed. Перед programmes апостроф не нужен." },
  { id: "c02", prompt: "This requirement could create an additional financial and practical difficulties.", answer: "This requirement could create additional financial and practical difficulties.", tip: "Артикль an нельзя ставить перед существительным во множественном числе." },
  { id: "c03", prompt: "Not every student can afford studying abroad.", answer: "Not every student can afford to study abroad.", tip: "После afford используется to + infinitive: afford to study." },
  { id: "c04", prompt: "Work placements are leading to practical experience and improve employment.", answer: "Work placements provide practical experience and improve graduates' employment prospects.", tip: "Естественные сочетания: provide practical experience и improve employment prospects." },
  { id: "c05", prompt: "An internships introduce students their future profession.", answer: "An internship introduces students to their future profession.", tip: "После an — единственное число; introduce somebody to something." },
  { id: "c06", prompt: "Many students struggle to decide which career should they choose.", answer: "Many students struggle to decide which career they should choose.", alternatives: ["Many students struggle to decide which career to choose."], tip: "В косвенном вопросе прямой порядок слов: which career they should choose." },
  { id: "c07", prompt: "Despite living costs are high, many students participate in exchange programmes.", answer: "Despite high living costs, many students participate in exchange programmes.", alternatives: ["Although living costs are high, many students participate in exchange programmes."], tip: "Despite + noun; although + полное предложение." },
  { id: "c08", prompt: "Due to tuition fees are expensive, some students cannot study abroad.", answer: "Due to high tuition fees, some students cannot study abroad.", alternatives: ["Because tuition fees are expensive, some students cannot study abroad."], tip: "Due to + noun; because + полное предложение." },
  { id: "c09", prompt: "Both studying abroad or completing a placement are beneficial.", answer: "Both studying abroad and completing a placement are beneficial.", tip: "Парная конструкция: both ... and, а не both ... or." },
  { id: "c10", prompt: "The advantages of these programmes outweighs its disadvantages.", answer: "The advantages of these programmes outweigh their disadvantages.", tip: "Advantages — множественное число: outweigh и their." },
  { id: "c11", prompt: "This experiences improve students independency.", answer: "These experiences improve students' independence.", tip: "These + plural; правильное существительное — independence; нужен притяжательный апостроф." },
  { id: "c12", prompt: "Universities provides scholarships for international students.", answer: "Universities provide scholarships for international students.", tip: "Подлежащее во множественном числе требует provide без -s." },
  { id: "c13", prompt: "Practical training improve graduates' employment prospects.", answer: "Practical training improves graduates' employment prospects.", tip: "Training — неисчисляемое существительное в единственном числе: improves." },
  { id: "c14", prompt: "Students can gain an useful experience during internships.", answer: "Students can gain useful experience during internships.", tip: "Experience в значении опыта неисчисляемо: без an." },
  { id: "c15", prompt: "There are many benefit of studying abroad.", answer: "There are many benefits of studying abroad.", tip: "После many требуется существительное во множественном числе." },
  { id: "c16", prompt: "Governments should invest money on public transport.", answer: "Governments should invest money in public transport.", tip: "Устойчивое сочетание: invest money in something." },
  { id: "c17", prompt: "The number of people working remotely have increased.", answer: "The number of people working remotely has increased.", tip: "Главное слово number — единственное число: has increased." },
  { id: "c18", prompt: "Online shopping offer a wider range of products.", answer: "Online shopping offers a wider range of products.", tip: "Online shopping — единственное число: offers." },
  { id: "c19", prompt: "Schools should give priority on practical skills.", answer: "Schools should give priority to practical skills.", tip: "Устойчивое сочетание: give priority to something." },
  { id: "c20", prompt: "Children can socialise between other people at school.", answer: "Children can socialise with other people at school.", tip: "Устойчивое сочетание: socialise with somebody." },
  { id: "c21", prompt: "One of the most effective way is recycling.", answer: "One of the most effective ways is recycling.", tip: "После one of the используется существительное во множественном числе." },
  { id: "c22", prompt: "Governments can implement stricter laws for reduce plastic waste.", answer: "Governments can implement stricter laws to reduce plastic waste.", tip: "Для выражения цели используй to + infinitive: to reduce." },
  { id: "c23", prompt: "Obesity increases the risk of serious condition.", answer: "Obesity increases the risk of serious conditions.", tip: "Общее утверждение о нескольких заболеваниях требует множественного числа." },
  { id: "c24", prompt: "Modern technology has made many process easier.", answer: "Modern technology has made many processes easier.", tip: "После many требуется множественное число: processes." }
];

const PARAPHRASE_EXERCISES = [
  { id: "p01", prompt: "More people are choosing to shop online because it is convenient.", model: "Online shopping is becoming increasingly popular, largely because it saves consumers time and effort.", focus: "Смени подлежащее и замени convenient конкретным объяснением." },
  { id: "p02", prompt: "Some people believe that universities should focus on preparing students for employment.", model: "It is often argued that the primary aim of university education should be to equip students with job-related skills.", focus: "Используй безличную конструкцию и словосочетание equip students with skills." },
  { id: "p03", prompt: "Governments spend large amounts of money on space exploration while social problems remain unresolved.", model: "Considerable public funding is allocated to space research despite the persistence of serious social issues.", focus: "Замени глагольную структуру существительными и сохрани противопоставление." },
  { id: "p04", prompt: "An increasing number of employees are working from home rather than in an office.", model: "Remote working is becoming more common as growing numbers of employees perform their jobs from home.", focus: "Начни с явления remote working и перестрой всё предложение." },
  { id: "p05", prompt: "Private car use causes traffic congestion and air pollution.", model: "A heavy reliance on private vehicles contributes to both road congestion and poor air quality.", focus: "Используй reliance on, contributes to и конструкцию both ... and." },
  { id: "p06", prompt: "More young people are moving to cities to find better jobs.", model: "Cities are attracting a growing number of young adults in search of improved employment opportunities.", focus: "Поменяй подлежащее: cities вместо young people." },
  { id: "p07", prompt: "Many countries are producing more household waste than in the past.", model: "The amount of waste generated by households is rising in many parts of the world.", focus: "Используй пассивное причастие generated by и структуру the amount of." },
  { id: "p08", prompt: "People are eating more unhealthy food and exercising less.", model: "Unhealthy diets and increasingly sedentary lifestyles have become more widespread.", focus: "Замени действия существительными: diets и lifestyles." },
  { id: "p09", prompt: "University students should spend time studying abroad or completing a work placement.", model: "Undergraduate programmes should include either a period of overseas study or practical training in the workplace.", focus: "Смени субъект и используй either ... or." },
  { id: "p10", prompt: "Parents and schools should teach children how to become responsible members of society.", model: "Responsibility for children's social development should be shared by families and educational institutions.", focus: "Используй существительное responsibility и пассивный залог." },
  { id: "p11", prompt: "Governments should spend more money on public transport than on new roads.", model: "Public funds should prioritise improvements to mass transit rather than the construction of additional roads.", focus: "Замени governments на public funds и используй rather than." },
  { id: "p12", prompt: "Technology has made everyday tasks easier, but it has reduced physical activity.", model: "Although technological progress has simplified daily life, it has also encouraged a more sedentary lifestyle.", focus: "Начни с although и замени reduced physical activity на sedentary lifestyle." },
  { id: "p13", prompt: "Studying abroad can improve students' future career opportunities.", model: "Overseas education may enhance graduates' long-term employment prospects.", focus: "Используй точные сочетания enhance и employment prospects." },
  { id: "p14", prompt: "Stricter laws can reduce plastic waste.", model: "The introduction of tougher regulations could help limit the amount of plastic discarded.", focus: "Преврати stricter laws в именную группу и используй could help limit." },
  { id: "p15", prompt: "Academic study develops critical thinking and adaptability.", model: "A broad academic education equips students with analytical skills and the ability to adjust to unfamiliar situations.", focus: "Раскрой abstract words через skills и ability to adjust." }
];

const SENTENCE_EXERCISES = [
  { id: "s01", prompt: "Academic knowledge is important. Practical skills are important too.", connector: "both ... and", answer: "Both academic knowledge and practical skills are important.", tip: "После both называются два равноправных элемента, соединённых and." },
  { id: "s02", prompt: "Technology makes everyday tasks easier. It can reduce physical activity.", connector: "although", answer: "Although technology makes everyday tasks easier, it can reduce physical activity.", tip: "После although идёт полное придаточное предложение." },
  { id: "s03", prompt: "Building public transport is expensive. It can help reduce traffic congestion.", connector: "although", answer: "Although building public transport is expensive, it can help reduce traffic congestion.", tip: "После придаточного в начале предложения ставится запятая." },
  { id: "s04", prompt: "Internships provide practical experience. They improve graduates' employment prospects.", connector: "not only ... but also", answer: "Internships not only provide practical experience but also improve graduates' employment prospects.", tip: "После not only и but also должны стоять грамматически одинаковые элементы." },
  { id: "s05", prompt: "Some students cannot study abroad. Tuition fees are high.", connector: "because", answer: "Some students cannot study abroad because tuition fees are high.", tip: "Because соединяет причину с полным предложением." },
  { id: "s06", prompt: "Living costs are high. Many students need financial support.", connector: "due to", answer: "Due to high living costs, many students need financial support.", tip: "Due to ставится перед существительным или именной группой, а не перед предложением." },
  { id: "s07", prompt: "Remote work saves commuting time. Some employees may feel isolated.", connector: "while", answer: "While remote work saves commuting time, some employees may feel isolated.", alternatives: ["Remote work saves commuting time, while some employees may feel isolated."], tip: "While может противопоставлять две полные идеи." },
  { id: "s08", prompt: "Junk food is convenient. It can damage people's health.", connector: "although", answer: "Although junk food is convenient, it can damage people's health.", tip: "Although показывает уступку: вторая идея неожиданно контрастирует с первой." },
  { id: "s09", prompt: "Recycling schemes were introduced. The amount of household waste remained high.", connector: "despite", answer: "Despite the introduction of recycling schemes, the amount of household waste remained high.", tip: "После despite нужна именная группа: the introduction of recycling schemes." },
  { id: "s10", prompt: "Universities offer internships. These internships give students practical experience.", connector: "which", answer: "Universities offer internships, which give students practical experience.", tip: "Which заменяет предыдущее существительное и вводит дополнительную информацию." },
  { id: "s11", prompt: "Students study abroad. These students often become more independent.", connector: "who", answer: "Students who study abroad often become more independent.", tip: "Who вводит определительное придаточное о людях." },
  { id: "s12", prompt: "Online shopping is convenient. Its popularity continues to grow.", connector: "as", answer: "As online shopping is convenient, its popularity continues to grow.", tip: "As может вводить причину, когда она уже понятна из контекста." },
  { id: "s13", prompt: "Governments improve public transport. Fewer people may rely on private cars.", connector: "if", answer: "If governments improve public transport, fewer people may rely on private cars.", tip: "Для реального возможного условия: if + Present Simple, may/will + verb." },
  { id: "s14", prompt: "Parents model behaviour at home. Schools give children opportunities to cooperate with their peers.", connector: "whereas", answer: "Whereas parents model behaviour at home, schools give children opportunities to cooperate with their peers.", tip: "Whereas подчёркивает различие между двумя полными идеями." },
  { id: "s15", prompt: "Ultra-processed food is widely available. Many people consume too much sugar and salt.", connector: "since", answer: "Since ultra-processed food is widely available, many people consume too much sugar and salt.", tip: "Since может вводить причину и требует полного предложения." },
  { id: "s16", prompt: "Academic study may not prepare students for a specific job. It develops transferable skills.", connector: "even though", answer: "Even though academic study may not prepare students for a specific job, it develops transferable skills.", tip: "Even though выражает сильное противопоставление и вводит полное предложение." },
  { id: "s17", prompt: "Governments introduce stricter regulations. They can reduce plastic waste.", connector: "by + -ing", answer: "By introducing stricter regulations, governments can reduce plastic waste.", tip: "By + -ing показывает способ достижения результата." },
  { id: "s18", prompt: "People can meet their daily needs without leaving home. This encourages a more sedentary lifestyle.", connector: "which", answer: "People can meet their daily needs without leaving home, which encourages a more sedentary lifestyle.", tip: "Which может относиться ко всей предыдущей идее и показывать её результат." }
];

const TRAINER_HINTS = {
  translate: "Переведи фразу и сверься с точным ответом.",
  choice: "Выбери наиболее точный и естественный вариант.",
  gap: "Восстанови одно слово в полезном словосочетании.",
  correction: "Перепиши всё предложение без ошибки. После проверки увидишь правило.",
  mistakes: "Здесь собраны предложения, в которых ты ошибался. Для закрепления ответь правильно ещё раз.",
  sentence: "Объедини две простые идеи в одно грамотное сложное предложение.",
  paraphrase: "Сохрани исходный смысл, но измени лексику и структуру. Здесь нет единственного правильного ответа.",
  test: "Ответь на 10 вопросов подряд и получи итоговый результат."
};

const STORAGE_KEY = "ielts-card-sprint-v1";
const DAY = 86_400_000;
const MINUTE = 60_000;
let legacyStorageBlocked = false;
let state = loadState();
let currentView = "review";
let currentCard = null;
let queue = [];
let completedThisSession = 0;
let revealed = false;
let toastTimer;
let pointerStart = null;
let lastReviewAction = null;
let ratingPending = false;
let trainer = {
  mode: "translate",
  category: "all",
  pool: [],
  index: 0,
  card: null,
  expected: "",
  options: [],
  selectedChoice: null,
  answered: false,
  score: 0,
  attempts: 0,
  testFinished: false
};

const els = Object.fromEntries([
  "examCountdown", "directionToggle", "directionLabel", "dueCount", "learnedCount", "streakCount",
  "masteryLabel", "masteryBar", "deckCount", "categoryFilter", "shuffleButton", "undoButton", "sessionProgress", "sessionMeter", "sessionBar", "flashcardWrap", "flashcard", "cardCategory", "cardState", "starButton",
  "cardKicker", "cardFront", "answer", "cardBack", "cardExample", "revealButton", "ratingPanel",
  "goodInterval", "easyInterval", "swipeActions", "emptyState", "nextReviewText", "addMoreButton", "reviewView",
  "browseView", "mistakesView", "trainerView", "searchCards", "deckList", "mistakesList", "toast",
  "trainerMode", "trainerCategory", "trainerScore", "trainerKicker", "trainerPrompt", "trainerInputArea",
  "trainerFeedback", "trainerCheckButton", "trainerNextButton", "trainerModeHint", "trainerLifetimeScore",
  "trainerMistakesCount", "trainerParaphraseCount"
].map(id => [id, document.getElementById(id)]));

function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function defaultState() {
  return {
    direction: "ru-en",
    progress: {},
    studyDays: [],
    daily: { date: dateKey(), introduced: 0, limit: 15 },
    trainerStats: { attempts: 0, correct: 0, paraphrases: 0, byExercise: {} }
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const defaults = defaultState();
    return {
      ...defaults,
      ...saved,
      progress: saved?.progress || {},
      trainerStats: {
        ...defaults.trainerStats,
        ...(saved?.trainerStats || {}),
        byExercise: saved?.trainerStats?.byExercise || {}
      }
    };
  } catch {
    legacyStorageBlocked = true;
    PrepServices.warn("Не удалось прочитать старый прогресс. Исходные данные не будут перезаписаны. Сохрани резервную копию в профиле.");
    return defaultState();
  }
}

function saveState() {
  if (legacyStorageBlocked) return;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { PrepServices.warn("Не удалось сохранить карточки. Не закрывай страницу и скачай резервную копию в профиле."); }
}

function ensureToday() {
  const today = dateKey();
  if (state.daily?.date !== today) state.daily = { date: today, introduced: 0, limit: window.prepApp?.data.profile?.newLimit || 15 };
}

function cardProgress(card) {
  return state.progress[card.id] || { introduced: false, repetitions: 0, lapses: 0, interval: 0, due: 0 };
}

function getFilteredCards() {
  const category = els.categoryFilter.value;
  const topic = document.getElementById("topicFilter").value;
  return CARDS.filter(card => (topic === "all" || card.theme === topic) && (category === "all" || (category === "starred" ? cardProgress(card).starred : card.category === category)));
}

function selectNewCards(cards, limit) {
  const unseen = cards.filter(card => !cardProgress(card).introduced);
  if (els.categoryFilter.value !== "all") return unseen.slice(0, limit);
  const categoryOrder = ["grammar", "linkers", "vocab", "task2", "task1", "spelling"];
  const selected = [];
  let round = 0;
  while (selected.length < limit) {
    let addedThisRound = false;
    for (const category of categoryOrder) {
      const next = unseen.find(card => card.category === category && !selected.includes(card));
      if (!next) continue;
      selected.push(next);
      addedThisRound = true;
      if (selected.length >= limit) break;
    }
    if (!addedThisRound || ++round > CARDS.length) break;
  }
  return selected;
}

function buildQueue() {
  ensureToday();
  lastReviewAction = null;
  updateUndoButton();
  const now = Date.now();
  const cards = getFilteredCards();
  const due = cards.filter(card => {
    const p = cardProgress(card);
    return p.introduced && p.due <= now;
  }).sort((a, b) => cardProgress(a).due - cardProgress(b).due);
  const remainingNew = Math.max(0, state.daily.limit - state.daily.introduced);
  const unseen = selectNewCards(cards, remainingNew);
  const mode = document.getElementById("reviewMode").value;
  queue = mode === "due" ? due : mode === "new" ? unseen : [...due, ...unseen];
  completedThisSession = 0;
  showNextCard();
  updateStats();
}

function showNextCard() {
  currentCard = queue.shift() || null;
  revealed = false;
  els.answer.hidden = true;
  els.ratingPanel.hidden = true;
  els.revealButton.hidden = false;

  if (!currentCard) {
    els.flashcardWrap.hidden = true;
    els.swipeActions.hidden = true;
    els.emptyState.hidden = false;
    updateNextReviewText();
    updateSessionProgress();
    return;
  }

  els.flashcardWrap.hidden = false;
  els.swipeActions.hidden = false;
  els.emptyState.hidden = true;
  const p = cardProgress(currentCard);
  const front = state.direction === "ru-en" ? currentCard.ru : currentCard.en;
  const back = state.direction === "ru-en" ? currentCard.en : currentCard.ru;
  els.cardCategory.textContent = CATEGORY_NAMES[currentCard.category];
  els.cardState.textContent = p.introduced ? `Повтор · ${p.repetitions}` : "Новая";
  const starred = Boolean(p.starred);
  els.starButton.textContent = starred ? "★" : "☆";
  els.starButton.classList.toggle("active", starred);
  els.starButton.setAttribute("aria-pressed", String(starred));
  els.starButton.setAttribute("aria-label", starred ? "Убрать карточку из избранного" : "Добавить карточку в избранное");
  els.cardKicker.textContent = state.direction === "ru-en" ? "Вспомни по-английски" : "Вспомни по-русски";
  els.cardFront.textContent = front;
  els.cardBack.textContent = back;
  els.cardFront.lang = state.direction === "ru-en" ? "ru" : "en";
  els.cardBack.lang = state.direction === "ru-en" ? "en" : "ru";
  els.cardExample.textContent = currentCard.example;
  document.getElementById("cardDetails").textContent = [currentCard.pos, currentCard.ipa, currentCard.definition, currentCard.collocations?.join(" · ")].filter(Boolean).join(" · ");
  if (p.introduced) els.cardState.title = `Повторить: ${new Date(p.due).toLocaleString("ru")}`;
  const intervals = previewIntervals(p);
  els.goodInterval.textContent = intervals.good;
  els.easyInterval.textContent = intervals.easy;
  updateSessionProgress();
}

function revealCard() {
  if (!currentCard || revealed) return;
  revealed = true;
  els.answer.hidden = false;
  els.ratingPanel.hidden = false;
  els.revealButton.hidden = true;
}

function handleRatingInput(rating, direct = false) {
  if (!currentCard || ratingPending) return;
  if (!revealed && !direct) {
    revealCard();
    showToast("Перевод открыт — теперь оцени ответ");
    return;
  }
  if (!revealed) revealed = true;
  ratingPending = true;
  const cardId = currentCard.id;
  const animation = rating === "again" ? "swipe-left" : "swipe-right";
  els.flashcard.classList.add(animation);
  window.setTimeout(() => {
    els.flashcard.classList.remove(animation);
    if (currentCard?.id === cardId) rateCard(rating);
    ratingPending = false;
  }, 120);
}

function previewIntervals(p) {
  const goodDays = PrepCore.schedule(p, "good", Date.now()).interval;
  const easyDays = PrepCore.schedule(p, "easy", Date.now()).interval;
  return {
    good: goodDays === 1 ? "завтра" : `через ${goodDays} дн.`,
    easy: `через ${easyDays} дн.`
  };
}

function rateCard(rating) {
  if (!currentCard || !revealed) return;
  const now = Date.now();
  const ratedCard = currentCard;
  const previousProgress = Object.prototype.hasOwnProperty.call(state.progress, ratedCard.id)
    ? { ...state.progress[ratedCard.id] }
    : null;
  lastReviewAction = {
    card: ratedCard,
    previousProgress,
    dailyIntroduced: state.daily.introduced,
    studyDays: [...state.studyDays],
    completedThisSession
  };
  let p = { ...cardProgress(currentCard) };
  const isNew = !p.introduced;
  if (!p.introduced) {
    p.introduced = true;
    state.daily.introduced += 1;
  }

  p = PrepCore.schedule(p, rating, now);
  state.progress[currentCard.id] = p;
  window.prepApp?.recordReview(currentCard.id, rating, isNew);
  recordStudyDay();
  saveState();
  completedThisSession += 1;
  updateUndoButton();
  showToast(rating === "again" ? "Вернём эту карточку через минуту" : "Сохранено в расписании");
  updateStats();
  showNextCard();
}

function recordStudyDay() {
  const today = dateKey();
  if (!state.studyDays.includes(today)) state.studyDays.push(today);
  state.studyDays = state.studyDays.slice(-120);
}

function calculateStreak() {
  const days = new Set(state.studyDays);
  let streak = 0;
  const cursor = new Date();
  if (!days.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (days.has(dateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function updateStats() {
  ensureToday();
  const now = Date.now();
  const cards = getFilteredCards();
  const dueReviews = cards.filter(card => {
    const p = cardProgress(card);
    return p.introduced && p.due <= now;
  }).length;
  const availableNew = Math.min(
    Math.max(0, state.daily.limit - state.daily.introduced),
    cards.filter(card => !cardProgress(card).introduced).length
  );
  els.dueCount.textContent = dueReviews + availableNew;
  const mastered = CARDS.filter(card => cardProgress(card).interval >= 7).length;
  els.learnedCount.textContent = mastered;
  els.masteryLabel.textContent = `${mastered} / ${CARDS.length} усвоено`;
  els.deckCount.textContent = `${CARDS.length} карточек`;
  els.masteryBar.style.width = `${Math.round((mastered / CARDS.length) * 100)}%`;
  els.streakCount.textContent = calculateStreak();
}

function updateSessionProgress() {
  const total = completedThisSession + queue.length + (currentCard ? 1 : 0);
  els.sessionProgress.textContent = `${completedThisSession} / ${total}`;
  const percent = total ? Math.round((completedThisSession / total) * 100) : 100;
  els.sessionBar.style.width = `${percent}%`;
  els.sessionMeter.setAttribute("aria-valuemax", String(total));
  els.sessionMeter.setAttribute("aria-valuenow", String(completedThisSession));
}

function updateUndoButton() {
  els.undoButton.disabled = !lastReviewAction;
}

function undoLastRating() {
  if (!lastReviewAction || ratingPending) return;
  const action = lastReviewAction;
  if (action.previousProgress) state.progress[action.card.id] = action.previousProgress;
  else delete state.progress[action.card.id];
  state.daily.introduced = action.dailyIntroduced;
  state.studyDays = action.studyDays;
  completedThisSession = action.completedThisSession;
  window.prepApp?.undoReview();
  if (currentCard) queue.unshift(currentCard);
  queue.unshift(action.card);
  lastReviewAction = null;
  updateUndoButton();
  saveState();
  updateStats();
  showNextCard();
  showToast("Последняя оценка отменена");
}

function updateNextReviewText() {
  ensureToday();
  const cards = getFilteredCards();
  const dueNow = cards.some(card => {
    const p = cardProgress(card);
    return p.introduced && p.due <= Date.now();
  });
  const unseenRemain = cards.some(card => !cardProgress(card).introduced);
  const mode = document.getElementById("reviewMode").value;
  els.addMoreButton.textContent = dueNow
    ? "Начать повторение"
    : unseenRemain
      ? "Добавить ещё 10 новых"
      : "Проверить повторения";
  if (mode === "due") els.addMoreButton.textContent = "Проверить повторения";

  const next = cards.map(card => cardProgress(card)).filter(p => p.introduced && p.due > Date.now()).sort((a,b) => a.due - b.due)[0];
  if (!next) {
    els.nextReviewText.textContent = mode === "due" ? "Сейчас нет карточек для повторения. Можно переключиться на новые слова." : unseenRemain ? "Дневной лимит новых карточек выполнен. Можно остановиться или добавить ещё 10." : "Все доступные карточки пройдены.";
    return;
  }
  els.nextReviewText.textContent = `Следующее повторение: ${new Date(next.due).toLocaleString("ru", {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"})}.`;
}

function addMoreCards() {
  ensureToday();
  const hasDueNow = getFilteredCards().some(card => {
    const p = cardProgress(card);
    return p.introduced && p.due <= Date.now();
  });
  if (!hasDueNow && document.getElementById("reviewMode").value !== "due") { state.daily.limit += 10; state.daily.extra = (state.daily.extra || 0) + 10; }
  saveState();
  buildQueue();
}

function toggleStar() {
  if (!currentCard) return;
  const progress = cardProgress(currentCard);
  const next = { ...progress, starred: !progress.starred };
  state.progress[currentCard.id] = next;
  saveState();
  const starred = Boolean(next.starred);
  els.starButton.textContent = starred ? "★" : "☆";
  els.starButton.classList.toggle("active", starred);
  els.starButton.setAttribute("aria-pressed", String(starred));
  els.starButton.setAttribute("aria-label", starred ? "Убрать карточку из избранного" : "Добавить карточку в избранное");
  updateStats();
  showToast(starred ? "Добавлено в избранное" : "Убрано из избранного");
  if (!starred && els.categoryFilter.value === "starred") buildQueue();
}

function shuffleReviewQueue() {
  if (!currentCard) buildQueue();
  if (!currentCard) {
    showToast("Сейчас нечего перемешивать");
    return;
  }

  const previousCardId = currentCard.id;
  const shuffledCards = shuffle([currentCard, ...queue]);
  if (shuffledCards.length < 2) {
    showToast("В этой колоде только одна карточка");
    return;
  }

  if (shuffledCards[0].id === previousCardId) {
    const differentCardIndex = shuffledCards.findIndex(card => card.id !== previousCardId);
    [shuffledCards[0], shuffledCards[differentCardIndex]] = [shuffledCards[differentCardIndex], shuffledCards[0]];
  }

  queue = shuffledCards;
  currentCard = null;
  showNextCard();
  els.flashcard.classList.remove("shuffle-pop");
  requestAnimationFrame(() => els.flashcard.classList.add("shuffle-pop"));
  window.setTimeout(() => els.flashcard.classList.remove("shuffle-pop"), 220);
  showToast("Показана другая карточка");
}

function setDirection() {
  state.direction = state.direction === "ru-en" ? "en-ru" : "ru-en";
  els.directionLabel.textContent = state.direction === "ru-en" ? "RU → EN" : "EN → RU";
  saveState();
  if (currentCard) {
    queue.unshift(currentCard);
    showNextCard();
  }
  renderLists();
}

function setView(view) {
  const valid = ["home","profile","progress","reading","listening","writing","speaking","review","browse","mistakes","trainer"];
  if (!valid.includes(view)) view = "home";
  if (currentView !== view && window.prepApp && !window.prepApp.canLeave()) {
    showToast("Сначала останови запись голоса");
    history.replaceState(null, "", `#${currentView}`);
    return;
  }
  currentView = view;
  document.querySelectorAll(".tab").forEach(tab => {
    const active = tab.dataset.view === view;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  els.reviewView.hidden = view !== "review";
  els.browseView.hidden = view !== "browse";
  els.mistakesView.hidden = view !== "mistakes";
  els.trainerView.hidden = view !== "trainer";
  if (view === "browse" || view === "mistakes") renderLists();
  if (view === "trainer" && !trainer.pool.length) resetTrainer();
  history.replaceState(null, "", `#${view}`);
  document.dispatchEvent(new CustomEvent("prep:route", {detail:view}));
}

function syncViewFromHash() {
  const view = location.hash.slice(1);
  if (view !== currentView) setView(view);
}

function renderLists() {
  const query = (els.searchCards.value || "").trim().toLowerCase();
  const cards = CARDS.filter(card => `${card.ru} ${card.en} ${card.example}`.toLowerCase().includes(query));
  els.deckList.innerHTML = cards.map(cardItemMarkup).join("") || '<p class="deck-empty">Ничего не найдено.</p>';
  const mistakes = CARDS.filter(card => cardProgress(card).lapses > 0).sort((a,b) => cardProgress(b).lapses - cardProgress(a).lapses);
  els.mistakesList.innerHTML = mistakes.map(cardItemMarkup).join("") || '<p class="deck-empty">Здесь появятся карточки, которые ты оценил как «Снова».</p>';
}

function cardItemMarkup(card) {
  const p = cardProgress(card);
  return `<article class="deck-item"><div><strong>${escapeHtml(card.ru)}</strong><p>${escapeHtml(card.en)}</p></div><span class="mini-pill">${p.lapses ? `ошибок: ${p.lapses}` : CATEGORY_NAMES[card.category]}</span></article>`;
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function trainerCards() {
  if (trainer.category === "starred") return CARDS.filter(card => cardProgress(card).starred);
  return trainer.category === "all" ? CARDS : CARDS.filter(card => card.category === trainer.category);
}

function exerciseProgress(exercise) {
  return state.trainerStats.byExercise[exercise.id] || { correct: 0, wrong: 0 };
}

function exercisesToRepeat() {
  return [...CORRECTION_EXERCISES, ...SENTENCE_EXERCISES].filter(exercise => {
    const progress = exerciseProgress(exercise);
    return progress.wrong > 0 && progress.correct <= progress.wrong;
  });
}

function updateTrainerHistory() {
  const stats = state.trainerStats;
  els.trainerLifetimeScore.textContent = stats.attempts
    ? `${Math.round((stats.correct / stats.attempts) * 100)}%`
    : "—";
  els.trainerMistakesCount.textContent = String(exercisesToRepeat().length);
  els.trainerParaphraseCount.textContent = String(stats.paraphrases || 0);
}

function recordTrainerAttempt(correct) {
  const stats = state.trainerStats;
  stats.attempts += 1;
  if (correct) stats.correct += 1;
  if (["correction", "sentence", "mistakes"].includes(trainer.mode)) {
    const current = exerciseProgress(trainer.card);
    stats.byExercise[trainer.card.id] = {
      correct: current.correct + (correct ? 1 : 0),
      wrong: current.wrong + (correct ? 0 : 1)
    };
  }
  saveState();
  updateTrainerHistory();
}

function resetTrainer() {
  const usesDedicatedExercises = ["correction", "mistakes", "sentence", "paraphrase"].includes(trainer.mode);
  const source = trainer.mode === "correction"
    ? shuffle(CORRECTION_EXERCISES)
    : trainer.mode === "mistakes"
      ? shuffle(exercisesToRepeat())
      : trainer.mode === "sentence"
        ? shuffle(SENTENCE_EXERCISES)
        : trainer.mode === "paraphrase"
          ? shuffle(PARAPHRASE_EXERCISES)
          : shuffle(trainerCards());
  els.trainerCategory.disabled = usesDedicatedExercises;
  els.trainerModeHint.textContent = TRAINER_HINTS[trainer.mode];
  trainer.pool = trainer.mode === "test" ? source.slice(0, Math.min(10, source.length)) : source;
  trainer.index = 0;
  trainer.card = null;
  trainer.expected = "";
  trainer.options = [];
  trainer.selectedChoice = null;
  trainer.answered = false;
  trainer.score = 0;
  trainer.attempts = 0;
  trainer.testFinished = false;
  updateTrainerHistory();
  renderTrainerExercise();
}

function normalizeAnswer(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^\p{L}\p{N}'\- ]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function answersMatch(userAnswer, expected) {
  const user = normalizeAnswer(userAnswer);
  if (!user) return false;
  const candidates = Array.isArray(expected)
    ? expected
    : String(expected).split(/\s+\/\s+|\s+·\s+/);
  return candidates.some(candidate => normalizeAnswer(candidate) === user);
}

function makeGapPhrase(phrase) {
  const words = String(phrase).trim().split(/\s+/);
  const index = words.length > 2 ? Math.floor(words.length / 2) : 0;
  const expected = words[index].replace(/[.,!?…]/g, "");
  words[index] = "_____";
  return { display: words.join(" "), expected };
}

function updateTrainerScore() {
  if (trainer.mode === "paraphrase") {
    els.trainerScore.textContent = `Выполнено ${trainer.attempts}`;
    return;
  }
  const total = trainer.mode === "test" ? trainer.pool.length : trainer.attempts;
  els.trainerScore.textContent = `Счёт ${trainer.score}/${total}`;
}

function renderTrainerExercise() {
  if (!trainer.pool.length) {
    const noMistakes = trainer.mode === "mistakes";
    els.trainerKicker.textContent = noMistakes ? "Ошибок для повторения пока нет" : "В этой теме пока нет карточек";
    els.trainerPrompt.textContent = noMistakes
      ? "Сначала реши задания «Исправь ошибку» или «Сложное предложение»"
      : "Добавь карточки в избранное или выбери другую тему";
    els.trainerInputArea.innerHTML = "";
    els.trainerFeedback.hidden = true;
    els.trainerCheckButton.hidden = true;
    els.trainerNextButton.hidden = true;
    updateTrainerScore();
    return;
  }
  if (trainer.testFinished) {
    renderTestResult();
    return;
  }
  const card = trainer.pool[trainer.index % trainer.pool.length];
  trainer.card = card;
  trainer.selectedChoice = null;
  trainer.answered = false;
  trainer.options = [];
  els.trainerFeedback.hidden = true;
  els.trainerFeedback.classList.remove("wrong");
  els.trainerCheckButton.hidden = false;
  els.trainerNextButton.hidden = true;
  els.trainerInputArea.innerHTML = "";

  if (trainer.mode === "translate") {
    els.trainerKicker.textContent = "Переведи на английский";
    els.trainerPrompt.textContent = card.ru;
    trainer.expected = card.en;
    els.trainerInputArea.innerHTML = '<input class="trainer-input" id="trainerAnswerInput" type="text" autocomplete="off" placeholder="Напиши английский вариант…" aria-label="Твой ответ" />';
  } else if (trainer.mode === "choice" || trainer.mode === "test") {
    els.trainerKicker.textContent = trainer.mode === "test"
      ? `Экспресс-тест · вопрос ${trainer.index + 1}/${trainer.pool.length}`
      : "Выбери правильный вариант";
    els.trainerPrompt.textContent = card.ru;
    trainer.expected = card.en;
    const distractors = shuffle(trainerCards().filter(item => item.id !== card.id)).slice(0, 3).map(item => item.en);
    trainer.options = shuffle([card.en, ...distractors]);
    els.trainerInputArea.innerHTML = `<div class="choice-grid">${trainer.options.map((_, index) => `<button class="choice-button" type="button" data-choice-index="${index}"></button>`).join("")}</div>`;
    els.trainerInputArea.querySelectorAll("[data-choice-index]").forEach(button => {
      const index = Number(button.dataset.choiceIndex);
      button.textContent = trainer.options[index];
      button.addEventListener("click", () => {
        if (trainer.answered) return;
        trainer.selectedChoice = trainer.options[index];
        els.trainerInputArea.querySelectorAll(".choice-button").forEach(item => item.classList.remove("selected"));
        button.classList.add("selected");
      });
    });
  } else if (trainer.mode === "gap") {
    els.trainerKicker.textContent = "Вставь пропуск";
    const gap = makeGapPhrase(card.en);
    els.trainerPrompt.textContent = gap.display;
    trainer.expected = gap.expected;
    els.trainerInputArea.innerHTML = '<input class="trainer-input" id="trainerAnswerInput" type="text" autocomplete="off" placeholder="Вставь пропущенное слово…" aria-label="Пропущенное слово" />';
  } else if (trainer.mode === "sentence" || (trainer.mode === "mistakes" && card.id.startsWith("s"))) {
    els.trainerKicker.textContent = trainer.mode === "mistakes" ? "Повтори сложное предложение" : "Составь сложное предложение";
    els.trainerPrompt.textContent = card.prompt;
    trainer.expected = [card.answer, ...(card.alternatives || [])];
    els.trainerInputArea.innerHTML = `<div class="sentence-instruction">Используй: <strong>${escapeHtml(card.connector)}</strong></div><textarea class="trainer-input" id="trainerAnswerInput" autocomplete="off" spellcheck="false" placeholder="Объедини две идеи…" aria-label="Сложное предложение"></textarea>`;
  } else if (trainer.mode === "correction" || trainer.mode === "mistakes") {
    els.trainerKicker.textContent = trainer.mode === "mistakes" ? "Повтори свою ошибку" : "Найди и исправь ошибку";
    els.trainerPrompt.textContent = card.prompt;
    trainer.expected = [card.answer, ...(card.alternatives || [])];
    els.trainerInputArea.innerHTML = '<input class="trainer-input" id="trainerAnswerInput" type="text" autocomplete="off" spellcheck="false" placeholder="Напиши исправленное предложение…" aria-label="Исправленное предложение" />';
  } else {
    els.trainerKicker.textContent = "Перефразируй, сохранив смысл";
    els.trainerPrompt.textContent = card.prompt;
    trainer.expected = card.model;
    els.trainerInputArea.innerHTML = '<textarea class="trainer-input" id="trainerAnswerInput" autocomplete="off" spellcheck="false" placeholder="Напиши свой вариант…" aria-label="Твой перефраз"></textarea>';
  }
  updateTrainerScore();
}

function checkTrainer() {
  if (trainer.answered || !trainer.card) return;
  const isChoice = trainer.mode === "choice" || trainer.mode === "test";
  const input = isChoice
    ? trainer.selectedChoice
    : document.getElementById("trainerAnswerInput")?.value;
  if (isChoice && !input) {
    showToast("Сначала выбери вариант");
    return;
  }
  if (trainer.mode === "paraphrase") {
    if (normalizeAnswer(input).split(" ").filter(Boolean).length < 6) {
      showToast("Напиши полное предложение — хотя бы 6 слов");
      return;
    }
    trainer.answered = true;
    trainer.attempts += 1;
    state.trainerStats.paraphrases += 1;
    saveState();
    updateTrainerHistory();
    const inputElement = document.getElementById("trainerAnswerInput");
    if (inputElement) inputElement.disabled = true;
    els.trainerFeedback.hidden = false;
    els.trainerFeedback.classList.remove("wrong");
    els.trainerFeedback.textContent = `Образец: ${trainer.card.model}\n\nФокус: ${trainer.card.focus}\n\nСравни: смысл сохранён? Структура и ключевые слова изменены?`;
    els.trainerCheckButton.hidden = true;
    els.trainerNextButton.hidden = false;
    els.trainerNextButton.textContent = "Следующее →";
    updateTrainerScore();
    return;
  }
  const correct = answersMatch(input, trainer.expected);
  trainer.answered = true;
  trainer.attempts += 1;
  if (correct) trainer.score += 1;
  recordTrainerAttempt(correct);

  if (isChoice) {
    els.trainerInputArea.querySelectorAll(".choice-button").forEach(button => {
      const option = trainer.options[Number(button.dataset.choiceIndex)];
      button.disabled = true;
      if (answersMatch(option, trainer.expected)) button.classList.add("correct");
      if (option === trainer.selectedChoice && !correct) button.classList.add("incorrect");
    });
  } else {
    const inputElement = document.getElementById("trainerAnswerInput");
    if (inputElement) inputElement.disabled = true;
  }
  els.trainerFeedback.hidden = false;
  els.trainerFeedback.classList.toggle("wrong", !correct);
  if (["correction", "sentence", "mistakes"].includes(trainer.mode)) {
    const answerLabel = trainer.card.id.startsWith("s") ? "Возможный вариант" : "Исправленный вариант";
    els.trainerFeedback.textContent = correct
      ? `✓ Верно.\nПравило: ${trainer.card.tip}`
      : `${answerLabel}: ${trainer.card.answer}\nПравило: ${trainer.card.tip}`;
  } else {
    els.trainerFeedback.textContent = correct
      ? `✓ Верно. ${trainer.card.example}`
      : `Почти. Правильный ответ: ${trainer.card.en}. ${trainer.card.example}`;
  }
  els.trainerCheckButton.hidden = true;
  els.trainerNextButton.hidden = false;
  els.trainerNextButton.textContent = trainer.mode === "test" && trainer.attempts >= trainer.pool.length
    ? "Показать результат"
    : "Следующее →";
  updateTrainerScore();
}

function renderTestResult() {
  els.trainerKicker.textContent = "Экспресс-тест завершён";
  els.trainerPrompt.textContent = `${trainer.score} из ${trainer.pool.length}`;
  els.trainerInputArea.innerHTML = `<div class="test-result-copy">${trainer.score >= Math.ceil(trainer.pool.length * 0.8) ? "Отличный результат — продолжай закреплять лексику." : "Хорошее начало — повтори ошибки и пройди тест ещё раз."}</div>`;
  els.trainerFeedback.hidden = true;
  els.trainerCheckButton.hidden = true;
  els.trainerNextButton.hidden = false;
  els.trainerNextButton.textContent = "Пройти ещё раз";
  updateTrainerScore();
}

function nextTrainer() {
  if (trainer.mode === "mistakes") {
    trainer.pool = shuffle(exercisesToRepeat());
    trainer.index = 0;
    renderTrainerExercise();
    return;
  }
  if (trainer.mode === "test" && trainer.testFinished) {
    resetTrainer();
    return;
  }
  if (trainer.mode === "test" && trainer.attempts >= trainer.pool.length) {
    trainer.testFinished = true;
    renderTestResult();
    return;
  }
  trainer.index += 1;
  renderTrainerExercise();
}

function updateCountdown() {
  els.examCountdown.textContent = "Твой план подготовки";
}

function showToast(message) {
  clearTimeout(toastTimer);
  els.toast.textContent = message;
  els.toast.classList.add("show");
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 1700);
}

function registerWebMcpTools() {
  const context = document.modelContext;
  if (!context?.registerTool) return;
  const tools = [
    {
      name: "get_study_status",
      title: "Показать прогресс IELTS",
      description: "Возвращает количество изученных и сложных карточек в текущей колоде.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: true, untrustedContentHint: false },
      execute: () => ({ total: CARDS.length, introduced: CARDS.filter(c => cardProgress(c).introduced).length, mastered: CARDS.filter(c => cardProgress(c).interval >= 7).length, difficult: CARDS.filter(c => cardProgress(c).lapses > 0).length, streak: calculateStreak() })
    },
    {
      name: "start_due_review",
      title: "Начать повторение",
      description: "Открывает экран повторения и показывает ближайшую карточку на сегодня.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: false, untrustedContentHint: false },
      execute: () => { setView("review"); buildQueue(); return { started: true, cardsAvailable: queue.length + (currentCard ? 1 : 0) }; }
    },
    {
      name: "rate_current_card",
      title: "Оценить текущую карточку",
      description: "Сохраняет оценку текущей открытой карточки и планирует следующее повторение.",
      inputSchema: { type: "object", properties: { rating: { type: "string", enum: ["again", "hard", "good", "easy"] } }, required: ["rating"], additionalProperties: false },
      annotations: { readOnlyHint: false, untrustedContentHint: false },
      execute: input => {
        if (!currentCard || !revealed) throw new Error("Сначала нужно открыть ответ текущей карточки.");
        const cardId = currentCard.id;
        rateCard(input.rating);
        return { ratedCard: cardId, rating: input.rating, saved: true };
      }
    }
  ];
  tools.forEach(tool => { try { void Promise.resolve(context.registerTool(tool)).catch(() => {}); } catch {} });
}

function refreshDueState() {
  if (currentView !== "review") return;
  updateStats();
  if (!currentCard) buildQueue();
  else updateNextReviewText();
}

els.revealButton.addEventListener("click", revealCard);
els.directionToggle.addEventListener("click", setDirection);
els.categoryFilter.addEventListener("change", buildQueue);
document.getElementById("topicFilter").addEventListener("change", buildQueue);
document.getElementById("reviewMode").addEventListener("change", buildQueue);
document.getElementById("pronounceCard").addEventListener("click", () => {
  if (!currentCard || !revealed) return;
  if (!window.speechSynthesis) { showToast("Произношение недоступно в этом браузере"); return; }
  speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(currentCard.en); speech.lang = "en-GB";
  speech.onerror = () => showToast("Не удалось включить голос устройства"); speechSynthesis.speak(speech);
});
els.shuffleButton.addEventListener("click", shuffleReviewQueue);
els.undoButton.addEventListener("click", undoLastRating);
els.starButton.addEventListener("click", event => {
  event.stopPropagation();
  toggleStar();
});
els.addMoreButton.addEventListener("click", addMoreCards);
els.searchCards.addEventListener("input", renderLists);
function handleTrainerModeChange() {
  trainer.mode = els.trainerMode.value;
  resetTrainer();
}

function handleTrainerCategoryChange() {
  trainer.category = els.trainerCategory.value;
  resetTrainer();
}

els.trainerMode.addEventListener("change", handleTrainerModeChange);
els.trainerCategory.addEventListener("change", handleTrainerCategoryChange);
els.trainerCheckButton.addEventListener("click", checkTrainer);
els.trainerNextButton.addEventListener("click", nextTrainer);
els.flashcard.addEventListener("click", event => {
  if (!event.target.closest("button")) revealCard();
});
els.flashcard.addEventListener("pointerdown", event => {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  pointerStart = { x: event.clientX, y: event.clientY };
});
els.flashcard.addEventListener("pointerup", event => {
  if (!pointerStart) return;
  const deltaX = event.clientX - pointerStart.x;
  const deltaY = event.clientY - pointerStart.y;
  pointerStart = null;
  if (Math.abs(deltaX) < 60 || Math.abs(deltaX) < Math.abs(deltaY)) return;
  event.preventDefault();
  handleRatingInput(deltaX < 0 ? "again" : "good", true);
});
els.flashcard.addEventListener("pointercancel", () => { pointerStart = null; });
document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => setView(tab.dataset.view)));
document.querySelectorAll("[data-rating]").forEach(button => button.addEventListener("click", () => {
  button.blur();
  handleRatingInput(button.dataset.rating);
}));
document.querySelectorAll("[data-swipe-rating]").forEach(button => button.addEventListener("click", () => {
  button.blur();
  handleRatingInput(button.dataset.swipeRating, true);
}));
document.addEventListener("keydown", event => {
  if (event.repeat || event.altKey) return;
  const activeTag = document.activeElement?.tagName;
  if (["INPUT", "SELECT", "TEXTAREA"].includes(activeTag)) {
    if (currentView === "trainer" && activeTag === "INPUT" && event.key === "Enter" && !trainer.answered) checkTrainer();
    if (currentView === "trainer" && activeTag === "TEXTAREA" && event.key === "Enter" && (event.ctrlKey || event.metaKey) && !trainer.answered) {
      event.preventDefault();
      checkTrainer();
    }
    return;
  }
  if (currentView === "review") {
    if (event.metaKey || event.ctrlKey) return;
    const focusedControl = ["BUTTON", "A"].includes(activeTag);
    if (!focusedControl && (event.code === "Space" || event.key === "ArrowUp" || event.key === "ArrowDown")) {
      event.preventDefault();
      revealCard();
    }
    if (event.key === "ArrowLeft") { event.preventDefault(); handleRatingInput("again", true); }
    if (event.key === "ArrowRight") { event.preventDefault(); handleRatingInput("good", true); }
    if (["1", "2", "3", "4"].includes(event.key)) handleRatingInput(["again", "hard", "good", "easy"][Number(event.key) - 1]);
  } else if (currentView === "trainer" && event.key === "Enter") {
    event.preventDefault();
    if (trainer.answered) nextTrainer();
    else checkTrainer();
  }
});
window.addEventListener("hashchange", syncViewFromHash);

updateCountdown();
ensureToday();
els.directionLabel.textContent = state.direction === "ru-en" ? "RU → EN" : "EN → RU";
trainer.mode = els.trainerMode.value;
trainer.category = els.trainerCategory.value;
resetTrainer();
setView(location.hash.slice(1) || "home");
buildQueue();
registerWebMcpTools();
window.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") refreshDueState(); });
window.setInterval(refreshDueState, 30_000);

if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
