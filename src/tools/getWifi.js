import { db } from '../db/firestore.js'

export async function getWifi() {
  const snap = await db.collection('event_data').doc('hackfest2026').get()
  if (!snap.exists) throw new Error('Event data not found')
  const { wifi_ssid, wifi_password } = snap.data()
  return { ssid: wifi_ssid, password: wifi_password }
}
