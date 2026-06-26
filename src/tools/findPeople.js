import { db } from '../db/firestore.js'

export async function findPeople({ lookingFor, track, skills } = {}) {
  let query = db.collection('participants')

  if (track) {
    query = query.where('track', '==', track)
  }

  const snap = await query.limit(20).get()
  if (snap.empty) return []

  let results = snap.docs.map(d => d.data())

  if (skills && skills.length > 0) {
    const needle = skills.map(s => s.toLowerCase())
    results = results.filter(p => {
      if (!p.skills) return false
      return p.skills.some(s => needle.some(n => s.toLowerCase().includes(n) || n.includes(s.toLowerCase())))
    })
  }

  return results
    .slice(0, 5)
    .map(({ name, role, skills, lookingFor }) => ({ name, role, skills, lookingFor }))
}
