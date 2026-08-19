import { useEffect, useState } from 'react'

/** Mouse/pen drag-to-scroll (phones hide scrollbars; touch keeps native scroll). */
export function useDragScroll(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    let dragging = false
    let moved = false
    let startY = 0
    let startScroll = 0
    let pointerId = null

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return
      if (e.pointerType === 'mouse' && e.button !== 0) return
      if (
        e.target.closest(
          'button, a, input, textarea, select, label, [role="tab"]',
        )
      ) {
        return
      }

      dragging = true
      moved = false
      startY = e.clientY
      startScroll = el.scrollTop
      pointerId = e.pointerId
      el.setPointerCapture(e.pointerId)
      el.classList.add('is-dragging')
    }

    const onPointerMove = (e) => {
      if (!dragging || e.pointerId !== pointerId) return
      const dy = e.clientY - startY
      if (Math.abs(dy) > 3) moved = true
      el.scrollTop = startScroll - dy
      e.preventDefault()
    }

    const endDrag = (e) => {
      if (!dragging || (e && e.pointerId !== pointerId)) return
      dragging = false
      pointerId = null
      el.classList.remove('is-dragging')
      try {
        if (e?.pointerId != null) el.releasePointerCapture(e.pointerId)
      } catch {
        /* already released */
      }
    }

    const onClickCapture = (e) => {
      if (moved) {
        e.preventDefault()
        e.stopPropagation()
        moved = false
      }
    }

    el.addEventListener('pointerdown', onPointerDown)
    el.addEventListener('pointermove', onPointerMove)
    el.addEventListener('pointerup', endDrag)
    el.addEventListener('pointercancel', endDrag)
    el.addEventListener('lostpointercapture', endDrag)
    el.addEventListener('click', onClickCapture, true)

    return () => {
      el.removeEventListener('pointerdown', onPointerDown)
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerup', endDrag)
      el.removeEventListener('pointercancel', endDrag)
      el.removeEventListener('lostpointercapture', endDrag)
      el.removeEventListener('click', onClickCapture, true)
      el.classList.remove('is-dragging')
    }
  }, [ref])
}

export function StatusBar() {
  return (
    <div className="phone__status" aria-hidden="true">
      <span>9:41</span>
      <span>5G ▮▮</span>
    </div>
  )
}

export function AppRow({
  label,
  title,
  meta,
  badge,
  urgent = false,
  onClick,
  testId,
  body,
  leading,
}) {
  const className = `row${urgent ? ' row--urgent' : ''}${onClick ? ' row--btn' : ''}`

  const inner = (
    <>
      {leading}
      <div className="row__main">
        {label ? <span className="row__label">{label}</span> : null}
        <strong className="row__title">{title}</strong>
        {meta ? <span className="row__meta">{meta}</span> : null}
        {body ? <p className="row__body">{body}</p> : null}
      </div>
      {badge ? <span className="row__badge">{badge}</span> : null}
    </>
  )

  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick} data-testid={testId}>
        {inner}
      </button>
    )
  }

  return (
    <div className={className} data-testid={testId}>
      {inner}
    </div>
  )
}

export function AssistantPill({ onAsk, placeholder, testId = 'ask', screenKey, hidden = false }) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [reply, setReply] = useState('')

  useEffect(() => {
    setOpen(false)
  }, [screenKey])

  if (hidden) return null

  const send = (e) => {
    e.preventDefault()
    const q = input.trim()
    if (!q) return
    setReply(onAsk(q))
    setInput('')
    setOpen(true)
  }

  return (
    <div className={`assistant${open ? ' assistant--open' : ''}`}>
      {open ? (
        <div className="assistant__panel" role="region" aria-label="SchoolLink AI">
          <p className="assistant__label">SchoolLink AI</p>
          {reply ? <p className="assistant__reply">{reply}</p> : null}
          <form className="assistant__form" onSubmit={send}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholder}
              aria-label="Ask the assistant"
              data-testid={`${testId}-input`}
            />
            <button
              type="submit"
              className="btn btn--small assistant__submit"
              data-testid={`${testId}-send`}
            >
              Ask
            </button>
          </form>
        </div>
      ) : null}
      <button
        type="button"
        className="assistant__pill"
        data-testid={`${testId}-pill`}
        aria-expanded={open}
        aria-label={open ? 'Close SchoolLink AI' : 'Open SchoolLink AI'}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="assistant__spark" aria-hidden="true">
          ✦
        </span>
        Ask AI
      </button>
    </div>
  )
}

export function PhoneFrame({ bodyRef, authed, nav, navLabel, children, assistant }) {
  return (
    <div className="desk__device">
      {navLabel ? <p className="desk__device-label">{navLabel}</p> : null}
      <div className="phone phone--16-pro">
        <div className="phone__screen">
          <div className="phone__island" aria-hidden="true" />
          <StatusBar />
          <div className="phone__body" ref={bodyRef}>
            {children}
          </div>
          {authed ? (
            <div className="phone__nav-wrap">
              {nav}
              <div className="phone__home-bar" aria-hidden="true" />
            </div>
          ) : null}
          {authed && assistant && !assistant.hidden ? (
            <AssistantPill
              onAsk={assistant.onAsk}
              placeholder={assistant.placeholder}
              testId={assistant.testId || 'ask'}
              screenKey={assistant.screenKey}
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}
