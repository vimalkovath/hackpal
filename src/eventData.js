export const EVENT = {
  name: 'FragFest 2026',
  date: 'June 26, 2026',
  location: 'Princess Shrine, Bengaluru, India',
  wifi: { ssid: 'FragFest2026', password: 'frag2026!' },
  schedule: [
    { time: '10:00 AM', label: 'Hackathon opening', room: 'Main Hall' },
    { time: '10:30 AM', label: 'Tech talks, tutorials & team formation', room: 'Main Hall' },
    { time: '11:00 AM', label: 'Hacking begins + office hours', room: 'Track rooms' },
    { time: '1:00 PM',  label: 'Lunch break', room: 'Cafeteria' },
    { time: '2:00 PM',  label: 'Continued hacking + office hours', room: 'Track rooms' },
    { time: '6:00 PM',  label: 'Demos, judging & celebration', room: 'Main Hall' },
  ],
  tracks: {
    'Track A': 'Rapid Application Prototyping — low-code tools (PMs & Designers)',
    'Track B': 'Enterprise Agent Engineering — multi-service orchestration (Engineers & Architects)',
  },
  rooms: {
    'Track A': 'Room A – Floor 2 (Rapid Application Prototyping)',
    'Track B': 'Room B – Floor 2 (Enterprise Agent Engineering)',
  },
  judging: [
    'Innovation & Creativity: 25%',
    'Technical Execution: 35%',
    'Google Tool Utilization: 20%',
    'Live Deployment: 10%',
    'Presentation & Demo: 5%',
  ],
  prizes: 'INR 50,000+ cash plus sponsor service credits',
  rules: [
    'Must be running code — no PowerPoint slides',
    'Video recordings are acceptable',
    'Teams up to 5 people; solo participation welcome',
    'Team matching available for solo participants',
    'In-person attendance required',
    'Free RSVP via AICamp; separate venue pass registration needed',
  ],
}
