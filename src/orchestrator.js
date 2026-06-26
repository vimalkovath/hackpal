import { getParticipant } from './store.js'
import { handleCheckin } from './handlers/checkin.js'
import { handleMatchmaking } from './handlers/matchmaking.js'
import { handleEventInfo } from './handlers/eventInfo.js'

function classifyIntent(message) {
  if (/wifi|internet|password|ssid|connect/i.test(message)) return 'event_info'
  if (/schedule|agenda|when|what time|room|where|rules|submit|deadline|judg|lunch|snack|ceremony/i.test(message)) return 'event_info'
  if (/find|teammate|team up|looking for|need a|join|who else|people|connect with/i.test(message)) return 'matchmaking'
  return 'checkin'
}

export async function orchestrate({ userMessage, slackUserId }) {
  const participant = getParticipant(slackUserId)
  const intent = classifyIntent(userMessage)

  // Always honour explicit intents — even mid-checkin
  if (intent === 'event_info') {
    return { reply: handleEventInfo(userMessage), intent }
  }

  if (intent === 'matchmaking') {
    return { reply: handleMatchmaking(userMessage, participant), intent }
  }

  // Only reach checkin if no other intent matched
  const reply = await handleCheckin(userMessage, slackUserId)
  return { reply, intent: 'checkin' }
}
