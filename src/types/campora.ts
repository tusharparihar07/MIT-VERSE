export type NavSection =
  | 'home'
  | 'discover'
  | 'tech-clubs'
  | 'communities'
  | 'gaming-sports'
  | 'festivals'
  | 'club-leader'
  | 'chat'
  | 'notifications'
  | 'assistant'
  | 'profile';

export type TechCategory =
  | 'Hackathons'
  | 'Coding competitions'
  | 'Workshops'
  | 'Web development'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Cloud and DevOps'
  | 'App development'
  | 'UI/UX design'
  | 'Cybersecurity'
  | 'Technical talks'
  | 'Recruitment drives'
  | 'Guest Lectures';

export type EventDomain = 'tech' | 'community' | 'festival' | 'party' | 'gaming' | 'sports';

export type CampusBlockId = 'E' | 'A' | 'D' | 'H';

export interface CampusBlock {
  id: CampusBlockId;
  name: string;
  subtitle: string;
  facilities: string[];
  accentFrom: string;
  accentTo: string;
  highlightEvents: string;
}

export interface EventScheduleStep {
  time: string;
  label: string;
}

export interface CamporaEvent {
  id: string;
  title: string;
  clubId: string;
  clubName: string;
  domain: EventDomain;
  category: TechCategory | 'Community' | 'Cultural Festival' | 'Party Night' | 'Esports' | 'Gaming Arena' | 'Sports';
  blockId: CampusBlockId;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  isSampleConcept: boolean;
  isPastEvent?: boolean;
  featured?: boolean;
  trending?: boolean;
  recent?: boolean;
  thisWeek?: boolean;
  shortDesc: string;
  fullDesc: string;
  eligibility: string;
  registrationInfo: string;
  coverGradient: string;
  coverPattern: 'grid' | 'waves' | 'orbs' | 'sparks';
  posterPath?: string;
  interestedCount: number;
  registeredCount: number;
  capacity: number;
  schedule: EventScheduleStep[];
  relatedIds: string[];
}

export interface GuestLecture {
  id: string;
  title: string;
  speaker: string;
  role: string;
  clubId: string;
  blockId: CampusBlockId;
  topic: string;
  format: string;
}

export interface ClubProfile {
  id: string;
  name: string;
  shortName: string;
  kind: 'tech' | 'community';
  blockId: CampusBlockId;
  tagline: string;
  logoPath?: string;
  monogram?: string;
  accentFrom: string;
  accentTo: string;
  accentText: string;
  instagramUrl?: string;
  instagramHandle?: string;
  description: string;
  focusAreas: string[];
  recruitmentNote: string;
  openRoles: string[];
  pastHighlights: string[];
  pastEvents: { title: string; term: string; summary: string }[];
  guestLectures: GuestLecture[];
  announcements: string[];
  galleryCaptions: { title: string; gradient: string; imagePath?: string }[];
  verifiedNote: string;
}

export interface ClubApplication {
  id: string;
  clubName: string;
  applicantName: string;
  prn: string;
  category: 'Tech Club' | 'Gaming / Esports' | 'Cultural / Music / Dance' | 'Social Community' | 'Sports';
  preferredBlock: CampusBlockId;
  vision: string;
  instagramHandle?: string;
  submittedAt: string;
}

export interface ChatRoomMessage {
  id: string;
  channel: string;
  author: string;
  badge: string;
  text: string;
  timestamp: string;
  reactions: Record<string, number>;
}

export type NotificationCategory =
  | 'Announcement'
  | 'Reminder'
  | 'Recruitment'
  | 'Schedule'
  | 'Festival'
  | 'Recommendation'
  | 'Esports'
  | 'Sports';

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  category: NotificationCategory;
  timestamp: string;
  read: boolean;
  targetSection: NavSection;
  eventId?: string;
}

export interface UserProfile {
  name: string;
  prn: string;
  email: string;
  branch: string;
  year: string;
  interests: string[];
  isDemoAuthenticated: boolean;
}

export type AssistantPersona = 'steave' | 'alex';

export interface ChatMessage {
  id: string;
  sender: 'user' | AssistantPersona;
  text: string;
  timestamp: string;
  action?: {
    label: string;
    section: NavSection;
    filterCategory?: string;
    clubId?: string;
  };
}
