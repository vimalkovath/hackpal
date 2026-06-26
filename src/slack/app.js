import { App } from '@slack/bolt'
import { orchestrate } from '../agents/orchestrator.js'

const conversationHistories = new Map()

function getHistory(userId) {
  if (!conversationHistories.has(userId)) {
    conversationHistories.set(userId, [])
  }
  return conversationHistories.get(userId)
}

function updateHistory(userId, userMessage, botReply) {
  const history = getHistory(userId)
  history.push({ role: 'user', content: userMessage })
  history.push({ role: 'assistant', content: botReply })
  // Keep last 10 turns to avoid runaway context
  if (history.length > 20) history.splice(0, history.length - 20)
}

export function createSlackApp() {
  const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET,
    socketMode: true,
    appToken: process.env.SLACK_APP_TOKEN,
  })

  app.message(async ({ message, say }) => {
    if (message.bot_id || message.subtype) return

    const userId = message.user
    const userText = message.text?.trim()
    if (!userText) return

    try {
      const history = getHistory(userId)
      const reply = await orchestrate({
        slackUserId: userId,
        userMessage: userText,
        conversationHistory: history,
      })
      updateHistory(userId, userText, reply)
      await say(reply)
    } catch (err) {
      console.error('orchestrate error:', err)
      await say('Sorry, something went wrong. Please try again!')
    }
  })

  app.event('app_mention', async ({ event, say }) => {
    const userId = event.user
    const userText = event.text?.replace(/<@[^>]+>/g, '').trim()
    if (!userText) return

    try {
      const history = getHistory(userId)
      const reply = await orchestrate({
        slackUserId: userId,
        userMessage: userText,
        conversationHistory: history,
      })
      updateHistory(userId, userText, reply)
      await say(reply)
    } catch (err) {
      console.error('orchestrate error:', err)
      await say('Sorry, something went wrong. Please try again!')
    }
  })

  return app
}
