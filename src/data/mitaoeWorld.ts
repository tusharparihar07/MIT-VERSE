import type { CampusBlock, ChatRoomMessage } from '../types/campora';

export const CAMPUS_BLOCKS: CampusBlock[] = [
  {
    id: 'E',
    name: 'Block E — Computer Engineering Hub',
    subtitle: 'Computers, AI Labs, Coding Arenas & Tech Chapters',
    facilities: [
      'High-Spec Computer Labs',
      'Hackathon & Coding Sprint Rooms',
      'GirlScript, GDG & GFG Workshop Bays',
      'Esports LAN / Gaming Setup Zones (Concept)',
    ],
    accentFrom: '#7C3AED',
    accentTo: '#3B82F6',
    highlightEvents: 'Hackathons, DSA Contests, AI/ML & Esports LAN Concepts',
  },
  {
    id: 'A',
    name: 'Block A — Engineering Labs & Aero Bay',
    subtitle: 'Hardware, Electronics, Aeromodelling & Applied Labs',
    facilities: [
      'Core Engineering & IoT Labs',
      'MITAOE Aero Fabrication Workspace',
      'Drone Telemetry & Prototyping Tables',
      'Hands-On Hardware Testing Stations',
    ],
    accentFrom: '#06B6D4',
    accentTo: '#10B981',
    highlightEvents: 'MITAOE Aero Builds, Hardware Workshops & Guest Demos',
  },
  {
    id: 'D',
    name: 'Block D — Classes, Central Library & Halls',
    subtitle: 'Lecture Rooms, Knowledge Library & Seminar Stages',
    facilities: [
      'Academic Classrooms & Tutorial Rooms',
      'Central Library & Quiet Reading Zones',
      'Guest Lecture & Seminar Auditoriums',
      'Club Recruitment Orientation Desks',
    ],
    accentFrom: '#F59E0B',
    accentTo: '#EC4899',
    highlightEvents: 'Guest Lectures, Recruitment Drives & UI/UX Jams',
  },
  {
    id: 'H',
    name: 'Block H — Hostel, Cultural & Sports Hub',
    subtitle: 'Hostel Zone, Outdoor Grounds, Parties & Cultural Prep',
    facilities: [
      'Cricket, Football, Hockey & Basketball Grounds',
      'Cultural & Festival Rehearsal Spaces',
      'NSS & Kartavya Community Desks',
      'Evening Party & Acoustic Amphitheater Access',
    ],
    accentFrom: '#F97316',
    accentTo: '#EF4444',
    highlightEvents: 'Sports Leagues, Nakshatra, Ganesh Chaturthi, Diwali, Holi & Parties',
  },
];

export const DISCORD_CHANNELS = [
  { id: 'general-mitaoe', name: 'general-mitaoe', desc: 'Open student lounge for all MIT AOE branches & years' },
  { id: 'tech-and-coding', name: 'tech-and-coding', desc: 'GirlScript, GDG, GFG, hackathons & guest lectures' },
  { id: 'gaming-lfg', name: 'gaming-lfg', desc: 'Squad up for BGMI, Valorant, Minecraft, GTA V & Among Us' },
  { id: 'festivals-and-parties', name: 'festivals-and-parties', desc: 'Nakshatra, Freshers, Diwali, Holi, Garba & Ganesh Chaturthi' },
  { id: 'campus-venues', name: 'campus-venues', desc: 'Find classrooms, seminar halls, D011, D-310, labs & turf grounds' },
  { id: 'club-recruitments', name: 'club-recruitments', desc: 'Open roles, auditions & Club Leader queries' },
];

export const INITIAL_CHAT_MESSAGES: ChatRoomMessage[] = [
  {
    id: 'msg-1',
    channel: 'general-mitaoe',
    author: 'Rohan D.',
    badge: 'TY Comp',
    text: 'Welcome to MITVERSE Campus Chat! Check out the official posters inside Discover Events & Clubs.',
    timestamp: '11:42 AM',
    reactions: { '🔥': 4, '👋': 7 },
  },
  {
    id: 'msg-2',
    channel: 'tech-and-coding',
    author: 'Ananya S.',
    badge: 'GirlScript Lead (Demo)',
    text: 'Check out our Git & AI Hackathon concept under Tech Clubs — beginners from FY & SY are super welcome!',
    timestamp: '11:48 AM',
    reactions: { '🚀': 9, '💻': 5 },
  },
  {
    id: 'msg-3',
    channel: 'gaming-lfg',
    author: 'Karan P.',
    badge: 'Valorant & BGMI',
    text: 'Looking for 2 Duelists/Controllers for the Valorant 5v5 concept bracket + late-night Among Us lobby!',
    timestamp: '11:55 AM',
    reactions: { '🎮': 11, '🔥': 6 },
  },
  {
    id: 'msg-4',
    channel: 'festivals-and-parties',
    author: 'Meera K.',
    badge: 'Cultural Crew',
    text: 'Who’s hyped for Garba Night, Diwali Party, Holi Fest & Freshers’ Night concepts this term?',
    timestamp: '12:04 PM',
    reactions: { '🪔': 8, '🎉': 12 },
  },
  {
    id: 'msg-5',
    channel: 'campus-venues',
    author: 'Siddharth M.',
    badge: 'SY Aero',
    text: 'Quick reminders: SAHAJ (GirlScript × Waves) is at D011 Classroom on 18 Dec, and MAC Auditions are at D-310 at 5:00 PM!',
    timestamp: '12:10 PM',
    reactions: { '👏': 14 },
  },
];
