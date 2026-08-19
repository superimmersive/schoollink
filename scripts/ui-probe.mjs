#!/usr/bin/env node
/**
 * Click-through probe for SchoolLink — run after UI changes to verify outcomes.
 * Starts the dev server automatically if it is not already running.
 *
 * Usage: npm run ui:probe
 *        npm run ui:probe -- --url http://127.0.0.1:5182
 */
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { chromium } from 'playwright'

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const defaultUrl = 'http://127.0.0.1:5182'
const url = process.argv.includes('--url')
  ? process.argv[process.argv.indexOf('--url') + 1]
  : defaultUrl

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function isServerUp(target) {
  try {
    const res = await fetch(target, { signal: AbortSignal.timeout(1500) })
    return res.ok
  } catch {
    return false
  }
}

async function startDevServer() {
  const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm'
  const child = spawn(npmCmd, ['run', 'dev'], {
    cwd: appRoot,
    stdio: 'ignore',
    detached: true,
  })
  child.unref()

  for (let i = 0; i < 40; i += 1) {
    if (await isServerUp(url)) return child
    await sleep(500)
  }

  throw new Error(`Dev server did not become ready at ${url}`)
}

async function step(log, name, fn) {
  try {
    const result = await fn()
    log.push({ step: name, ok: true, ...result })
  } catch (err) {
    log.push({ step: name, ok: false, error: err.message })
  }
}

async function main() {
  if (!(await isServerUp(url))) {
    await startDevServer()
  }

  const browser = await chromium.launch({ headless: true })
  const page = await browser.newPage()
  page.setDefaultTimeout(10_000)
  const log = []

  await step(log, 'open', async () => {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 10_000 })
    return { url: page.url(), title: await page.title() }
  })

  await step(log, 'login', async () => {
    await page.getByTestId('login-continue').click()
    const heading = page.getByRole('heading', { name: /Hi /i })
    await heading.waitFor()
    return { heading: await heading.textContent() }
  })

  await step(log, 'home-due-today', async () => {
    const due = page.getByTestId('home-due')
    await due.waitFor()
    return { dueText: await due.textContent() }
  })

  await step(log, 'switch-to-amara', async () => {
    await page.getByTestId('kid-k3').click()
    const due = page.getByTestId('home-due')
    await due.waitFor()
    return { dueText: await due.textContent() }
  })

  await step(log, 'calendar-this-kid', async () => {
    await page.getByTestId('nav-calendar').click()
    await page.getByTestId('cal-filter-kid').click()
    const titles = await page.locator('.row__title').allTextContents()
    return { events: titles }
  })

  await step(log, 'home-ask', async () => {
    await page.getByTestId('nav-home').click()
    await page.getByTestId('ask-pill').click()
    await page.getByTestId('ask-input').fill('What is due today?')
    await page.getByTestId('ask-send').click()
    const reply = page.locator('.assistant__reply')
    await reply.waitFor()
    return { reply: await reply.textContent() }
  })

  await step(log, 'messages-thread', async () => {
    await page.getByTestId('nav-messages').click()
    await page.getByRole('button', { name: /algebra check-in/i }).click()
    const heading = page.getByRole('heading', { name: /algebra check-in/i })
    await heading.waitFor()
    return { thread: await heading.textContent() }
  })

  await browser.close()

  const failed = log.filter((row) => !row.ok)
  console.log(
    JSON.stringify(
      { url, passed: log.length - failed.length, failed: failed.length, steps: log },
      null,
      2,
    ),
  )
  process.exit(failed.length ? 1 : 0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
