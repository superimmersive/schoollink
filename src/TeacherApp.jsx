import { useEffect, useMemo, useRef, useState } from 'react'
import { answerTeacherAsk } from './ask'
import {
  ANNOUNCEMENTS,
  CLASS_STUDENTS,
  EVENTS,
  SCHOOL,
  TEACHER,
  classAssignments,
  isDueToday,
  teacherThreads,
  threadsUnreadCount,
} from './data'
import { AppRow, PhoneFrame, useDragScroll } from './shared'

const ICONS = {
  home: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  ),
  class: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M8 9h8M8 13h5" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M8 3.5V7M16 3.5V7M3.5 10h17" />
    </svg>
  ),
  messages: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 6.5h14a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 19 16.5H9l-4 3v-3H5A1.5 1.5 0 0 1 3.5 15V8A1.5 1.5 0 0 1 5 6.5Z" />
    </svg>
  ),
}

const NAV = [
  { id: 'home', label: 'Home', icon: ICONS.home },
  { id: 'class', label: 'Class', icon: ICONS.class },
  { id: 'calendar', label: 'Calendar', icon: ICONS.calendar },
  { id: 'messages', label: 'Msgs', icon: ICONS.messages },
]

function TeacherLogin({ onEnter }) {
  return (
    <div className="login">
      <div className="login__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M4 10.5 12 5l8 5.5v7L12 23l-8-5.5v-7Z" />
          <path d="M12 5v18M4 10.5l8 5.5 8-5.5" />
        </svg>
      </div>
      <p className="login__school">{SCHOOL.name}</p>
      <h1>SchoolLink</h1>
      <p>Class lists, messages, and your day.</p>
      <button
        type="button"
        className="btn btn--block btn--solid"
        data-testid="teacher-login-continue"
        onClick={onEnter}
      >
        Continue as {TEACHER.shortName}
      </button>
    </div>
  )
}

function TeacherHome({ onOpen, onShowNotices, showNotices }) {
  if (showNotices) {
    return (
      <div className="screen">
        <button type="button" className="btn btn--small btn--ghost" onClick={() => onShowNotices(false)}>
          ← Home
        </button>
        <div className="screen__head">
          <h2 className="screen__title">Notices</h2>
        </div>
        <div className="row-list">
          {ANNOUNCEMENTS.map((a) => (
            <AppRow key={a.id} label={a.tag} title={a.title} meta={a.when} body={a.body} />
          ))}
        </div>
      </div>
    )
  }

  const unread = threadsUnreadCount(TEACHER.name)
  const flagged = CLASS_STUDENTS.filter((s) => s.flag).length
  const nextEvent = EVENTS.find((e) => e.id === 'e4') || EVENTS[0]
  const pendingMark = CLASS_STUDENTS.reduce((n, s) => n + (s.pendingWork || 0), 0)
  const threadCount = teacherThreads(TEACHER.name).length

  return (
    <div className="screen">
      <header className="hero">
        <h2 className="screen__title">Hi {TEACHER.shortName}</h2>
        <p className="screen__meta">{TEACHER.grade} · Class {TEACHER.className}</p>
      </header>

      <div className="row-list">
        <AppRow
          label="Inbox"
          title={unread ? `${unread} unread` : 'All caught up'}
          meta={`${threadCount} thread${threadCount === 1 ? '' : 's'}`}
          urgent={unread > 0}
          onClick={() => onOpen('messages')}
          testId="teacher-home-inbox"
        />
        <AppRow
          label="Mark"
          title={pendingMark ? `${pendingMark} to review` : 'Nothing to mark'}
          meta={`Class ${TEACHER.className} · ${TEACHER.subject}`}
          urgent={pendingMark > 0}
          onClick={() => onOpen('class')}
          testId="teacher-home-mark"
        />
        <AppRow
          label="Next"
          title={nextEvent.title}
          meta={nextEvent.when}
          onClick={() => onOpen('calendar')}
          testId="teacher-home-next"
        />
      </div>

      {flagged ? (
        <p className="screen__meta screen__meta--spaced">
          {flagged} learner{flagged > 1 ? 's' : ''} flagged for support
        </p>
      ) : null}
    </div>
  )
}

function TeacherClassScreen({ onOpenMessages }) {
  const [studentId, setStudentId] = useState(null)
  const [assignmentId, setAssignmentId] = useState(null)
  const student = CLASS_STUDENTS.find((s) => s.id === studentId)
  const assignments = classAssignments()
  const assignment = assignments.find((a) => a.id === assignmentId)

  if (assignment) {
    return (
      <div className="screen">
        <button type="button" className="btn btn--small btn--ghost" onClick={() => setAssignmentId(null)}>
          ← Class {TEACHER.className}
        </button>
        <div className="recipe__kicker">Due {assignment.due} · {assignment.minutes} min</div>
        <div className="screen__head">
          <p className="screen__eyebrow">{assignment.subject} · parent how-to</p>
          <h2 className="screen__title">{assignment.title}</h2>
        </div>
        {assignment.example ? (
          <section className="section recipe__hero">
            <p className="section__label">Example</p>
            <div className="example">
              <p className="example__prompt">{assignment.example.prompt}</p>
              {assignment.example.work.map((line) => (
                <p key={line} className="example__line">
                  {line}
                </p>
              ))}
            </div>
          </section>
        ) : null}
        <section className="section">
          <p className="section__label">What to do</p>
          <p className="howto__brief">{assignment.brief}</p>
        </section>
        <section className="section">
          <p className="section__label">How</p>
          <ol className="howto">
            {assignment.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    )
  }

  if (student) {
    return (
      <div className="screen">
        <button type="button" className="btn btn--small btn--ghost" onClick={() => setStudentId(null)}>
          ← Class {TEACHER.className}
        </button>
        <div className="screen__head">
          <h2 className="screen__title">{student.name}</h2>
          <p className="screen__meta">Avg {student.avg}% · {TEACHER.subject}</p>
        </div>
        <div className="row-list">
          {student.subjects?.map((s) => (
            <AppRow key={s.name} title={s.name} meta={`${s.score}%`} />
          )) || (
            <AppRow title={`Avg ${student.avg}%`} meta={TEACHER.subject} />
          )}
          {student.flag ? (
            <AppRow title={student.flag} meta="Support note" badge="Support" />
          ) : null}
          {student.homework?.map((hw) => (
            <AppRow
              key={hw.id}
              title={hw.title}
              meta={hw.subject}
              badge={hw.due}
              urgent={isDueToday(hw)}
            />
          ))}
        </div>
        {student.threadId ? (
          <div className="row-actions">
            <button
              type="button"
              className="btn btn--small btn--ghost"
              onClick={() => onOpenMessages(student.threadId)}
            >
              Message parent
            </button>
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <div className="screen">
      <div className="screen__head">
        <h2 className="screen__title">Class {TEACHER.className}</h2>
        <p className="screen__meta">{CLASS_STUDENTS.length} learners · {TEACHER.subject}</p>
      </div>
      <section className="section">
        <p className="section__label">Set this week</p>
        <div className="row-list">
          {assignments.map((a) => (
            <AppRow
              key={a.id}
              label={a.subject}
              title={a.title}
              meta={`${a.minutes} min · how-to for parents`}
              badge={a.due}
              onClick={() => setAssignmentId(a.id)}
              testId={`teacher-hw-${a.id}`}
            />
          ))}
        </div>
      </section>
      <section className="section">
        <p className="section__label">Learners</p>
        <div className="row-list row-list--gap">
          {CLASS_STUDENTS.map((s) => (
            <AppRow
              key={s.id}
              label={s.flag ? 'Support' : undefined}
              title={s.name}
              meta={`Avg ${s.avg}%`}
              badge={s.pendingWork ? String(s.pendingWork) : null}
              urgent={Boolean(s.pendingWork)}
              onClick={() => setStudentId(s.id)}
              testId={`teacher-student-${s.id}`}
              leading={
                <span className="kid-avatar kid-avatar--row" style={{ background: s.color }}>
                  {s.initials}
                </span>
              }
            />
          ))}
        </div>
      </section>
    </div>
  )
}

function TeacherCalendarScreen() {
  const events = useMemo(
    () =>
      EVENTS.filter(
        (e) =>
          !e.kidId ||
          e.title.includes('Grade 7') ||
          e.kind === 'school',
      ),
    [],
  )

  return (
    <div className="screen">
      <div className="screen__head">
        <h2 className="screen__title">Calendar</h2>
      </div>
      <div className="row-list">
        {events.map((e) => (
          <AppRow
            key={e.id}
            title={e.title}
            meta={e.tickets ? `${e.when} · ${e.tickets.remaining} seats left` : e.when}
            badge={e.tickets ? 'Tickets' : null}
          />
        ))}
      </div>
    </div>
  )
}

function TeacherMessagesScreen({ activeThreadId, onOpenThread }) {
  const threads = teacherThreads(TEACHER.name)

  if (activeThreadId) {
    const thread = threads.find((t) => t.id === activeThreadId) || threads[0]
    return (
      <div className="screen">
        <button type="button" className="btn btn--small btn--ghost" onClick={() => onOpenThread(null)}>
          ← Inbox
        </button>
        <div className="screen__head">
          <p className="screen__eyebrow">{thread.parentName}</p>
          <h2 className="screen__title">{thread.subject}</h2>
        </div>
        <div className="chat">
          {thread.messages.map((m, i) => (
            <div
              key={`${thread.id}-${i}`}
              className={`bubble bubble--${m.from === 'parent' ? 'parent' : 'teacher'}`}
            >
              {m.text}
              <time>{m.at}</time>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="btn btn--block btn--ghost message-reply"
          style={{ marginTop: 14 }}
          onClick={() => window.alert('Demo: reply composer would open here.')}
        >
          Reply to parent
        </button>
      </div>
    )
  }

  return (
    <div className="screen">
      <div className="screen__head">
        <h2 className="screen__title">Messages</h2>
      </div>
      <div className="row-list row-list--gap">
        {threads.map((t) => (
          <AppRow
            key={t.id}
            label={t.parentName}
            title={t.subject}
            meta={t.preview}
            badge={t.unread ? String(t.unread) : null}
            onClick={() => onOpenThread(t.id)}
            testId={`teacher-thread-${t.id}`}
          />
        ))}
      </div>
    </div>
  )
}

export default function TeacherApp() {
  const [authed, setAuthed] = useState(false)
  const [tab, setTab] = useState('home')
  const [homeNotices, setHomeNotices] = useState(false)
  const [threadId, setThreadId] = useState(null)
  const phoneBodyRef = useRef(null)

  useDragScroll(phoneBodyRef)

  useEffect(() => {
    if (phoneBodyRef.current) phoneBodyRef.current.scrollTop = 0
  }, [tab, threadId, authed, homeNotices])

  const setTabClean = (next) => {
    setTab(next)
    if (next !== 'home') setHomeNotices(false)
    if (next !== 'messages') setThreadId(null)
  }

  const openThread = (id) => {
    setTab('messages')
    setThreadId(id)
  }

  const askPlaceholders = {
    home: 'Ask about your day…',
    class: 'Ask about a learner…',
    calendar: 'Ask about events…',
    messages: 'Ask about inbox…',
  }

  return (
    <PhoneFrame
      bodyRef={phoneBodyRef}
      authed={authed}
      navLabel="Teacher"
      assistant={
        authed
          ? {
              onAsk: answerTeacherAsk,
              placeholder: askPlaceholders[tab] || 'Ask SchoolLink…',
              testId: 'teacher-ask',
              screenKey: `${tab}-${threadId}-${homeNotices}`,
              hidden: tab === 'messages' && Boolean(threadId),
            }
          : null
      }
      nav={
        <nav className="phone__nav" aria-label="Teacher">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              className={tab === item.id ? 'is-active' : undefined}
              data-testid={`teacher-nav-${item.id}`}
              onClick={() => setTabClean(item.id)}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      }
    >
      {!authed ? (
        <TeacherLogin onEnter={() => setAuthed(true)} />
      ) : tab === 'home' ? (
        <TeacherHome
          onOpen={setTabClean}
          showNotices={homeNotices}
          onShowNotices={setHomeNotices}
        />
      ) : tab === 'class' ? (
        <TeacherClassScreen onOpenMessages={openThread} />
      ) : tab === 'calendar' ? (
        <TeacherCalendarScreen />
      ) : (
        <TeacherMessagesScreen activeThreadId={threadId} onOpenThread={setThreadId} />
      )}
    </PhoneFrame>
  )
}
