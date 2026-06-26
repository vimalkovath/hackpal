import { eventInfoAgent } from './eventInfoAgent.js'
import { checkinAgent } from './checkinAgent.js'
import { matchmakingAgent } from './matchmakingAgent.js'

const CHECKIN_KEYWORDS = ['check in', 'check-in', 'register', 'sign up', 'sign-up', 'join', 'profile']
const MATCHMAKING_KEYWORDS = ['find', 'looking for', 'teammate', 'team', 'partner', 'match', 'who', 'member']
const EVENT_KEYWORDS = ['wifi', 'password', 'schedule', 'room', 'when', 'where', 'rules', 'track', 'event', 'hackfest']

function classify(text) {
  const lower = text.toLowerCase()
  const score = (keywords) => keywords.filter(k => lower.includes(k)).length

  const scores = {
    checkin: score(CHECKIN_KEYWORDS),
    matchmaking: score(MATCHMAKING_KEYWORDS),
    event: score(EVENT_KEYWORDS),
  }

  const max = Math.max(...Object.values(scores))
  if (max === 0) return 'event'

  return Object.keys(scores).find(k => scores[k] === max)
}

export async function orchestrate({ slackUserId, userMessage, conversationHistory }) {
  const intent = classify(userMessage)

  switch (intent) {
    case 'checkin':
      return checkinAgent({ slackUserId, userMessage, conversationHistory })
    case 'matchmaking':
      return matchmakingAgent({ userMessage, conversationHistory })
    default:
      return eventInfoAgent({ userMessage, conversationHistory })
  }
}
