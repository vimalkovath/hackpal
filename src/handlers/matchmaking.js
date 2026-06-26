import { findPeople } from '../store.js'

const TRACKS = ['AI/ML', 'FinTech', 'HealthTech', 'Open Innovation']

function parseFilters(msg) {
  const track = TRACKS.find(t => msg.toLowerCase().includes(t.toLowerCase())) || null

  const skillKeywords = ['react', 'python', 'javascript', 'node', 'design', 'ui', 'ux',
    'ml', 'ai', 'backend', 'frontend', 'mobile', 'ios', 'android', 'java', 'go',
    'rust', 'web3', 'solidity', 'data', 'devops', 'cloud', 'api', 'product']
  const skills = skillKeywords.filter(s => msg.toLowerCase().includes(s))

  return { track, skills }
}

export function handleMatchmaking(userMessage) {
  const { track, skills } = parseFilters(userMessage)
  const results = findPeople({ track, skills })

  if (!results.length) {
    return `No one matches that exactly yet — try a broader search or check back as more people check in!`
  }

  const list = results.map(p =>
    `*${p.name}* — ${p.role} | Track: ${p.track}\nSkills: ${p.skills?.join(', ')} | Looking for: ${p.lookingFor}`
  ).join('\n\n')

  return `Here are some people you might want to connect with:\n\n${list}`
}
