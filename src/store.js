export const participants = new Map()
export const teams = new Map()
export const history = new Map()

export function getParticipant(userId) {
  return participants.get(userId) || {}
}

export function upsertParticipant(userId, data) {
  const existing = getParticipant(userId)
  participants.set(userId, { ...existing, ...data, updatedAt: Date.now() })
}

export function findPeople({ track, skills }) {
  const results = []
  for (const [, p] of participants) {
    if (!p.name) continue
    const trackMatch = !track || p.track === track
    const skillMatch = !skills?.length || skills.some(s =>
      p.skills?.some(ps => ps.toLowerCase().includes(s.toLowerCase()))
    )
    if (trackMatch && skillMatch) results.push(p)
  }
  return results.slice(0, 5)
}

export function getHistory(userId) {
  return history.get(userId) || []
}

export function appendHistory(userId, userMsg, botReply) {
  const h = getHistory(userId)
  h.push({ role: 'user', content: userMsg })
  h.push({ role: 'assistant', content: botReply })
  if (h.length > 20) h.splice(0, 2)
  history.set(userId, h)
}

export function seedDemoProfiles() {
  const demos = [
    {
      id: 'demo_001',
      name: 'Priya Sharma',
      role: 'developer',
      track: 'AI/ML',
      skills: ['Python', 'TensorFlow', 'FastAPI'],
      lookingFor: 'PM or designer',
    },
    {
      id: 'demo_002',
      name: 'Arjun Menon',
      role: 'developer',
      track: 'FinTech',
      skills: ['React', 'Node.js', 'Stripe API'],
      lookingFor: 'backend developer or PM',
    },
    {
      id: 'demo_003',
      name: 'Sara Kim',
      role: 'designer',
      track: 'AI/ML',
      skills: ['Figma', 'UX Research', 'Prototyping'],
      lookingFor: 'full-stack developer',
    },
    {
      id: 'demo_004',
      name: 'Ravi Patel',
      role: 'data scientist',
      track: 'HealthTech',
      skills: ['Python', 'Pandas', 'ML models'],
      lookingFor: 'frontend developer and PM',
    },
    {
      id: 'demo_005',
      name: 'James Okafor',
      role: 'developer',
      track: 'Open Innovation',
      skills: ['Flutter', 'Firebase', 'UI design'],
      lookingFor: 'co-founder type, any track',
    },
    {
      id: 'demo_006',
      name: 'Mei Tanaka',
      role: 'PM',
      track: 'FinTech',
      skills: ['Product strategy', 'API design', 'User research'],
      lookingFor: 'frontend and backend developer',
    },
  ]

  demos.forEach(p => {
    participants.set(p.id, { ...p, checkedIn: true })
  })
}

// Seed on module load
seedDemoProfiles()