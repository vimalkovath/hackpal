import admin from 'firebase-admin'
import { readFileSync } from 'fs'
import { EVENT_SEED } from '../data/eventData.js'

let db

function initFirebase() {
  if (admin.apps.length > 0) return admin.app()

  const credential = process.env.GOOGLE_APPLICATION_CREDENTIALS
    ? admin.credential.cert(JSON.parse(readFileSync(process.env.GOOGLE_APPLICATION_CREDENTIALS, 'utf8')))
    : admin.credential.applicationDefault()

  admin.initializeApp({
    credential,
    projectId: process.env.FIRESTORE_PROJECT_ID,
  })

  return admin.app()
}

initFirebase()
db = admin.firestore()

async function seedEventDataIfNeeded() {
  const ref = db.collection('event_data').doc('hackfest2026')
  const snap = await ref.get()
  if (!snap.exists) {
    await ref.set(EVENT_SEED)
    console.log('Seeded event_data/hackfest2026')
  }
}

export { db, seedEventDataIfNeeded }
