#!/usr/bin/env node
/**
 * SchoolLink MCP — same mock data the parent app uses.
 * Uses @modelcontextprotocol/sdk stdio transport (newline-delimited JSON).
 */
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import * as z from 'zod'
import { answerAsk, snapshotForKid } from '../src/ask.js'
import {
  ANNOUNCEMENTS,
  EVENTS,
  KIDS,
  THREADS,
  kidById,
} from '../src/data.js'

const server = new McpServer({
  name: 'schoollink',
  version: '0.1.0',
})

function textResult(payload) {
  const text = typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2)
  return { content: [{ type: 'text', text }] }
}

server.registerTool(
  'schoollink_snapshot',
  {
    description: 'Parent + active-kid snapshot (homework, scores, next event, notice, thread).',
    inputSchema: {
      kid_id: z.string().optional().describe('k1 Lethabo, k2 Neo, k3 Amara. Default k1.'),
    },
  },
  async ({ kid_id }) => textResult(snapshotForKid(kid_id || KIDS[0].id)),
)

server.registerTool(
  'schoollink_ask',
  {
    description: 'Ask the SchoolLink assistant a parent question against mock school data.',
    inputSchema: {
      question: z.string().describe('Parent question'),
      kid_id: z.string().optional().describe('Active kid id (k1, k2, k3)'),
    },
  },
  async ({ question, kid_id }) => textResult(answerAsk(question, kid_id || KIDS[0].id)),
)

server.registerTool(
  'schoollink_list_kids',
  {
    description: 'List kid profiles on the parent account.',
    inputSchema: {},
  },
  async () =>
    textResult(
      KIDS.map((k) => ({
        id: k.id,
        name: k.name,
        grade: k.grade,
        className: k.className,
        teacher: k.teacher,
      })),
    ),
)

server.registerTool(
  'schoollink_notices',
  {
    description: 'School noticeboard announcements.',
    inputSchema: {},
  },
  async () => textResult(ANNOUNCEMENTS),
)

server.registerTool(
  'schoollink_events',
  {
    description: 'Calendar events. Optional kid_id filters extras + whole-school.',
    inputSchema: {
      kid_id: z.string().optional().describe('Filter events for this kid'),
    },
  },
  async ({ kid_id }) =>
    textResult(
      kid_id
        ? EVENTS.filter((e) => e.kidId === kid_id || (e.kind === 'school' && !e.kidId))
        : EVENTS,
    ),
)

server.registerTool(
  'schoollink_messages',
  {
    description: 'Parent–teacher threads.',
    inputSchema: {},
  },
  async () =>
    textResult(
      THREADS.map((t) => ({
        id: t.id,
        teacher: t.teacher,
        kid: kidById(t.kidId).name,
        subject: t.subject,
        unread: t.unread,
        preview: t.preview,
      })),
    ),
)

async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
}

main().catch((err) => {
  console.error('SchoolLink MCP error:', err)
  process.exit(1)
})
