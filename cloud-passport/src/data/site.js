// Shared content for the public website pages.

export const LINKS = {
  meetup:    'https://www.meetup.com/aws-sbg-at-murdoch-university-dubai-campus/',
  meetupEvents: 'https://www.meetup.com/aws-sbg-at-murdoch-university-dubai-campus/events/',
  instagram: 'https://www.instagram.com/murdochdubaislt/',
  whatsapp:  'https://chat.whatsapp.com/E0HRAiTukmBF8KTj68pr3H',
  email:     '34675845@student.murdoch.edu.au',
  builderCenter: 'https://builder.aws.com?inviteId=2541afbc-20c8-4711-837b-fcc91d3babc9',
}

export const NAME = {
  long:  'AWS Student Builder Group at Murdoch University – Dubai Campus',
  short: 'AWS SBG at Murdoch University – Dubai Campus',
}

export const BRAND = {
  orange: '#FF6200',
  green:  '#6EE750',
  blue:   '#0578FF',
  purple: '#B052FF',
  pink:   '#FF4D8B',
}

export const TILE_COLORS = ['orange', 'green', 'blue', 'purple', 'pink']
export const ICONS = ['link', 'connect', 'nodes', 'mirror', 'arc', 'half-circle', 'ring', 'loops', 'prism', 'dot', 'trio', 'spark']

export const tileSrc = (icon, color) => `/brand/icons/${icon}-${color}.svg`

export const TEAM = [
  { name: 'Wadiqa Baig', role: 'Leader', photo: '/team-pictures/wadiqa.jpg', icon: 'spark', color: 'orange' },
  { name: 'Mohmedbilal Mohmedaslam Madrawala', role: 'Events & Logistics Manager', photo: '/team-pictures/mohmedbilal.jpg', icon: 'nodes', color: 'green' },
  { name: 'Muaaz Ahmed Syed', role: 'Technical Director', photo: '/team-pictures/muaaz.jpg', icon: 'connect', color: 'blue' },
  { name: 'Mohammed Rayaan Parvarz Alam', role: 'Marketing Coordinator', photo: '/team-pictures/rayaan.jpg', icon: 'loops', color: 'pink' },
  { name: 'Kamilla Devetiarova', role: 'Operations Coordinator', photo: '/team-pictures/kamilla.jpg', icon: 'ring', color: 'purple' },
  { name: 'Yasmeen Zitawi', role: 'Internal Relations Lead', photo: '/team-pictures/yasmeen.jpg', icon: 'trio', color: 'green' },
  { name: 'Mariyamma Abbas', role: 'Brand Experience Director', photo: '/team-pictures/mariyamma.jpg', icon: 'prism', color: 'orange' },
]

// Past events from Meetup (cancelled events left out). Newest first.
export const PAST_EVENTS = [
  {
    id: 'family-feud',
    date: '2026-09-24', day: '24', month: 'SEP', weekday: 'THU', year: '2026',
    title: 'AWS Family Feud: The Team Challenge',
    place: 'Room 302, Murdoch University Dubai',
    summary: 'A team game show built on AWS questions: buzzers, strikes and steals. Teams formed on the day and raced to guess the most popular answers.',
    tags: ['Game', 'AWS', 'Teams'],
    attendees: 15, icon: 'loops', color: 'orange',
    photos: ['/event/family-feud/family-feud-3.jpg', '/event/family-feud/family-feud-2.jpg', '/event/family-feud/family-feud-1.jpg'],
  },
  {
    id: 'ai-detective',
    date: '2026-07-09', day: '09', month: 'JUL', weekday: 'THU', year: '2026',
    title: 'AI Detective: Can AI Spot Fake or Real Images?',
    place: 'Block 11, Murdoch University Dubai',
    summary: 'An interactive session led by Mrs Anitha on how AI-generated images are made and how to spot them, with a live AWS-powered demo.',
    tags: ['AI', 'Image forensics', 'Live demo'],
    attendees: 21, icon: 'prism', color: 'purple',
    photos: ['/event/ai-detective/ai-detective-3.jpg', '/event/ai-detective/ai-detective-1.jpg', '/event/ai-detective/ai-detective-2.jpg'],
  },
  {
    id: 'laptops-to-cloud',
    date: '2026-06-09', day: '09', month: 'JUN', weekday: 'TUE', year: '2026',
    title: 'From Laptops to the Cloud',
    place: 'Room 105 & online (hybrid)',
    summary: 'A hands-on workshop: we built a network from the devices in the room, hit the limits of local hosting, then launched EC2 instances in an AWS Skill Builder lab and earned a certificate.',
    tags: ['Workshop', 'Amazon EC2', 'Skill Builder'],
    attendees: 36, icon: 'connect', color: 'blue',
    photos: ['/event/laptops-to-cloud/laptops-to-cloud-4.jpg', '/event/laptops-to-cloud/laptops-to-cloud-1.jpg', '/event/laptops-to-cloud/laptops-to-cloud-2.jpg', '/event/laptops-to-cloud/laptops-to-cloud-3.jpg'],
  },
  {
    id: 'ctf',
    date: '2026-06-03', day: '03', month: 'JUN', weekday: 'WED', year: '2026',
    time: '2:30 – 6:00 PM',
    title: 'Capture the Flag (CTF) Competition with Exploit3rs',
    place: 'Room 106, Murdoch University Dubai',
    summary: 'A live team hackathon with Exploit3rs Cyber Security Academy on their Hacking Dungeon platform. Teams of three solved web security, cryptography, forensics, OSINT, network and reverse engineering challenges for a 1,000 AED prize pool.',
    tags: ['CTF', 'Cybersecurity', 'Exploit3rs', '1,000 AED prizes'],
    attendees: 21, icon: 'mirror', color: 'pink',
    photos: ['/event/ctf/ctf-7.jpg', '/event/ctf/ctf-1.jpg', '/event/ctf/ctf-2.jpg', '/event/ctf/ctf-3.jpg', '/event/ctf/ctf-4.jpg', '/event/ctf/ctf-5.jpg', '/event/ctf/ctf-6.jpg'],
    reel: 'https://www.instagram.com/reel/DZcJad5sIXL/',
    partner: { name: 'Exploit3rs event page', url: 'https://www.exploit3rs.ae/events/murdoch-university' },
  },
  {
    id: 'launch-day',
    date: '2026-05-14', day: '14', month: 'MAY', weekday: 'THU', year: '2026',
    title: 'AWS SBG Launch Day',
    place: 'Touchdown 118, Murdoch University Dubai',
    summary: 'Our official launch: a pop-up booth with snacks, e-passport setup, avatar sketching, tech trivia and a photo booth. The first builders joined the group.',
    tags: ['Launch', 'Networking', 'E-passport'],
    attendees: 18, icon: 'spark', color: 'green',
    photos: ['/event/event1/web/launch-1.jpg', '/event/event1/web/launch-2.jpg', '/event/event1/web/launch-3.jpg', '/event/event1/web/launch-4.jpg'],
    reel: 'https://www.instagram.com/murdochdubaislt/reel/DYXDZeDsXML/',
  },
]

export const STATS = [
  { value: '89', label: 'Members on Meetup' },
  { value: String(PAST_EVENTS.length), label: 'Events run' },
  { value: String(PAST_EVENTS.reduce((n, e) => n + e.attendees, 0)), label: 'Event attendees' },
  { value: '4.8', label: 'Meetup rating' },
]
