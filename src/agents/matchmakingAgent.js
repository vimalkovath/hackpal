import Anthropic from '@anthropic-ai/sdk'
import { findPeople } from '../tools/findPeople.js'

const client = new Anthropic()

const SYSTEM = `You are HackPal's matchmaking assistant for HackFest 2026.
Help participants find teammates. Ask what track or skills they're looking for,
then call find_people and present the results in a friendly, scannable way.
If no one is found, encourage them to check in first or broaden their search.`

const tools = [
  {
    name: 'find_people',
    description: 'Search for hackathon participants by track or skills',
    input_schema: {
      type: 'object',
      properties: {
        track: { type: 'string', description: 'Track to filter by: AI/ML, Web3, Health, Open' },
        skills: { type: 'array', items: { type: 'string' }, description: 'Skills to match against' },
        lookingFor: { type: 'string', description: 'What the searcher is looking for (for context)' },
      },
    },
  },
]

export async function matchmakingAgent({ userMessage, conversationHistory }) {
  const messages = [
    ...conversationHistory.map(h => ({ role: h.role, content: h.content })),
    { role: 'user', content: userMessage },
  ]

  while (true) {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: SYSTEM,
      tools,
      messages,
    })

    messages.push({ role: 'assistant', content: response.content })

    if (response.stop_reason === 'end_turn') {
      const textBlock = response.content.find(b => b.type === 'text')
      return textBlock ? textBlock.text : 'Search complete!'
    }

    if (response.stop_reason === 'tool_use') {
      const toolUseBlocks = response.content.filter(b => b.type === 'tool_use')
      const toolResults = []

      for (const toolUse of toolUseBlocks) {
        let result
        try {
          result = await findPeople(toolUse.input)
        } catch (err) {
          result = { error: err.message }
        }

        toolResults.push({
          type: 'tool_result',
          tool_use_id: toolUse.id,
          content: JSON.stringify(result),
        })
      }

      messages.push({ role: 'user', content: toolResults })
    }
  }
}
