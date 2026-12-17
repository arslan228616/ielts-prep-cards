/* Original mini exercises, not reproduced from Cambridge or a live exam. */
const PREP_DATA = {
  source:'Авторские учебные задания IELTS Mini Prep. Не официальный пробный экзамен.',
  reading:{
    id:'reading-library-1',title:'A library of things',section:'reading',
    passage:[
      'In 2023, a neighbourhood library opened a lending service for household objects. Residents could borrow tools, camping equipment and small kitchen appliances instead of buying items they would rarely use. Membership of the object-lending service was free, although borrowers had to leave a refundable deposit for expensive equipment.',
      'At first, volunteers expected power drills to be the most popular items. However, sewing machines were borrowed more frequently during the first six months. A local repair group offered a monthly workshop to teach members how to use the machines and repair their clothes. The library did not collect information about the age of the borrowers.',
      'The project faced some practical difficulties. Every returned item had to be inspected, and a few damaged objects took several weeks to repair. The organisers therefore introduced online reservations to make availability clearer. They also started asking borrowers to report faults before returning equipment.',
      'A survey found that several members had postponed purchases after using the service. The organisers warned that this did not yet prove a reduction in total household waste. They planned to track buying habits for another year before drawing firm conclusions.'
    ],
    instructions:'Прочитай текст. Для 1–3 выбери TRUE / FALSE / NOT GIVEN. В 4 впиши ONE WORD ONLY из текста.',
    questions:[
      {id:'r1',prompt:'All members had to pay a non-refundable membership fee.',options:['TRUE','FALSE','NOT GIVEN'],answers:['FALSE'],explanation:'Членство было бесплатным. Залог за дорогие предметы возвращался.'},
      {id:'r2',prompt:'Sewing machines were more popular than power drills in the first six months.',options:['TRUE','FALSE','NOT GIVEN'],answers:['TRUE'],explanation:'Во втором абзаце прямо сказано, что швейные машины брали чаще.'},
      {id:'r3',prompt:'Most borrowers were under the age of thirty.',options:['TRUE','FALSE','NOT GIVEN'],answers:['NOT GIVEN'],explanation:'Возраст не собирали. Данных о большинстве заёмщиков нет.'},
      {id:'r4',prompt:'Online ______ were introduced to show which items were available.',answers:['reservations'],explanation:'В третьем абзаце: introduced online reservations. Сохрани множественное число.'}
    ]
  },
  listening:{
    id:'listening-workshop-1',title:'Booking a repair workshop',section:'listening',
    instructions:'Послушай авторское демо. В каждый пропуск впиши ONE WORD AND/OR A NUMBER. Синтез речи — учебный режим, не экзаменационная запись.',
    transcript:'Hello, and thank you for calling the community centre. Our next repair workshop will take place on Saturday, the seventeenth of October. It starts at ten thirty in the morning and ends at one. Please come to the garden room, not the main hall. The workshop costs twelve pounds per person. You should bring a jacket that needs a small repair. We provide needles, thread and scissors. To book your place, leave your name at reception before Friday. There are just eight places available, so please book early.',
    questions:[
      {id:'l1',prompt:'Day of the workshop: ______',answers:['Saturday'],explanation:'В начале записи указан Saturday.'},
      {id:'l2',prompt:'Room: ______ room',answers:['garden'],explanation:'Garden room, а не main hall: обращай внимание на уточнение.'},
      {id:'l3',prompt:'Price per person: £______',answers:['12','twelve'],explanation:'Стоимость twelve pounds per person.'},
      {id:'l4',prompt:'Bring a ______ that needs repairing.',answers:['jacket'],explanation:'Нужно принести jacket. Инструменты предоставляет центр.'}
    ]
  },
  writing:[
    {id:'writing-academic-1',module:'academic',task:1,title:'Task 1 · Library services',minutes:20,minWords:150,
      prompt:'The table shows the percentage of residents using three services at a town library in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      table:{head:['Service','2015','2025'],rows:[['Borrowing printed books','68%','52%'],['Using digital resources','18%','46%'],['Attending workshops','9%','27%']]},
      checklist:['Я выделил главные изменения в overview.','Я сравнил показатели и включил ключевые числа.','Я не добавил причины, которых нет в таблице.','Я проверил времена, артикли и согласование.']},
    {id:'writing-general-1',module:'general',task:1,title:'Task 1 · A letter to the centre',minutes:20,minWords:150,
      prompt:'You attended a course at a local community centre. Write a letter to the manager. Describe what you enjoyed, explain a difficulty you experienced, and suggest an improvement for future courses. Begin: Dear Sir or Madam,',
      checklist:['Я раскрыл все три пункта.','Цель письма ясна с самого начала.','Тон письма последовательный и вежливый.','Я проверил формы глаголов и завершение письма.']},
    {id:'writing-2',module:'both',task:2,title:'Task 2 · Practical education',minutes:40,minWords:250,
      prompt:'Some people believe that university courses should focus on practical employment skills, while others value broader academic knowledge. Discuss both views and give your own opinion.',
      checklist:['Я рассмотрел обе точки зрения.','Моя позиция понятна и последовательна.','У каждой основной идеи есть объяснение и пример.','Я проверил согласование, артикли и окончания слов.']}
  ],
  speaking:[
    {id:'speaking-1',part:1,title:'Part 1 · Your routine',prep:0,seconds:90,prompt:'What do you usually do after studying? Do you prefer planning your day or being spontaneous? Has your daily routine changed recently?'},
    {id:'speaking-2',part:2,title:'Part 2 · A useful skill',prep:60,seconds:120,prompt:'Describe a useful skill you learned. Say what the skill is, how you learned it, why you decided to learn it, and explain how it has helped you.'},
    {id:'speaking-3',part:3,title:'Part 3 · Learning throughout life',prep:0,seconds:120,prompt:'Why is it important for adults to keep learning? Should employers pay for training? How might technology change the skills people need?'}
  ],
  themes:[{id:'education',title:'Education',description:'Учёба и развитие'},{id:'environment',title:'Environment',description:'Природа и ресурсы'},{id:'technology',title:'Technology',description:'Технологии и изменения'},{id:'health',title:'Health',description:'Здоровье и образ жизни'},{id:'work',title:'Work',description:'Работа и карьера'},{id:'society',title:'Society',description:'Люди и общество'}]
};
const THEMATIC_WORDS = [
  ['education','tuition fees','плата за обучение','noun phrase','money paid for teaching','High tuition fees may prevent students from attending university.','pay tuition fees'],
  ['education','critical thinking','критическое мышление','noun phrase','carefully evaluating information','Academic study can develop critical thinking.','develop critical thinking'],
  ['education','lifelong learning','обучение на протяжении жизни','noun phrase','continuing to learn as an adult','Lifelong learning helps people adapt to change.','promote lifelong learning'],
  ['education','academic achievement','учебные достижения','noun phrase','success in education','Access to books can improve academic achievement.','improve academic achievement'],
  ['environment','renewable energy','возобновляемая энергия','noun phrase','energy from sources that are naturally replaced','Investment in renewable energy can reduce dependence on fossil fuels.','invest in renewable energy'],
  ['environment','household waste','бытовые отходы','noun phrase','unwanted material produced in homes','Reusable packaging can reduce household waste.','reduce household waste'],
  ['environment','conserve resources','сохранять ресурсы','verb phrase','avoid using more resources than necessary','Repairing products helps conserve resources.','conserve natural resources'],
  ['environment','disposable packaging','одноразовая упаковка','noun phrase','packaging intended to be used once','Many shops are reducing disposable packaging.','reduce disposable packaging'],
  ['technology','digital literacy','цифровая грамотность','noun phrase','the ability to use digital tools effectively','Schools should teach digital literacy.','improve digital literacy'],
  ['technology','data privacy','конфиденциальность данных','noun phrase','control over access to personal information','Online services should protect data privacy.','protect data privacy'],
  ['technology','technological progress','технологический прогресс','noun phrase','the development of better technology','Technological progress changes how people work.','benefit from technological progress'],
  ['technology','bridge the digital divide','сократить цифровое неравенство','verb phrase','reduce differences in access to technology','Public internet access can bridge the digital divide.','help bridge the digital divide'],
  ['health','a sedentary lifestyle','малоподвижный образ жизни','noun phrase','a way of living involving little physical activity','A sedentary lifestyle can harm long-term health.','lead a sedentary lifestyle'],
  ['health','a balanced diet','сбалансированное питание','noun phrase','a diet with appropriate amounts of different nutrients','Schools can help children learn about a balanced diet.','maintain a balanced diet'],
  ['health','preventive care','профилактическая медицинская помощь','noun phrase','healthcare aimed at preventing illness','Preventive care can reduce demand for hospital treatment.','provide preventive care'],
  ['health','mental well-being','психическое благополучие','noun phrase','a healthy emotional and psychological state','Supportive relationships contribute to mental well-being.','support mental well-being'],
  ['work','employment prospects','перспективы трудоустройства','noun phrase','the chances of finding work','Internships can improve graduates’ employment prospects.','improve employment prospects'],
  ['work','gain practical experience','получить практический опыт','verb phrase','learn by doing real tasks','Students gain practical experience during placements.','gain valuable practical experience'],
  ['work','transferable skills','универсальные навыки','noun phrase','skills useful in different jobs','Teamwork and communication are transferable skills.','develop transferable skills'],
  ['work','job satisfaction','удовлетворённость работой','noun phrase','how content people are with their work','Flexible working hours may improve job satisfaction.','increase job satisfaction'],
  ['society','social cohesion','сплочённость общества','noun phrase','the strength of relationships within a community','Shared public spaces can promote social cohesion.','promote social cohesion'],
  ['society','equal opportunities','равные возможности','noun phrase','fair access to work or education','Public policy should promote equal opportunities.','provide equal opportunities'],
  ['society','civic responsibility','гражданская ответственность','noun phrase','a duty to contribute to society','Volunteering can encourage civic responsibility.','a sense of civic responsibility'],
  ['society','public transport','общественный транспорт','noun phrase','transport available for everyone to use','Reliable public transport can reduce car use.','invest in public transport']
].map(([theme,en,ru,pos,definition,example,collocation],i)=>({id:`topic-${i+1}`,category:'vocab',theme,en,ru,pos,definition,example,collocations:[collocation]}));
CARDS.push(...THEMATIC_WORDS);
