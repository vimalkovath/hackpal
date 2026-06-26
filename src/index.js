import 'dotenv/config'
import { App } from '@slack/bolt'
import { orchestrate } from './orchestrator.js'
import { appendHistory } from './store.js'

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
})

app.message(async ({ message, say }) => {
  if (message.bot_id || !message.text) return

  try {
    const { reply } = await orchestrate({ userMessage: message.text, slackUserId: message.user })
    await say(reply)
    appendHistory(message.user, message.text, reply)
  } catch (err) {
    console.error(err)
    await say("Something went wrong — try again!")
  }
})

app.event('app_mention', async ({ event, say }) => {
  const text = event.text.replace(/<@[^>]+>/g, '').trim()
  if (!text) return

  try {
    const { reply } = await orchestrate({ userMessage: text, slackUserId: event.user })
    await say(reply)
    appendHistory(event.user, text, reply)
  } catch (err) {
    console.error(err)
    await say("Something went wrong!")
  }
})

;(async () => {
  await app.start()
  console.log('HackPal is live via Socket Mode')
})()
