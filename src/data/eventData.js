export const EVENT_SEED = {
  wifi_ssid: "HackFest2026",
  wifi_password: "hack2026!",
  schedule: [
    { time: "09:00", event: "Opening ceremony", room: "Main Hall" },
    { time: "10:00", event: "Hacking begins", room: "All tracks" },
    { time: "13:00", event: "Lunch", room: "Cafeteria" },
    { time: "18:00", event: "Checkpoint demo", room: "Track rooms" },
    { time: "22:00", event: "Midnight snacks", room: "Cafeteria" },
    { time: "09:00+1", event: "Final submissions", room: "All tracks" },
    { time: "11:00+1", event: "Judging", room: "Main Hall" },
    { time: "14:00+1", event: "Winners announced", room: "Main Hall" },
  ],
  rooms: {
    "AI/ML": "Room A - Floor 2",
    "FinTech": "Room B - Floor 2",
    "HealthTech": "Room C - Floor 3",
    "Open Innovation": "Room D - Floor 3",
  },
  rules: [
    "Teams: 2–5 people",
    "All code must be written during the hackathon",
    "Open source libraries are allowed",
    "Submit via DevPost by 09:00 Day 2",
  ],
}
