import { EVENT } from '../eventData.js'

export function handleEventInfo(userMessage) {
  const msg = userMessage.toLowerCase()

  if (/wifi|internet|password|ssid|connect/i.test(msg)) {
    return `WiFi: *${EVENT.wifi.ssid}* | Password: \`${EVENT.wifi.password}\``
  }

  if (/prize|cash|reward|win|money|inr/i.test(msg)) {
    return `Prizes: ${EVENT.prizes}`
  }

  if (/judg|criteria|score|evaluat|weight/i.test(msg)) {
    return `Judging criteria:\n${EVENT.judging.map(j => `• ${j}`).join('\n')}`
  }

  if (/track|what.*build|which.*track/i.test(msg)) {
    const lines = Object.entries(EVENT.tracks).map(([t, d]) => `• *${t}:* ${d}`).join('\n')
    return `Competition tracks:\n${lines}`
  }

  if (/room|where|floor|location|venue|address/i.test(msg)) {
    const lines = Object.entries(EVENT.rooms).map(([t, r]) => `• ${t}: ${r}`).join('\n')
    return `Venue: *${EVENT.location}*\n\nTrack rooms:\n${lines}`
  }

  if (/rule|submit|deadline|team size|solo|slide|code/i.test(msg)) {
    return `Rules:\n${EVENT.rules.map(r => `• ${r}`).join('\n')}`
  }

  if (/schedule|agenda|when|what time|time|judg|lunch|demo|opening|ceremony|hack.*start/i.test(msg)) {
    const lines = EVENT.schedule.map(e => `• ${e.time} — ${e.label} (${e.room})`).join('\n')
    return `${EVENT.name} Schedule — ${EVENT.date}:\n${lines}`
  }

  const lines = EVENT.schedule.map(e => `• ${e.time} — ${e.label}`).join('\n')
  return `*${EVENT.name}*\n📍 ${EVENT.location} | 📅 ${EVENT.date}\n\n${lines}`
}
