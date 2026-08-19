---
site: School app
status: ready-for-build
tags:
  - website-brief
  - school-app
  - parent-app
filled: true
filled_by: cursor
working_title: SchoolLink
---

# School app (SchoolLink) — Site Brief

> Parent-first school companion. Prototype mock with fake data — no real school backend yet.

---

## Website description

A **mobile school app for parents**. One parent account can hold **multiple kid profiles**. Parents switch between kids to see homework, subject performance, and recommendations. Parent-level areas cover school announcements, calendar (school + extracurricular), and parent–teacher messaging.

**Who it’s for**
- Parents who want one place for homework, notices, and school events
- Families with more than one child at the same school

**Not in v1**
- Kid login (kids are profiles under the parent)
- Real teacher / SIS / Google Classroom sync
- Payments, fees, report PDF exports

---

## Problems we solve

1. **Daily homework** — see what’s due, then open **how to do it** (steps + a worked example). This is the heaviest content.
2. **Concert tickets** — book school concert seats in the calendar.
3. **Calendar** — school events + each child’s extras.
4. **Notifications** — school noticeboard.
5. **Parent–teacher messages** — threads per child.
6. **Grades & improve** — scores plus a clear “must improve” note.

---

## Core flows

1. Parent opens app → home with **kid switcher**
2. Select a child → **kid profile** (stats + recommendations + homework)
3. Switch child → same screens, different data
4. **Noticeboard** → school announcements
5. **Calendar** → school events + kids’ extracurricular schedule
6. **Messages** → parent–teacher threads (mock chat)

---

## Screens

### Parent home
- Greeting + school name
- Kid profile chips (cycle / select)
- Today snapshot: homework due, next event, latest notice
- Bottom nav: Home · Work · Calendar · Messages

### Work (homework — content-heavy)
- Due / All / Grades
- Assignment detail: what to do, how, worked example
- Grades: must-improve subject + scores
- Message the class teacher

### Parent areas
- **Kids** — pick / overview of all children
- **Parent–teacher comms** — thread list + conversation
- **Calendar** — school events + extracurriculars (filter by kid / all)
- **School noticeboard** — announcements feed

---

## Website type

- [ ] Landing page
- [ ] Marketing / brochure site
- [x] Booking / scheduling app → *school companion / parent portal*
- [ ] E-commerce / store
- [ ] Directory / listings
- [x] Dashboard / admin → *parent dashboard*
- [ ] Blog / content site
- [x] Other: Parent mobile app (multi-profile kids)

---

## AI assistant

- [x] Yes (in-app Ask + SchoolLink MCP)
- [ ] No (v1)

Parent **Ask** tab answers from mock homework, scores, calendar, notices, and teacher threads. Cursor can call the same data via the `schoollink` MCP server (`.cursor/mcp.json`).

---

## Users

Do people need accounts / login?

- [x] Yes (mock)
- [ ] No

If **Yes**:

- Roles: **parent** (primary), kid profiles (no login), teacher (mock contact only)
- Sign-up: email / phone mock OTP is fine for demo
- Parent can **add kid profiles** (name, grade, class)

---

## Website refs

- [ ] School communicator apps (e.g. D6, ClassDojo-style parent feeds) — tone: clear, calm, trustworthy
- [ ] Apple Calendar / Google Calendar week view — for events density
- [ ] Simple banking multi-profile switchers — for kid cycling UX

**Notes on refs**
Keep UI calm and readable. Homework and notices must be scannable in under 5 seconds.

---

## Vibe / design

- Mobile-first, **phone-framed** localhost demo (like Book a Barber)
- Brand working title: **SchoolLink**
- Warm academic: deep ink, soft paper surfaces, one clear accent (teal or gold) — not purple SaaS, not newspaper broadsheet
- Trust signals: school name, class, teacher names, due dates

---

## Dev approach (lean)

- Vite + React + plain CSS
- Mock auth, mock messages, mock calendar
- Placeholder SA school context (ZAR not needed; local school naming OK)
- Port: **5179** locally

---

## Extra notes

- Parent and teacher prototypes (two phones)
- Kid profiles are switchable contexts for homework + grades
- Homework detail is the deepest screen (how-to + example)
- Calendar includes ticketed events (Spring concert)
- Noticeboard is school-wide (not per kid)
- Messages are parent ↔ teacher (can be about a specific child)

---

## Acceptance for scaffold

- [x] Site Brief in Obsidian folder
- [x] Runnable localhost demo with parent home, kid switch, homework, stats, calendar, notices, messages, Ask assistant
