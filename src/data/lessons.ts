// All 35 days of the plan. Edit the text here to change a lesson.

export interface Lesson {
  day: number;
  week: number;
  type: 'lesson' | 'review';
  /** Full title of the grammar point */
  title: string;
  /** Short name, used in lists */
  short: string;
  /** Lesson days: the rule to read out loud */
  rule?: string;
  /** Lesson days: 5 sentences to say 5 times each */
  sentences?: string[];
  /** Lesson days: patterns for the swap drill */
  swap?: string[];
  /** The 15-minute speaking topic */
  topic: string;
  /** Review days: which days to repeat */
  covers?: number[];
  /** Review days: what to check in the recording */
  check?: string;
}

export const weeks = [
  { n: 1, name: 'Your three biggest errors' },
  { n: 2, name: 'Questions, negatives, articles, future' },
  { n: 3, name: 'Polite and professional talk' },
  { n: 4, name: 'Describing and comparing' },
  { n: 5, name: 'Longer, connected speech' },
];

export const lessons: Lesson[] = [
  // ---------- WEEK 1 ----------
  {
    day: 1, week: 1, type: 'lesson',
    title: 'am / is / are + -ing', short: 'be + -ing',
    rule: 'Every -ing verb needs am, is, or are before it. Never say "I working". Say "I am working".',
    sentences: [
      'I am working on a new configurator.',
      'The client is waiting for my reply.',
      'We are testing the 3D model today.',
      'I am not charging extra for this change.',
      'Are you using Shopify or WooCommerce?',
    ],
    swap: ['I am ___ing ___ right now.', 'The client is ___ing ___.'],
    topic: 'What are you working on this week? Describe each project, what you are doing, and what the client is asking for.',
  },
  {
    day: 2, week: 1, type: 'lesson',
    title: 'was / were + -ing', short: 'was / were + -ing',
    rule: 'For an action in progress in the past, use was (I, he, she, it) or were (you, we, they) + -ing.',
    sentences: [
      'I was rendering the animation when the client called.',
      'We were discussing the price yesterday.',
      'The server was running slowly last night.',
      'I was not expecting that feedback.',
      'What were you doing at that time?',
    ],
    swap: ['I was ___ing when ___ happened.'],
    topic: 'Tell the story of a difficult project. What were you doing when the problem happened? What was the client asking for?',
  },
  {
    day: 3, week: 1, type: 'lesson',
    title: 'Plurals (-s on nouns)', short: 'Plurals',
    rule: 'More than one = add -s. After numbers, many, some, a few, several, these, those, all: always plural.',
    sentences: [
      'I have three clients this month.',
      'The configurator has many options.',
      'I sent two quotes last week.',
      'These models need a few changes.',
      'Most of my projects come from Upwork.',
    ],
    swap: ['I have two / three / many ___s.  (Change the noun 10 times.)'],
    topic: 'Describe your services. How many projects, clients, tools, and products do you work with? Count things out loud.',
  },
  {
    day: 4, week: 1, type: 'lesson',
    title: 'he / she / it + verb-s', short: 'Verb + s',
    rule: 'In the simple present, add -s to the verb after he, she, it, or one thing or person. "The client wants", not "the client want".',
    sentences: [
      'The client wants a faster delivery.',
      'The plugin works with WooCommerce.',
      'My laptop takes ten minutes to render.',
      'She sends feedback every Monday.',
      'It costs more, but it looks better.',
    ],
    swap: ['The client ___s ___.', 'This tool ___s ___.'],
    topic: 'Explain how a 3D configurator works, step by step. What does the user do? What does the system do?',
  },
  {
    day: 5, week: 1, type: 'lesson',
    title: 'Simple past', short: 'Simple past',
    rule: 'Finished action + finished time (yesterday, last week, in 2024) = simple past. Learn these: send–sent, build–built, make–made, get–got, give–gave, tell–told, take–took, pay–paid.',
    sentences: [
      'I sent the quote yesterday.',
      'I built this plugin last year.',
      'The client paid the deposit on Monday.',
      'He told me about the deadline.',
      'We finished the project in March.',
    ],
    swap: ['Yesterday I ___.', 'Last week the client ___.'],
    topic: 'How did you move from mechanical engineering to web development? Tell the full story in the past.',
  },
  {
    day: 6, week: 1, type: 'lesson',
    title: 'Present perfect vs simple past', short: 'Present perfect',
    rule: 'No time, result matters now = have / has + past participle. With a finished time word = simple past. Never say "I have sent it yesterday".',
    sentences: [
      'I have finished the model. It is ready.',
      'I finished the model yesterday.',
      'I have already sent the invoice.',
      'The client has not replied yet.',
      'Have you tested it on mobile?',
    ],
    swap: ['Say pairs: "I have ___ed it." then "I ___ed it yesterday."'],
    topic: 'What have you achieved this year? Then pick two achievements and say when and how each one happened.',
  },
  {
    day: 7, week: 1, type: 'review',
    title: 'Week 1 review', short: 'Review',
    covers: [1, 2, 3, 4, 5, 6],
    topic: 'Introduce yourself and Studio Rasa to a new client.',
    check: 'Count how many times you missed "be", a plural -s, or a verb -s.',
  },

  // ---------- WEEK 2 ----------
  {
    day: 8, week: 2, type: 'lesson',
    title: 'do / does (questions and negatives)', short: 'do / does',
    rule: "Present questions: Do / Does + person + base verb. Negatives: don't / doesn't + base verb. After does and doesn't, no -s on the verb.",
    sentences: [
      'Do you have a 3D model already?',
      'Does the price include hosting?',
      "I don't charge for small changes.",
      "It doesn't work on old browsers.",
      'How many products do you sell?',
    ],
    swap: ['Do you ___?', 'Does it ___?', "It doesn't ___."],
    topic: 'Ask out loud every question you would ask a new client on a discovery call. Then answer them as the client.',
  },
  {
    day: 9, week: 2, type: 'lesson',
    title: 'did (questions and negatives)', short: 'did',
    rule: 'Past questions: Did + person + base verb. Negatives: didn\'t + base verb. Never "did you sent". Say "did you send".',
    sentences: [
      'Did you receive my message?',
      'Did the client approve the design?',
      "I didn't get the files.",
      "He didn't mention the deadline.",
      'When did you send the payment?',
    ],
    swap: ['Did you ___?', "I didn't ___."],
    topic: "A project went wrong. Ask and answer: What happened? Why did it happen? What did you do? What didn't you know?",
  },
  {
    day: 10, week: 2, type: 'lesson',
    title: 'Questions with be and question words', short: 'Questions with be',
    rule: 'With be, the verb comes before the person: "Where is the file?" Question word first, then is / are / was / were.',
    sentences: [
      'What is your budget?',
      'When is the deadline?',
      'Where are the product photos?',
      'Why was the order cancelled?',
      'Who is the main contact for this project?',
    ],
    swap: ['What is ___?', 'Where are ___?', 'When was ___?'],
    topic: 'Interview yourself about your M.Sc. at PGIS. Ask a question, then answer it. Do at least 15 questions.',
  },
  {
    day: 11, week: 2, type: 'lesson',
    title: 'a / an', short: 'a / an',
    rule: 'One countable thing, first time you say it = a or an. Never a bare noun: not "I am developer". Say "I am a developer". Use "an" before a vowel sound.',
    sentences: [
      'I am a full-stack developer.',
      'I need a 3D model and an image.',
      'This is a custom plugin.',
      'Can you send me an example?',
      'It takes about an hour.',
    ],
    swap: ['I need a ___.', 'This is an ___.'],
    topic: 'Describe your desk, your tools, and your software. Name every item with a or an.',
  },
  {
    day: 12, week: 2, type: 'lesson',
    title: 'the', short: 'the',
    rule: 'Use "the" when we both know which one: said before, only one, or clear from the situation. "I sent a quote. The quote has two options."',
    sentences: [
      'I sent a quote. The quote has two options.',
      'Please check the link in the email.',
      'The deadline is next Friday.',
      'I will fix the bug on the checkout page.',
      'The first version is ready.',
    ],
    swap: ['I made a ___. The ___ is ___.'],
    topic: 'Walk a client through a finished project. Describe each part: the menu, the 3D view, the price box, the order button.',
  },
  {
    day: 13, week: 2, type: 'lesson',
    title: 'will / going to', short: 'will / going to',
    rule: 'will + base verb = promise or decision now. am / is / are going to + base verb = plan already made. No "to" after will.',
    sentences: [
      'I will send the update tomorrow.',
      'I will check and let you know.',
      'I am going to rebuild my portfolio website.',
      'We are going to launch in January.',
      "It won't take more than two days.",
    ],
    swap: ['I will ___ by ___.', 'I am going to ___ next month.'],
    topic: 'Your plans for 2027 — business, studies, and skills. What are you going to do? What will change?',
  },
  {
    day: 14, week: 2, type: 'review',
    title: 'Week 2 review', short: 'Review',
    covers: [8, 9, 10, 11, 12, 13],
    topic: 'A full discovery call. Play both sides — you and the client.',
    check: 'Check your recording for questions without do / does / did.',
  },

  // ---------- WEEK 3 ----------
  {
    day: 15, week: 3, type: 'lesson',
    title: 'can / could / would', short: 'can / could / would',
    rule: 'Polite requests: Could you + base verb? Would you like + to + verb? After can, could, would: base verb only, no "to", no -s.',
    sentences: [
      'Could you send me the product files?',
      'Could you share your budget range?',
      'Would you like to see a demo?',
      'I can deliver it in two weeks.',
      'Would it be possible to extend the deadline?',
    ],
    swap: ['Could you ___?', 'Would you like to ___?'],
    topic: 'Price negotiation. The client asks for a discount. Answer politely, offer options, and keep your price.',
  },
  {
    day: 16, week: 3, type: 'lesson',
    title: 'should / have to / must', short: 'should / have to',
    rule: 'should = advice. have to = it is necessary. don\'t have to = not necessary. All + base verb. "He has to", not "he have to".',
    sentences: [
      'You should use lighter 3D models.',
      'I have to finish this by Friday.',
      'The client has to approve the design first.',
      "You don't have to pay everything now.",
      'We should test it on mobile.',
    ],
    swap: ['You should ___.', 'I have to ___.', "You don't have to ___."],
    topic: 'Give advice to a new freelancer starting on Fiverr or Upwork. What should they do? What do they have to learn?',
  },
  {
    day: 17, week: 3, type: 'lesson',
    title: 'verb + to + verb', short: 'want to / need to',
    rule: 'After want, need, plan, decide, hope, would like: use to + base verb. "I want to add", not "I want add".',
    sentences: [
      'I want to add a new feature.',
      'We need to discuss the scope.',
      'I decided to learn Spring Boot.',
      'I would like to confirm the timeline.',
      'The client plans to launch in spring.',
    ],
    swap: ['I want to ___.', 'We need to ___.', 'I decided to ___.'],
    topic: 'What do you want to learn next, and why? What do you need to do to get there?',
  },
  {
    day: 18, week: 3, type: 'lesson',
    title: 'First conditional', short: 'If + will',
    rule: 'If + present, will + base verb. No "will" in the if-part. "If you send the files, I will start."',
    sentences: [
      'If you send the files today, I will start tomorrow.',
      'If the scope changes, the price will change.',
      'If we find a bug, I will fix it for free.',
      'If you need more options, it will take longer.',
      'I will send the link when it is ready.',
    ],
    swap: ['If you ___, I will ___.'],
    topic: 'Explain your terms to a client: payment, revisions, delays, extra work. What happens if…?',
  },
  {
    day: 19, week: 3, type: 'lesson',
    title: 'for / since', short: 'for / since',
    rule: 'Started in the past and still true now = have / has + past participle (or have been + -ing). for + length of time. since + start point.',
    sentences: [
      'I have worked as a freelancer for five years.',
      'I have been building configurators since 2021.',
      'I have lived in Sri Lanka all my life.',
      'The client has been waiting since Monday.',
      'How long have you used Verge3D?',
    ],
    swap: ['I have ___ for ___.', 'I have been ___ing since ___.  (Use your real numbers.)'],
    topic: 'Your experience. How long have you done each skill, used each tool, and worked with each kind of client?',
  },
  {
    day: 20, week: 3, type: 'lesson',
    title: 'in / on / at / by / until', short: 'Time prepositions',
    rule: 'at + clock time. on + day or date. in + month, year, or "in two days". by = not later than. until = continues up to.',
    sentences: [
      "Let's meet at 3 pm on Monday.",
      'I started this business in 2021.',
      'I will deliver it by Friday.',
      'I am busy until 5 pm.',
      'You will get the first draft in three days.',
    ],
    swap: ['I will send it by ___.', 'The call is at ___ on ___.'],
    topic: 'Describe your full week and a project timeline, with days, dates, and times.',
  },
  {
    day: 21, week: 3, type: 'review',
    title: 'Week 3 review', short: 'Review',
    covers: [15, 16, 17, 18, 19, 20],
    topic: 'Present a quote to a client — scope, price, timeline, and terms.',
    check: 'Check your recording for "to" after can / will / should.',
  },

  // ---------- WEEK 4 ----------
  {
    day: 22, week: 4, type: 'lesson',
    title: 'Countable and uncountable', short: 'much / many',
    rule: 'These words never take -s and never take a / an: information, feedback, advice, work, software, equipment, research, knowledge. Use much / a lot of / some / a piece of. Use many with plurals.',
    sentences: [
      'Thank you for the feedback.',
      'I need more information about the product.',
      'How much work is left?',
      'How many products do you have?',
      'Can I give you some advice?',
    ],
    swap: ['How much ___?', 'How many ___s?', 'I need some ___.'],
    topic: 'What information do you need from a client before you start? How much time and work does each stage take?',
  },
  {
    day: 23, week: 4, type: 'lesson',
    title: 'Comparing', short: 'Comparing',
    rule: 'Short word + -er than (faster than). Long word: more ___ than (more flexible than). Best: the ___est / the most ___. good–better–best. Never "more faster".',
    sentences: [
      'This option is cheaper than the first one.',
      'React is more flexible than plain JavaScript.',
      'The new version loads faster.',
      'This is the best solution for your budget.',
      'It is the most popular product in the store.',
    ],
    swap: ['___ is ___er than ___.', '___ is more ___ than ___.'],
    topic: 'Compare Fiverr and Upwork. Then compare two tools or frameworks you use.',
  },
  {
    day: 24, week: 4, type: 'lesson',
    title: 'there is / there are', short: 'there is / are',
    rule: 'there is + one thing. there are + plural. Never "have a problem in the code". Say "there is a problem in the code".',
    sentences: [
      'There is a problem with the checkout.',
      'There are three options for the table top.',
      'There is no extra cost.',
      'There are a few things to fix.',
      'Is there a deadline for this?',
    ],
    swap: ['There is a ___ in ___.', 'There are ___ ___s.'],
    topic: 'Describe your home town and your ideal house for the Sri Lankan climate. What is there? What rooms are there?',
  },
  {
    day: 25, week: 4, type: 'lesson',
    title: 'verb + -ing', short: 'verb + -ing',
    rule: 'After enjoy, finish, keep, avoid, suggest, and after prepositions (before, after, without, for, in): use -ing. "I finished testing", not "I finished to test".',
    sentences: [
      'I enjoy solving hard problems.',
      'I finished testing the plugin.',
      'I suggest starting with a small version.',
      'Thank you for waiting.',
      'I am interested in working with you.',
    ],
    swap: ['I enjoy ___ing.', 'I finished ___ing.', 'Thank you for ___ing.'],
    topic: 'What do you enjoy in your work, and what do you avoid? What do you keep learning?',
  },
  {
    day: 26, week: 4, type: 'lesson',
    title: 'Second conditional', short: 'If + would',
    rule: 'Not real, only imagined: If + past, would + base verb. "If I had more time, I would add it."',
    sentences: [
      'If I had more time, I would add animations.',
      'If I were you, I would choose the second option.',
      'If the budget was bigger, we could build more.',
      'What would you do if the client said no?',
      'I would not start without a deposit.',
    ],
    swap: ['If I had ___, I would ___.'],
    topic: 'If you had a team of five people, what would Studio Rasa do? What would you build?',
  },
  {
    day: 27, week: 4, type: 'lesson',
    title: 'Passive', short: 'Passive',
    rule: 'When the action matters more than the person: be + past participle. "The files were sent yesterday." Keep the be verb.',
    sentences: [
      'The files were sent yesterday.',
      'The model is loaded from the server.',
      'The price is calculated automatically.',
      'The bug has been fixed.',
      'The order will be delivered on Friday.',
    ],
    swap: ['The ___ is ___ed by ___.', 'The ___ was ___ed yesterday.'],
    topic: 'Explain what happens after a customer clicks "Add to cart" in one of your configurators. What is saved, sent, and shown?',
  },
  {
    day: 28, week: 4, type: 'review',
    title: 'Week 4 review', short: 'Review',
    covers: [22, 23, 24, 25, 26, 27],
    topic: 'Give a client three options for a project and recommend one.',
    check: 'Check your recording for "informations", "feedbacks", and "more faster".',
  },

  // ---------- WEEK 5 ----------
  {
    day: 29, week: 5, type: 'lesson',
    title: 'because / so / but / although', short: 'Linking words',
    rule: 'Join two ideas with one linking word. Do not use two together: not "Although…, but…". Choose one.',
    sentences: [
      'I use React because it is fast.',
      'The model was heavy, so I reduced the size.',
      'It costs more, but it saves time.',
      'Although the deadline was short, we delivered on time.',
      'I can do it. However, it will take one more week.',
    ],
    swap: ['I ___ because ___.', '___, so I ___.', 'Although ___, I ___.'],
    topic: 'Explain three decisions you made in your career and the reason for each one.',
  },
  {
    day: 30, week: 5, type: 'lesson',
    title: 'who / which / that', short: 'who / which / that',
    rule: 'Add information about a noun: who for people, which or that for things. No extra pronoun: not "the client who he paid".',
    sentences: [
      'I have a client who sells gym equipment.',
      'This is the plugin that I built last year.',
      'I use a tool which exports 3D models to the web.',
      'The feature that you asked for is ready.',
      'I work with people who value quality.',
    ],
    swap: ['I have a client who ___.', 'This is the ___ that ___.'],
    topic: 'Describe five past projects in one long sentence each. Use who, which, or that every time.',
  },
  {
    day: 31, week: 5, type: 'lesson',
    title: 'said / told', short: 'said / told',
    rule: 'say something. tell someone something. Never "he said me". Move the verb one step back: "I am busy" → He said he was busy.',
    sentences: [
      'He said that he was happy with the design.',
      'She told me that the budget was fixed.',
      'The client asked me to change the colour.',
      'I told him that I would send it on Friday.',
      'They said they needed more time.',
    ],
    swap: ['He said that ___.', 'She told me that ___.', 'He asked me to ___.'],
    topic: 'Report your last client call or your last class. Who said what? What did they ask you to do?',
  },
  {
    day: 32, week: 5, type: 'lesson',
    title: 'Past perfect', short: 'Past perfect',
    rule: 'Two past actions: the earlier one takes had + past participle. "When I joined the call, they had already decided."',
    sentences: [
      'I had already sent the invoice before he asked.',
      'When I joined the call, they had already decided.',
      'I had never used Verge3D before that project.',
      'The client had approved the design before we started.',
      'By the time I replied, he had found the answer.',
    ],
    swap: ['I had already ___ before ___.', 'I had never ___ before ___.'],
    topic: 'Before you became a developer — what had you studied, what had you tried, and what had you never done?',
  },
  {
    day: 33, week: 5, type: 'lesson',
    title: 'Verb + preposition', short: 'Verb + preposition',
    rule: 'Learn these as fixed pairs: work on, wait for, depend on, reply to, listen to, agree with, pay for. No preposition after discuss, contact, or answer: "discuss the price", not "discuss about the price".',
    sentences: [
      'I am working on your project.',
      'I am waiting for your feedback.',
      'It depends on the number of products.',
      "Let's discuss the price.",
      'I will reply to your email today.',
    ],
    swap: ['I am working on ___.', 'I am waiting for ___.', 'It depends on ___.'],
    topic: 'Give a full project status update: what you are working on, what you are waiting for, and what it depends on.',
  },
  {
    day: 34, week: 5, type: 'lesson',
    title: 'Polite indirect questions', short: 'Indirect questions',
    rule: 'After "Could you tell me…" or "Do you know…", use normal sentence order, not question order. "Could you tell me when the deadline is?" — not "when is the deadline".',
    sentences: [
      'Could you tell me when the deadline is?',
      'Do you know how many products you have?',
      'Can you tell me what your budget is?',
      'I would like to know if you have the 3D files.',
      'Could you explain what you need?',
    ],
    swap: ['Could you tell me what ___ is?', 'Do you know when ___?'],
    topic: 'A difficult conversation: the project is late, or the client is unhappy. Ask polite questions, explain, and agree on a solution.',
  },
  {
    day: 35, week: 5, type: 'review',
    title: 'Final review', short: 'Final review',
    covers: [29, 30, 31, 32, 33, 34],
    topic: 'Introduce yourself, explain your services, describe one project from start to finish, and state your plans for 2027.',
    check: 'Listen to your Day 0 recording, then today\'s. In the first 3 minutes of each, count the missing "be", plural -s, and present perfect mistakes.',
  },
];

export const TOTAL_DAYS = lessons.length;

export function getLesson(day: number): Lesson | undefined {
  return lessons.find((l) => l.day === day);
}
