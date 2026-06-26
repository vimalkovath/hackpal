import { db } from '../db/firestore.js'

export async function checkIn({ slack_user_id, name, role, track, skills, lookingFor }) {
  const ref = db.collection('participants').doc(slack_user_id)
  const snap = await ref.get()

  const updates = {
    slack_user_id,
    ...(name && { name }),
    ...(role && { role }),
    ...(track && { track }),
    ...(skills && { skills }),
    ...(lookingFor && { lookingFor }),
    checked_in_at: snap.exists ? snap.data().checked_in_at : new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  await ref.set(updates, { merge: true })
  const updated = await ref.get()
  return { success: true, participant: updated.data() }
}
