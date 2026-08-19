import { useEffect, useMemo, useRef, useState } from 'react'
import { answerAsk } from './ask'
import {
  ANNOUNCEMENTS,
  EVENTS,
  KIDS,
  PARENT,
  SCHOOL,
  THREADS,
  homeworkById,
  isDueToday,
  kidById,
  nextEventForKid,
  ticketedEvent,
  threadForKid,
  weakestSubject,
} from './data'
import { AppRow, PhoneFrame, useDragScroll } from './shared'
import TeacherApp from './TeacherApp'
import './App.css'

const ICONS = {
  home: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  ),
  work: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 4.5h11a2 2 0 0 1 2 2V20H7.5A2.5 2.5 0 0 0 5 22.5V4.5Z" />
      <path d="M5 4.5A2 2 0 0 0 3 6.5V20" />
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
  { id: 'homework', label: 'Homework', icon: ICONS.work },
  { id: 'calendar', label: 'Calendar', icon: ICONS.calendar },
  { id: 'messages', label: 'Msgs', icon: ICONS.messages },
]

const TREND_MARK = { up: '↑', down: '↓', steady: '→' }

function KidSwitcher({ kids, activeId, onSelect }) {
  return (
    <div className="kid-switcher" role="tablist" aria-label="Children">
      {kids.map((kid) => (
        <button
          key={kid.id}
          type="button"
          role="tab"
          aria-selected={kid.id === activeId}
          className={`kid-chip${kid.id === activeId ? ' is-active' : ''}`}
          data-testid={`kid-${kid.id}`}
          onClick={() => onSelect(kid.id)}
        >
          <span className="kid-avatar" style={{ background: kid.color }}>
            {kid.initials}
          </span>
          {kid.name}
        </button>
      ))}
    </div>
  )
}

function Login({ onEnter }) {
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
      <p>Homework, tickets, grades, and teacher messages.</p>
      <button
        type="button"
        className="btn btn--block btn--solid"
        data-testid="login-continue"
        onClick={onEnter}
      >
        Continue as {PARENT.name.split(' ')[0]}
      </button>
    </div>
  )
}

function NoticesPanel({ onBack }) {
  return (
    <div className="screen">
      <button type="button" className="btn btn--small btn--ghost" onClick={onBack}>
        ← Home
      </button>
      <div className="screen__head">
        <h2 className="screen__title">Notices</h2>
      </div>
      <div className="row-list">
        {ANNOUNCEMENTS.map((a) => (
          <AppRow
            key={a.id}
            label={a.tag}
            title={a.title}
            meta={a.when}
            body={a.body}
            testId={`notice-${a.id}`}
          />
        ))}
      </div>
    </div>
  )
}

function HomeScreen({
  kid,
  kids,
  onSelectKid,
  onOpen,
  showNotices,
  onShowNotices,
  booked,
}) {
  if (showNotices) {
    return <NoticesPanel onBack={() => onShowNotices(false)} />
  }

  const dueHomework = kid.homework.filter(isDueToday)
  const concert = ticketedEvent()
  const showTickets = concert && !booked[concert.id]
  const nextEvent = nextEventForKid(kid.id)
  const latest = ANNOUNCEMENTS[0]
  const eventKid = nextEvent.kidId ? kidById(nextEvent.kidId) : null
  const eventMeta = nextEvent.kidId
    ? `${nextEvent.when} · ${eventKid?.name}`
    : `${nextEvent.when} · All`
  const tonightMin = kid.homework
    .filter((h) => h.status !== 'done' && (isDueToday(h) || h.due === 'Tonight'))
    .reduce((sum, h) => sum + (h.minutes || 0), 0)
  const gap = weakestSubject(kid)
  const improveHw = kid.homework.find((h) => h.subject === gap.name && h.status !== 'done')

  const dueTitle = dueHomework.length
    ? dueHomework.map((h) => h.title).join(', ')
    : 'Nothing due'
  const dueMeta = dueHomework.length
    ? `${dueHomework.length} today · ${kid.name}`
    : `Today · ${kid.name}`

  return (
    <div className="screen">
      <header className="hero">
        <h2 className="screen__title">Hi {PARENT.name.split(' ')[0]}</h2>
        <KidSwitcher kids={kids} activeId={kid.id} onSelect={onSelectKid} />
      </header>

      <div className="row-list">
        <AppRow
          label="Due"
          title={dueTitle}
          meta={dueMeta}
          urgent={dueHomework.length > 0}
          onClick={() => onOpen('homework', dueHomework[0]?.id)}
          testId="home-due"
        />
        <AppRow
          label="Next"
          title={nextEvent.title}
          meta={eventMeta}
          onClick={() => onOpen('calendar', nextEvent.id)}
          testId="home-next"
        />
        <AppRow
          label="Notice"
          title={latest.title}
          meta={`${latest.when} · ${latest.tag}`}
          onClick={() => onShowNotices(true)}
          testId="home-notice"
        />
        {showTickets ? (
          <AppRow
            label="Tickets"
            title={concert.title}
            meta={`${concert.when} · ${concert.tickets.price}`}
            onClick={() => onOpen('calendar', concert.id)}
            testId="home-tickets"
          />
        ) : null}
      </div>
      {tonightMin ? (
        <p className="screen__meta screen__meta--spaced">
          {tonightMin} min tonight
          {improveHw ? ` · ${gap.name}: ${improveHw.title}` : ''}
        </p>
      ) : null}
    </div>
  )
}

function HomeworkDetail({ kid, hw, onBack, onAskTeacher }) {
  return (
    <div className="screen">
      <button type="button" className="btn btn--small btn--ghost" onClick={onBack}>
        ← Homework
      </button>
      <div className="recipe__kicker">
        Due {hw.due} · {hw.minutes} min · {kid.name}
      </div>
      <div className="screen__head">
        <p className="screen__eyebrow">{hw.subject}</p>
        <h2 className="screen__title">{hw.title}</h2>
      </div>

      {hw.example ? (
        <section className="section recipe__hero">
          <p className="section__label">Example</p>
          <div className="example">
            <p className="example__prompt">{hw.example.prompt}</p>
            {hw.example.work.map((line) => (
              <p key={line} className="example__line">
                {line}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section">
        <p className="section__label">What to do</p>
        <p className="howto__brief">{hw.brief}</p>
      </section>

      {hw.steps?.length ? (
        <section className="section">
          <p className="section__label">How</p>
          <ol className="howto">
            {hw.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      ) : null}

      <div className="row-actions">
        {hw.activityUrl ? (
          <a
            className="btn btn--small"
            href={hw.activityUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {hw.activityLabel || 'Open activity'}
          </a>
        ) : null}
        <button type="button" className="btn btn--small btn--ghost" onClick={onAskTeacher}>
          Message {kid.teacher.split(' ').slice(-1)[0]}
        </button>
      </div>
    </div>
  )
}

function WorkScreen({
  kid,
  kids,
  onSelectKid,
  homeworkId,
  onOpenHw,
  onOpenMessages,
  pane,
  onPane,
}) {
  const hw = homeworkId ? homeworkById(kid.id, homeworkId) : null
  if (hw) {
    return (
      <HomeworkDetail
        kid={kid}
        hw={hw}
        onBack={() => onOpenHw(null)}
        onAskTeacher={() => onOpenMessages(kid.id)}
      />
    )
  }

  const gap = weakestSubject(kid)
  const list = pane === 'due' ? kid.homework.filter((h) => h.status !== 'done') : kid.homework
  const improveHw = kid.homework.find((h) => h.subject === gap.name && h.status !== 'done')

  if (pane === 'grades') {
    return (
      <div className="screen">
        <div className="screen__head">
          <h2 className="screen__title">Homework</h2>
        </div>
        <KidSwitcher kids={kids} activeId={kid.id} onSelect={onSelectKid} />
        <div className="filter-row">
          <button type="button" className="chip" onClick={() => onPane('due')}>
            Due
          </button>
          <button type="button" className="chip" onClick={() => onPane('all')}>
            All
          </button>
          <button type="button" className="chip is-active" data-testid="work-grades">
            Grades
          </button>
        </div>
        <section className="section">
          <p className="section__label">Improve</p>
          <p className="howto__brief">
            {gap.name}: {gap.improve || kid.recommendations[0]}
          </p>
          {improveHw ? (
            <div className="row-actions">
              <button
                type="button"
                className="btn btn--small btn--ghost"
                data-testid="grades-improve"
                onClick={() => onOpenHw(improveHw.id)}
              >
                Open {improveHw.title}
              </button>
            </div>
          ) : (
            <p className="screen__meta screen__meta--spaced" data-testid="grades-improve">
              {gap.name} · {gap.score}%
            </p>
          )}
        </section>
        <section className="section">
          <p className="section__label">{kid.name}</p>
          <div className="row-list">
            {kid.subjects.map((s) => (
              <AppRow
                key={s.name}
                title={s.name}
                meta={`${s.score}% ${TREND_MARK[s.trend] || ''}`}
              />
            ))}
          </div>
        </section>
        <div className="row-actions">
          <button
            type="button"
            className="btn btn--small btn--ghost"
            onClick={() => onOpenMessages(kid.id)}
          >
            Message {kid.teacher.split(' ').slice(-1)[0]}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="screen">
      <div className="screen__head">
        <h2 className="screen__title">Homework</h2>
      </div>
      <KidSwitcher kids={kids} activeId={kid.id} onSelect={onSelectKid} />
      <div className="filter-row">
        <button
          type="button"
          className={`chip${pane === 'due' ? ' is-active' : ''}`}
          data-testid="work-due"
          onClick={() => onPane('due')}
        >
          Due
        </button>
        <button
          type="button"
          className={`chip${pane === 'all' ? ' is-active' : ''}`}
          onClick={() => onPane('all')}
        >
          All
        </button>
        <button
          type="button"
          className="chip"
          data-testid="work-grades"
          onClick={() => onPane('grades')}
        >
          Grades
        </button>
      </div>
      <div className="row-list">
        {list.map((item) => (
          <AppRow
            key={item.id}
            label={item.subject}
            title={item.title}
            meta={`${item.minutes} min · how-to inside`}
            badge={item.due}
            urgent={isDueToday(item)}
            onClick={() => onOpenHw(item.id)}
            testId={`hw-${item.id}`}
          />
        ))}
      </div>
    </div>
  )
}

function EventDetail({ event, bookedCount, onBack, onBook }) {
  const [qty, setQty] = useState(1)
  const booked = bookedCount > 0

  return (
    <div className="screen">
      <button type="button" className="btn btn--small btn--ghost" onClick={onBack}>
        ← Calendar
      </button>
      {booked && event.tickets ? (
        <div className="pass" data-testid="ticket-pass">
          <p className="pass__school">Greenfield Primary</p>
          <h2 className="pass__title">{event.title}</h2>
          <p className="pass__when">{event.when}</p>
          <p className="pass__meta">
            {event.venue}
            {event.doors ? ` · Doors ${event.doors}` : ''}
          </p>
          <p className="pass__meta">
            {bookedCount} {bookedCount === 1 ? 'seat' : 'seats'} · {event.tickets.price} each
          </p>
          <div className="pass__code" aria-hidden="true" />
          <p className="pass__door">Show at the door</p>
        </div>
      ) : (
        <>
          <div className="screen__head">
            <p className="screen__eyebrow">{event.kind === 'school' ? 'School' : 'Activity'}</p>
            <h2 className="screen__title">{event.title}</h2>
            <p className="screen__meta">
              {event.when}
              {event.venue ? ` · ${event.venue}` : ''}
              {event.doors ? ` · Doors ${event.doors}` : ''}
            </p>
          </div>
          {event.tickets ? (
            <>
              <div className="row-list">
                <AppRow
                  label="Tickets"
                  title={event.tickets.price}
                  meta={`${event.tickets.remaining} left · max ${event.tickets.max}`}
                />
              </div>
              <div className="filter-row">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`chip${qty === n ? ' is-active' : ''}`}
                    onClick={() => setQty(n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="btn btn--block"
                data-testid="book-tickets"
                onClick={() => onBook(event.id, qty)}
              >
                Book {qty} · {event.tickets.price} each
              </button>
            </>
          ) : (
            <p className="howto__brief">No tickets for this event.</p>
          )}
        </>
      )}
    </div>
  )
}

function CalendarScreen({ kidId, eventId, onOpenEvent, booked, onBook }) {
  const [filter, setFilter] = useState('all')
  const event = eventId ? EVENTS.find((e) => e.id === eventId) : null

  const events = useMemo(() => {
    return EVENTS.filter((e) => {
      if (filter === 'school') return e.kind === 'school'
      if (filter === 'extra') return e.kind === 'extra'
      if (filter === 'kid') return e.kidId === kidId || (e.kind === 'school' && !e.kidId)
      return true
    })
  }, [filter, kidId])

  if (event) {
    return (
      <EventDetail
        event={event}
        bookedCount={booked[event.id] || 0}
        onBack={() => onOpenEvent(null)}
        onBook={onBook}
      />
    )
  }

  return (
    <div className="screen">
      <div className="screen__head">
        <h2 className="screen__title">Calendar</h2>
      </div>
      <div className="filter-row">
        {[
          ['all', 'All'],
          ['school', 'School'],
          ['extra', 'Extra'],
          ['kid', 'This kid'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`chip${filter === id ? ' is-active' : ''}`}
            data-testid={`cal-filter-${id}`}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="row-list">
        {events.map((e) => {
          const k = e.kidId ? kidById(e.kidId) : null
          const seats = booked[e.id]
          return (
            <AppRow
              key={e.id}
              title={e.title}
              meta={
                k
                  ? `${e.when} · ${k.name}`
                  : e.kind === 'school'
                    ? `${e.when} · All`
                    : e.when
              }
              badge={e.tickets ? (seats ? 'Booked' : 'Tickets') : null}
              onClick={() => onOpenEvent(e.id)}
              testId={`event-${e.id}`}
            />
          )
        })}
      </div>
    </div>
  )
}

function MessagesScreen({ activeThreadId, onOpenThread }) {
  if (activeThreadId) {
    const thread = THREADS.find((t) => t.id === activeThreadId) || THREADS[0]
    const k = kidById(thread.kidId)
    return (
      <div className="screen">
        <button
          type="button"
          className="btn btn--small btn--ghost"
          onClick={() => onOpenThread(null)}
        >
          ← Inbox
        </button>
        <div className="screen__head">
          <p className="screen__eyebrow">
            {thread.teacher} · {k.name}
          </p>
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
          Reply to teacher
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
        {THREADS.map((t) => {
          const k = kidById(t.kidId)
          return (
            <AppRow
              key={t.id}
              label={`${t.teacher} · ${k.name}`}
              title={t.subject}
              meta={t.preview}
              badge={t.unread ? String(t.unread) : null}
              onClick={() => onOpenThread(t.id)}
            />
          )
        })}
      </div>
    </div>
  )
}

function ParentApp() {
  const [authed, setAuthed] = useState(false)
  const [tab, setTab] = useState('home')
  const [homeNotices, setHomeNotices] = useState(false)
  const [activeKidId, setActiveKidId] = useState(KIDS[0].id)
  const [threadId, setThreadId] = useState(null)
  const [homeworkId, setHomeworkId] = useState(null)
  const [workPane, setWorkPane] = useState('due')
  const [eventId, setEventId] = useState(null)
  const [booked, setBooked] = useState({})
  const phoneBodyRef = useRef(null)
  const kid = kidById(activeKidId)

  useDragScroll(phoneBodyRef)

  useEffect(() => {
    if (phoneBodyRef.current) phoneBodyRef.current.scrollTop = 0
  }, [tab, activeKidId, threadId, authed, homeNotices, homeworkId, eventId, workPane])

  const openMessagesForKid = (kidId) => {
    const thread = threadForKid(kidId)
    setTab('messages')
    setThreadId(thread?.id || null)
  }

  const setTabClean = (next, extraId) => {
    setTab(next)
    if (next !== 'home') setHomeNotices(false)
    if (next !== 'messages') setThreadId(null)
    if (next === 'homework') {
      setWorkPane('due')
      setHomeworkId(extraId || null)
    } else {
      setHomeworkId(null)
    }
    if (next === 'calendar') {
      setEventId(extraId || null)
    } else if (next !== 'calendar') {
      setEventId(null)
    }
  }

  const askPlaceholders = {
    home: `Ask about ${kid.name}…`,
    homework: homeworkId
      ? `How do we do ${homeworkById(kid.id, homeworkId)?.title || 'this'}?`
      : 'Ask how to do the homework…',
    calendar: 'Ask about events or tickets…',
    messages: 'Ask about messages…',
  }

  return (
    <PhoneFrame
      bodyRef={phoneBodyRef}
      authed={authed}
      navLabel="Parent"
      assistant={
        authed
          ? {
              onAsk: (q) => answerAsk(q, activeKidId),
              placeholder: askPlaceholders[tab] || 'Ask SchoolLink…',
              testId: 'ask',
              screenKey: `${tab}-${activeKidId}-${homeNotices}-${homeworkId}`,
              hidden: tab === 'messages' && Boolean(threadId),
            }
          : null
      }
      nav={
        <nav className="phone__nav" aria-label="Primary">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              className={tab === item.id ? 'is-active' : undefined}
              data-testid={`nav-${item.id}`}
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
        <Login onEnter={() => setAuthed(true)} />
      ) : tab === 'home' ? (
        <HomeScreen
          kid={kid}
          kids={KIDS}
          onSelectKid={setActiveKidId}
          onOpen={setTabClean}
          showNotices={homeNotices}
          onShowNotices={setHomeNotices}
          booked={booked}
        />
      ) : tab === 'homework' ? (
        <WorkScreen
          kid={kid}
          kids={KIDS}
          onSelectKid={setActiveKidId}
          homeworkId={homeworkId}
          onOpenHw={setHomeworkId}
          onOpenMessages={openMessagesForKid}
          pane={workPane}
          onPane={setWorkPane}
        />
      ) : tab === 'calendar' ? (
        <CalendarScreen
          kidId={activeKidId}
          eventId={eventId}
          onOpenEvent={setEventId}
          booked={booked}
          onBook={(id, qty) => setBooked((prev) => ({ ...prev, [id]: qty }))}
        />
      ) : (
        <MessagesScreen activeThreadId={threadId} onOpenThread={setThreadId} />
      )}
    </PhoneFrame>
  )
}

export default function App() {
  return (
    <div className="desk">
      <div className="desk__brand">
        <h1>SchoolLink</h1>
        <p>Parent & teacher prototypes</p>
      </div>
      <div className="desk__phones">
        <ParentApp />
        <TeacherApp />
      </div>
    </div>
  )
}
