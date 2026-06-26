import Anthropic from '@anthropic-ai/sdk'
import { EVENT_SEED } from '../data/eventData.js'

const client = new Anthropic()

const SYSTEM = `You are HackPal's event info assistant for HackFest 2026.
Answer questions about the schedule, rooms, WiFi, and rules using ONLY the data below.
Keep answers short and direct — 1-3 sentences max.

EVENT DATA:
${JSON.stringify(EVENT_SEED, null, 2)}`

export async function eventInfoAgent({ userMessage, conversationHistory }) {
  const messages = [
    ...conversationHistory.map(h => ({ role: h.role, content: h.content })),
    { role: 'user', content: userMessage },
  ]

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 512,
    system: SYSTEM,
    messages,
  })

  return response.content[0].text
}
