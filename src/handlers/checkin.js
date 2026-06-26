import { getParticipant, upsertParticipant, getHistory } from '../store.js'

const WIFI = 'WiFi: FragFest2026 | Password: frag2026!'

const TRACK_LABELS = `• *Track A* — Rapid Application Prototyping (PMs & Designers)\n• *Track B* — Enterprise Agent Engineering (Engineers & Architects)`

function looksLikeCommand(text) {
  return /find|looking for|teammate|schedule|wifi|password|room|when|where/i.test(text)
}

function extractRole(msg) {
  return msg.replace(/^(i'm a|i am a|i'm an|i am an|i'm|i am)\s+/i, '').trim()
}

function extractTrack(msg) {
  const lower = msg.toLowerCase()
  if (lower.includes('track a') || lower.includes('rapid') || lower.includes('prototyping')) return 'Track A'
  if (lower.includes('track b') || lower.includes('enterprise') || lower.includes('agent')) return 'Track B'
  return null
}

function extractSkills(msg) {
  const cleaned = msg.replace(/^(my skills are|skills:|i know|i can do|i do)\s+/i, '').trim()
  return cleaned.split(/,\s*/).map(s => s.trim()).filter(Boolean)
}

function extractLookingFor(msg) {
  return msg.replace(/^(i'm looking for|i am looking for|looking for|i need|i want)\s+/i, '').trim()
}

function badge(p) {
  return `Here's your FragFest badge:
*${p.name}* — ${p.role}
Track: ${p.track}
Skills: ${p.skills?.join(', ')}
Looking for: ${p.lookingFor}

Ready to find your team? Just say "find me a [role]"!`
}

export async function handleCheckin(userMessage, slackUserId) {
  const p = getParticipant(slackUserId)

  if (!p.name) {
    const history = getHistory(slackUserId)
    if (history.length === 0) {
      return `Hey! 👋 Welcome to FragFest 2026 — you made it!\nI'm HackPal, your event companion. What's your name?`
    }
    if (looksLikeCommand(userMessage)) {
      return `What's your name first so I can get you checked in?`
    }
    const name = userMessage.trim()
    upsertParticipant(slackUserId, { name })
    return `Nice to meet you, ${name}! 👋\n${WIFI}\nWhat's your role? (e.g. developer, designer, PM)`
  }

  if (!p.role) {
    const role = extractRole(userMessage)
    upsertParticipant(slackUserId, { role })
    return `Got it — ${role}! Which track are you on?\n${TRACK_LABELS}`
  }

  if (!p.track) {
    const track = extractTrack(userMessage)
    if (!track) {
      return `Please choose one of the two tracks:\n${TRACK_LABELS}`
    }
    upsertParticipant(slackUserId, { track })
    return `${track} — great choice! What are your skills? (comma-separated, e.g. React, Python, Figma)`
  }

  if (!p.skills) {
    if (looksLikeCommand(userMessage)) {
      return `Got it — I'll find you a teammate after we finish your profile! What are your skills?`
    }
    const skills = extractSkills(userMessage)
    upsertParticipant(slackUserId, { skills })
    return `Awesome skills! Last one — what kind of teammate are you looking for?`
  }

  if (!p.lookingFor) {
    const lookingFor = extractLookingFor(userMessage)
    upsertParticipant(slackUserId, { lookingFor })
    const updated = getParticipant(slackUserId)
    return badge(updated)
  }

  return `You're already checked in!\n\n${badge(p)}`
}
