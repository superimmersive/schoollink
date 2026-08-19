export const SCHOOL = {
  name: 'Greenfield Primary',
  motto: 'Grow curious. Grow kind.',
}

export const LEKKELEER_LEES = 'https://superimmersive.github.io/lekkeleer-lees/'

export const PARENT = {
  id: 'p1',
  name: 'Thandi Mokoena',
  email: 'thandi@example.com',
}

export const TEACHER = {
  id: 'tch1',
  name: 'Ms Petersen',
  shortName: 'Ms Petersen',
  grade: 'Grade 7',
  className: '7C',
  subject: 'Maths',
}

/** Grade 7C roster for teacher view (Amara links to parent kid k3). */
export const CLASS_STUDENTS = [
  {
    id: 's-amara',
    kidId: 'k3',
    threadId: 't3',
    name: 'Amara',
    initials: 'A',
    color: '#1d4e89',
    avg: 72,
    flag: 'Algebra support',
    pendingWork: 1,
    subjects: [
      { name: 'Maths', score: 64 },
      { name: 'English', score: 79 },
      { name: 'NS Tech', score: 71 },
      { name: 'EMS', score: 75 },
    ],
    homework: [
      {
        id: 'h6',
        subject: 'Maths',
        title: 'Algebra warm-up set',
        due: 'Tomorrow',
        status: 'due',
        minutes: 25,
        brief: 'Solve for x in questions 1–6. Show each step.',
        steps: [
          'Move constants to the other side.',
          'Divide both sides by the number in front of x.',
          'Check by putting your x back into the original equation.',
        ],
        example: {
          prompt: '2x + 3 = 11',
          work: ['2x = 11 − 3', '2x = 8', 'x = 4'],
        },
      },
    ],
  },
  {
    id: 's-jordan',
    name: 'Jordan',
    initials: 'J',
    color: '#5c6b73',
    avg: 81,
    pendingWork: 0,
  },
  {
    id: 's-sam',
    name: 'Sam',
    initials: 'S',
    color: '#5c6b73',
    avg: 58,
    flag: 'Needs support',
    pendingWork: 2,
  },
  {
    id: 's-zoe',
    name: 'Zoe',
    initials: 'Z',
    color: '#5c6b73',
    avg: 88,
    pendingWork: 0,
  },
  {
    id: 's-liam',
    name: 'Liam',
    initials: 'L',
    color: '#5c6b73',
    avg: 76,
    pendingWork: 1,
  },
]

export const KIDS = [
  {
    id: 'k1',
    name: 'Lethabo',
    grade: 'Grade 5',
    className: '5B',
    teacher: 'Mrs Naidoo',
    color: '#2f6f5e',
    initials: 'L',
    subjects: [
      { name: 'Maths', score: 78, trend: 'up' },
      { name: 'English', score: 85, trend: 'steady' },
      { name: 'Science', score: 72, trend: 'up' },
      {
        name: 'Afrikaans',
        score: 68,
        trend: 'down',
        improve: 'Read one Afrikaans paragraph aloud at supper, three nights this week.',
      },
    ],
    recommendations: [
      'Short daily times-tables drill (10 min) before homework.',
      'Read one Afrikaans paragraph aloud at supper three times this week.',
    ],
    homework: [
      {
        id: 'h1',
        subject: 'Maths',
        title: 'Fractions worksheet B',
        due: 'Today',
        status: 'due',
        minutes: 20,
        brief: 'Questions 1–10. Add and subtract fractions with different denominators, then simplify.',
        steps: [
          'Make the denominators the same.',
          'Add or subtract the numerators.',
          'Simplify the answer if you can.',
        ],
        example: {
          prompt: '1/2 + 1/4',
          work: ['1/2 = 2/4', '2/4 + 1/4 = 3/4'],
        },
      },
      {
        id: 'h2',
        subject: 'English',
        title: 'Book report draft',
        due: 'Thu',
        status: 'open',
        minutes: 25,
        brief: 'Three short paragraphs on this week’s reader: beginning, middle, and what you thought.',
        steps: [
          'Name the title and author.',
          'Say what happens, in order.',
          'End with one thing you liked or disliked.',
        ],
        example: {
          prompt: 'Opening line',
          work: ['“Gogo’s Garden by Sindiwe Magona is about a girl who plants mealies with her grandmother.”'],
        },
      },
      {
        id: 'h3',
        subject: 'Science',
        title: 'Plant cell diagram',
        due: 'Done',
        status: 'done',
        minutes: 15,
        brief: 'Label nucleus, cell wall, chloroplast, and vacuole on the worksheet diagram.',
        steps: [
          'Draw the outer cell wall first.',
          'Add the large vacuole in the middle.',
          'Label chloroplasts as the small green ovals.',
        ],
        example: {
          prompt: 'Chloroplast',
          work: ['The green parts that make food from sunlight.'],
        },
      },
      {
        id: 'h9',
        subject: 'Afrikaans',
        title: 'Supper paragraph',
        due: 'Tonight',
        status: 'open',
        minutes: 10,
        brief: 'Read one Afrikaans paragraph aloud at supper, three nights this week. Ask what one new word means.',
        steps: [
          'Pick a short paragraph from the reader.',
          'Read it aloud once without stopping.',
          'Pick one hard word and say it in a new sentence.',
        ],
        example: {
          prompt: 'At the table',
          work: ['Read. Pause. “What does tuin mean?” Garden.'],
        },
        activityUrl: LEKKELEER_LEES,
        activityLabel: 'Open LekkeLeer Lees Saam',
      },
    ],
  },
  {
    id: 'k2',
    name: 'Neo',
    grade: 'Grade 2',
    className: '2A',
    teacher: 'Mr Dlamini',
    color: '#b45309',
    initials: 'N',
    subjects: [
      { name: 'Literacy', score: 90, trend: 'up' },
      {
        name: 'Numeracy',
        score: 82,
        trend: 'steady',
        improve: 'Finish the number bonds to 20 grid — twelve plus eight is the pattern.',
      },
      { name: 'Life Skills', score: 88, trend: 'up' },
    ],
    recommendations: [
      'Keep the bedtime story streak — great for literacy.',
      'Practice counting coins with small change at the shop.',
    ],
    homework: [
      {
        id: 'h4',
        subject: 'Literacy',
        title: 'Sight words list 4',
        due: 'Today',
        status: 'due',
        minutes: 10,
        brief: 'Practice the eight words until Neo can read them without sounding out.',
        steps: [
          'Show the card for two seconds.',
          'Say the word, then use it in a sentence.',
          'Write the word once.',
        ],
        example: {
          prompt: 'said',
          work: ['She said hello.', 'Not “sed” — the word is said.'],
        },
        activityUrl: LEKKELEER_LEES,
        activityLabel: 'Open LekkeLeer Lees Saam',
      },
      {
        id: 'h5',
        subject: 'Numeracy',
        title: 'Number bonds to 20',
        due: 'Wed',
        status: 'open',
        minutes: 12,
        brief: 'Find pairs of numbers that add up to 20. Complete the worksheet grid.',
        steps: [
          'Pick a number from the left column.',
          'Ask: what do I add to reach 20?',
          'Write the pair.',
        ],
        example: {
          prompt: '12 + ? = 20',
          work: ['20 − 12 = 8', 'So 12 + 8 = 20'],
        },
      },
    ],
  },
  {
    id: 'k3',
    name: 'Amara',
    grade: 'Grade 7',
    className: '7C',
    teacher: 'Ms Petersen',
    color: '#1d4e89',
    initials: 'A',
    subjects: [
      {
        name: 'Maths',
        score: 64,
        trend: 'down',
        improve: 'Revisit algebra basics with the warm-up set before Thursday’s parent evening.',
      },
      { name: 'English', score: 79, trend: 'steady' },
      { name: 'NS Tech', score: 71, trend: 'up' },
      { name: 'EMS', score: 75, trend: 'steady' },
    ],
    recommendations: [
      'Maths: revisit algebra basics with the practice pack Ms Petersen sent.',
      'Protect Thursday evenings for test prep — two short sessions beat one long cram.',
    ],
    homework: [
      {
        id: 'h6',
        subject: 'Maths',
        title: 'Algebra warm-up set',
        due: 'Tomorrow',
        status: 'due',
        minutes: 25,
        brief: 'Solve for x in questions 1–6. Show each step. This is the gap Ms Petersen flagged.',
        steps: [
          'Move constants to the other side.',
          'Divide both sides by the number in front of x.',
          'Check by putting your x back into the original equation.',
        ],
        example: {
          prompt: '2x + 3 = 11',
          work: ['2x = 11 − 3', '2x = 8', 'x = 4'],
        },
      },
      {
        id: 'h7',
        subject: 'EMS',
        title: 'Budget case study Q1–4',
        due: 'Fri',
        status: 'open',
        minutes: 30,
        brief: 'A family has R4 000 for the month. Answer income, expenses, saving, and one trade-off.',
        steps: [
          'List income (Q1).',
          'List expenses (Q2).',
          'Income minus expenses = saving (Q3).',
          'Name one thing they could cut (Q4).',
        ],
        example: {
          prompt: 'Income R4 000, expenses R3 450',
          work: ['Saving = 4000 − 3450 = R550'],
        },
      },
      {
        id: 'h8',
        subject: 'English',
        title: 'Poem annotation',
        due: 'Done',
        status: 'done',
        minutes: 20,
        brief: 'Mark simile, metaphor, and mood on the poem handout.',
        steps: [
          'Underline comparisons using like or as (simile).',
          'Circle a metaphor.',
          'Write one word for the mood in the margin.',
        ],
        example: {
          prompt: '“The moon was a lantern”',
          work: ['Metaphor — the moon is called a lantern, not like one.'],
        },
      },
    ],
  },
]

export const ANNOUNCEMENTS = [
  {
    id: 'a1',
    title: 'Early closing Friday',
    body: 'School closes at 12:00 this Friday for staff development. Aftercare available until 14:00 — please confirm on the form.',
    when: '2h ago',
    tag: 'Ops',
  },
  {
    id: 'a2',
    title: 'Interhouse athletics',
    body: 'Trials next Tuesday. Learners should wear house colours and bring a water bottle. Spectators welcome from 09:00.',
    when: 'Yesterday',
    tag: 'Sport',
  },
  {
    id: 'a3',
    title: 'Term 3 stationery list',
    body: 'Updated Grade 5–7 lists are on the portal. Please label all items. Hardship support: email office@greenfield.example.',
    when: 'Mon',
    tag: 'Admin',
  },
  {
    id: 'a4',
    title: 'Spring concert tickets',
    body: 'Book seats in SchoolLink — R80 each, school hall, Friday 18:00. Doors 17:30. Choir and Grade 5 band.',
    when: 'Today',
    tag: 'Tickets',
  },
]

export const EVENTS = [
  {
    id: 'e1',
    title: 'Assembly — Respect week',
    when: 'Wed 08:00',
    kind: 'school',
    kidId: null,
  },
  {
    id: 'e2',
    title: 'Soccer practice',
    when: 'Wed 15:30',
    kind: 'extra',
    kidId: 'k1',
  },
  {
    id: 'e3',
    title: 'Choir rehearsal',
    when: 'Thu 14:45',
    kind: 'extra',
    kidId: 'k2',
  },
  {
    id: 'e4',
    title: 'Parent evening — Grade 7',
    when: 'Thu 18:00',
    kind: 'school',
    kidId: 'k3',
  },
  {
    id: 'e5',
    title: 'Netball match vs Riverside',
    when: 'Sat 09:00',
    kind: 'extra',
    kidId: 'k1',
  },
  {
    id: 'e6',
    title: 'Spring concert',
    when: 'Fri 18:00',
    kind: 'school',
    kidId: null,
    venue: 'School hall',
    doors: '17:30',
    tickets: { price: 'R80', remaining: 42, max: 4 },
  },
]

export const THREADS = [
  {
    id: 't1',
    teacher: 'Mrs Naidoo',
    kidId: 'k1',
    subject: 'Lethabo — Maths support',
    preview: 'Happy to share a short practice pack…',
    unread: 1,
    messages: [
      {
        from: 'teacher',
        text: 'Hi Thandi — Lethabo is improving on fractions. A short pack will help this week.',
        at: 'Mon 16:12',
      },
      {
        from: 'parent',
        text: 'Thank you! We’ll do 10 minutes after supper.',
        at: 'Mon 17:01',
      },
      {
        from: 'teacher',
        text: 'Happy to share a short practice pack — I’ll send it tomorrow.',
        at: 'Today 09:20',
      },
    ],
  },
  {
    id: 't2',
    teacher: 'Mr Dlamini',
    kidId: 'k2',
    subject: 'Neo — reading group',
    preview: 'Neo volunteered to read aloud today…',
    unread: 0,
    messages: [
      {
        from: 'teacher',
        text: 'Neo volunteered to read aloud today — growing in confidence.',
        at: 'Sun 11:40',
      },
      {
        from: 'parent',
        text: 'That means a lot — thank you for encouraging him.',
        at: 'Sun 12:05',
      },
    ],
  },
  {
    id: 't3',
    teacher: 'Ms Petersen',
    kidId: 'k3',
    subject: 'Amara — algebra check-in',
    preview: 'Happy to walk through the warm-up set on Thursday…',
    unread: 1,
    messages: [
      {
        from: 'parent',
        text: 'Amara is stuck on the algebra warm-up. Could we get a short recap before Thursday?',
        at: 'Tue 19:04',
      },
      {
        from: 'teacher',
        text: 'Happy to walk through the warm-up set on Thursday — I’ll send two example problems tonight.',
        at: 'Today 08:15',
      },
    ],
  },
]

export function kidById(id) {
  return KIDS.find((k) => k.id === id) || KIDS[0]
}

export function isDueToday(hw) {
  return hw.due === 'Today' && hw.status !== 'done'
}

/** Prefer this child’s extras, then a school event tagged to them, then whole-school. */
export function nextEventForKid(kidId) {
  const extras = EVENTS.filter((e) => e.kind === 'extra' && e.kidId === kidId)
  if (extras[0]) return extras[0]
  const tagged = EVENTS.filter((e) => e.kind === 'school' && e.kidId === kidId)
  if (tagged[0]) return tagged[0]
  return EVENTS.find((e) => e.kind === 'school' && !e.kidId) || EVENTS[0]
}

export function eventsForKid(kidId) {
  return EVENTS.filter(
    (e) => e.kidId === kidId || (e.kind === 'school' && !e.kidId),
  )
}

export function threadForKid(kidId) {
  return THREADS.find((t) => t.kidId === kidId) || null
}

export function teacherThreads(teacherName) {
  return THREADS.filter((t) => t.teacher === teacherName).map((t) => ({
    ...t,
    parentName: PARENT.name.split(' ')[0],
  }))
}

export function threadsUnreadCount(teacherName) {
  return teacherThreads(teacherName).reduce((n, t) => n + (t.unread || 0), 0)
}

export function homeworkById(kidId, hwId) {
  return kidById(kidId).homework.find((h) => h.id === hwId) || null
}

export function weakestSubject(kid) {
  return [...kid.subjects].sort((a, b) => a.score - b.score)[0]
}

export function ticketedEvent() {
  return EVENTS.find((e) => e.tickets) || null
}

export function classAssignments() {
  return kidById('k3').homework.filter((h) => h.subject === TEACHER.subject)
}
