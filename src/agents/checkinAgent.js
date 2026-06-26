import Anthropic from '@anthropic-ai/sdk'
import { checkIn } from '../tools/checkIn.js'

const client = new Anthropic()

const SYSTEM = `You are HackPal's check-in assistant for HackFest 2026.
Help participants register or update their profile. Collect: name, role (e.g. developer/designer/PM),
track (AI/ML, Web3, Health, Open), skills (list), and what they're lookingFor in a teammate.
Once you have enough info, call the check_in tool. Be friendly and concise.`

const tools = [
  {
    name: 'check_in',
    description: 'Register or update a hackathon participant profile',
    input_schema: {
      type: 'object',
      properties: {
        slack_user_id: { type: 'string', description: 'Slack user ID' },
        name: { type: 'string', description: 'Full name' },
        role: { type: 'string', description: 'Role: developer, designer, PM, etc.' },
        track: { type: 'string', description: 'Track: AI/ML, Web3, Health, or Open' },
        skills: { type: 'array', items: { type: 'string' }, description: 'List of skills' },
        lookingFor: { type: 'string', description: 'What kind of teammate they want' },
      },
      required: ['name'],
    },
  },
]

export async function checkinAgent({ slackUserId, userMessage, conversationHistory }) {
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
      return textBlock ? textBlock.text : 'Check-in complete!'
    }

    if (response.stop_reason === 'tool_use') {
      const toolUseBlocks = response.content.filter(b => b.type === 'tool_use')
      const toolResults = []

      for (const toolUse of toolUseBlocks) {
        let result
        try {
          const input = { ...toolUse.input, slack_user_id: slackUserId }
          result = await checkIn(input)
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
