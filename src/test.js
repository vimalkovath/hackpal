import { orchestrate } from './orchestrator.js'

const userId = 'test_user_1'

const msgs = [
  'Hi',
  'My name is Goku',
  "I'm a Product Manager",
  "I'm on the FinTech track",
  'My skills are API design and product strategy',
  "I'm looking for a frontend developer",
  'Can you find me a teammate?',
  'What time does judging start?',
  "What's the WiFi password?",
]

for (const msg of msgs) {
  const { reply, intent } = await orchestrate({ userMessage: msg, slackUserId: userId })
  console.log(`[${intent}] User: ${msg}`)
  console.log(`HackPal: ${reply}\n`)
}
