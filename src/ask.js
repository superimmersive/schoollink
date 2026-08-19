import {
  ANNOUNCEMENTS,
  EVENTS,
  KIDS,
  PARENT,
  SCHOOL,
  THREADS,
  CLASS_STUDENTS,
  TEACHER,
  isDueToday,
  kidById,
  nextEventForKid,
  threadForKid,
  teacherThreads,
  threadsUnreadCount,
} from './data.js'

export const ASK_STARTERS = [
  'What’s due today?',
  'Any notices?',
  'What’s on the calendar?',
  'How are scores?',
]

function nameHit(q) {
  return KIDS.find((k) => q.includes(k.name.toLowerCase())) || null
}

function homeworkLines(kid) {
  const due = kid.homework.filter(isDueToday)
  const open = kid.homework.filter((h) => h.status !== 'done')
  if (due.length) {
    return `${kid.name} has ${due.length} due today: ${due.map((h) => `${h.title} (${h.subject})`).join('; ')}.`
  }
  if (open.length) {
    return `${kid.name} has nothing due today. Still open: ${open.map((h) => `${h.title} (${h.due})`).join('; ')}.`
  }
  return `${kid.name} has no open homework.`
}

export function snapshotForKid(kidId) {
  const kid = kidById(kidId)
  const next = nextEventForKid(kid.id)
  const thread = threadForKid(kid.id)
  return {
    school: SCHOOL.name,
    parent: PARENT.name,
    kid: {
      id: kid.id,
      name: kid.name,
      grade: kid.grade,
      className: kid.className,
      teacher: kid.teacher,
      average: Math.round(
        kid.subjects.reduce((sum, s) => sum + s.score, 0) / kid.subjects.length,
      ),
      subjects: kid.subjects,
      recommendations: kid.recommendations,
      homework: kid.homework,
    },
    nextEvent: next,
    latestNotice: ANNOUNCEMENTS[0],
    thread: thread
      ? { id: thread.id, teacher: thread.teacher, subject: thread.subject, unread: thread.unread }
      : null,
  }
}

export function answerAsk(question, activeKidId) {
  const q = (question || '').trim()
  if (!q) {
    return `Hi ${PARENT.name.split(' ')[0]} — ask about homework, notices, calendar, scores, or a teacher message.`
  }

  const lower = q.toLowerCase()
  const kid = nameHit(lower) || kidById(activeKidId)

  if (/\b(who are you|what are you|mcp)\b/.test(lower)) {
    return `I’m the SchoolLink assistant — same knowledge Cursor uses via the SchoolLink MCP. I only see Greenfield mock data: homework, scores, notices, calendar, and teacher threads.`
  }

  if (/\b(homework|due|worksheet|assignment|how to|example|fractions|algebra|sight words)\b/.test(lower)) {
    const due = kid.homework.find(isDueToday) || kid.homework.find((h) => h.status !== 'done')
    if (/\b(how|example|explain|help)\b/.test(lower) && due?.example) {
      return `${due.title}: ${due.brief} Example — ${due.example.prompt}. ${due.example.work.join(' → ')}`
    }
    if (nameHit(lower)) return homeworkLines(kid)
    return KIDS.map(homeworkLines).join(' ')
  }

  if (/\b(notice|announcement|closing|early)\b/.test(lower)) {
    return ANNOUNCEMENTS.map((a) => `${a.title} (${a.when}): ${a.body}`).join('\n\n')
  }

  if (/\b(ticket|concert|book seat)\b/.test(lower)) {
    const concert = EVENTS.find((e) => e.tickets)
    if (!concert) return 'No ticketed events right now.'
    return `${concert.title} · ${concert.when} · ${concert.venue}${concert.doors ? ` · doors ${concert.doors}` : ''}. ${concert.tickets.price} each, ${concert.tickets.remaining} seats left. Book from Calendar.`
  }

  if (/\b(calendar|event|practice|choir|netball|soccer|assembly|parent evening)\b/.test(lower)) {
    const next = nextEventForKid(kid.id)
    const extras = EVENTS.filter((e) => e.kidId === kid.id)
    const extraLine = extras.length
      ? extras.map((e) => `${e.title} · ${e.when}`).join('; ')
      : 'no extras listed'
    return `Next for ${kid.name}: ${next.title} (${next.when}). Activities: ${extraLine}.`
  }

  if (/\b(score|mark|performance|subject|maths|algebra|recommend|improve|grade)\b/.test(lower)) {
    const avg = Math.round(
      kid.subjects.reduce((sum, s) => sum + s.score, 0) / kid.subjects.length,
    )
    const weak = [...kid.subjects].sort((a, b) => a.score - b.score)[0]
    const subjects = kid.subjects.map((s) => `${s.name} ${s.score}% ${s.trend}`).join(', ')
    return `${kid.name} averages ${avg}%. Must improve: ${weak.name} (${weak.score}%). ${weak.improve || kid.recommendations[0]} Scores: ${subjects}.`
  }

  if (/\b(message|teacher|chat|naidoo|dlamini|petersen)\b/.test(lower)) {
    const thread = threadForKid(kid.id)
    if (!thread) return `No teacher thread for ${kid.name} yet.`
    const last = thread.messages[thread.messages.length - 1]
    return `${thread.teacher} · ${thread.subject}. Latest: “${last.text}” (${last.at}).`
  }

  if (/\b(today|glance|summary|what.?s happening)\b/.test(lower)) {
    const due = kid.homework.filter(isDueToday)
    const next = nextEventForKid(kid.id)
    const notice = ANNOUNCEMENTS[0]
    return `${SCHOOL.name} — ${kid.name}: ${due.length} homework due today. Next event: ${next.title} (${next.when}). Latest notice: ${notice.title}.`
  }

  return `I can help with ${kid.name}’s homework, scores, calendar, notices, or ${kid.teacher}. Try “What’s due today?”`
}

export function answerTeacherAsk(question) {
  const q = (question || '').trim()
  if (!q) {
    return `Hi ${TEACHER.shortName} — ask about marking, your class, inbox, or the calendar.`
  }

  const lower = q.toLowerCase()
  const unread = threadsUnreadCount(TEACHER.name)
  const pending = CLASS_STUDENTS.reduce((n, s) => n + (s.pendingWork || 0), 0)
  const flagged = CLASS_STUDENTS.filter((s) => s.flag)
  const threads = teacherThreads(TEACHER.name)
  const student = CLASS_STUDENTS.find((s) => lower.includes(s.name.toLowerCase()))

  if (/\b(who are you|what are you|mcp)\b/.test(lower)) {
    return `I’m the SchoolLink assistant for teachers — same mock data as the parent app and MCP, scoped to Class ${TEACHER.className}.`
  }

  if (/\b(mark|review|submit|pending|homework)\b/.test(lower)) {
    if (student) {
      const work = student.homework?.length || student.pendingWork || 0
      return `${student.name}: ${work ? `${student.pendingWork || work} item(s) to review` : 'nothing pending'}.${student.flag ? ` Note: ${student.flag}.` : ''}`
    }
    return `${pending} submission(s) waiting across Class ${TEACHER.className}. ${flagged.length ? `Flagged: ${flagged.map((s) => s.name).join(', ')}.` : ''}`
  }

  if (/\b(inbox|message|unread|parent)\b/.test(lower)) {
    if (!threads.length) return 'No parent threads yet.'
    const lines = threads.map(
      (t) => `${t.parentName} · ${t.subject}${t.unread ? ` (${t.unread} unread)` : ''}`,
    )
    return unread
      ? `${unread} unread. Threads: ${lines.join('; ')}.`
      : `Inbox clear. Threads: ${lines.join('; ')}.`
  }

  if (/\b(class|learner|student|roster)\b/.test(lower)) {
    if (student) {
      return `${student.name} · avg ${student.avg}%. ${student.flag || 'On track'}.${student.threadId ? ' Has an open parent thread.' : ''}`
    }
    return `Class ${TEACHER.className}: ${CLASS_STUDENTS.length} learners. ${flagged.length} flagged for support.`
  }

  if (/\b(calendar|event|evening|assembly)\b/.test(lower)) {
    const next = EVENTS.find((e) => e.id === 'e4') || EVENTS[0]
    return `Next for ${TEACHER.grade}: ${next.title} (${next.when}). Whole-school: ${EVENTS.filter((e) => !e.kidId).map((e) => e.title).join('; ')}.`
  }

  if (/\b(notice|announcement|closing)\b/.test(lower)) {
    return ANNOUNCEMENTS.map((a) => `${a.title} (${a.when})`).join('; ')
  }

  if (/\b(today|summary|glance)\b/.test(lower)) {
    return `Class ${TEACHER.className}: ${unread} unread message(s), ${pending} to mark. Next: Parent evening — Grade 7 (Thu 18:00).`
  }

  return `Try “What needs marking?”, “Any unread messages?”, or name a learner like Amara.`
}
