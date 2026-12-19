import { INITIAL_EVENTS } from '../data/events';
import { INITIAL_CHAT_MESSAGES } from '../data/mitaoeWorld';
import { INITIAL_NOTIFICATIONS } from '../data/notifications';
import type {
  CamporaEvent,
  ChatRoomMessage,
  ClubApplication,
  NotificationItem,
  UserProfile,
} from '../types/campora';

const STORAGE_KEYS = {
  user: 'mitverse_user_v1',
  interested: 'mitverse_interested_v1',
  registered: 'mitverse_registered_v1',
  followedClubs: 'mitverse_followed_clubs_v1',
  appliedRoles: 'mitverse_applied_roles_v1',
  readNotifications: 'mitverse_read_notifs_v1',
  clubApps: 'mitverse_club_apps_v1',
  chatMessages: 'mitverse_chat_messages_v1',
};

export const DEFAULT_USER: UserProfile = {
  name: 'Student Explorer',
  prn: 'PRN2026MIT001',
  email: 'student@mitaoe.ac.in',
  branch: 'Computer Engineering',
  year: 'Second Year (SY B.Tech)',
  interests: ['Artificial Intelligence', 'Gaming & Esports', 'Hackathons', 'Music & Cultural'],
  isDemoAuthenticated: false,
};

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

export const camporaStore = {
  getUser(): UserProfile {
    return safeReadJson<UserProfile>(STORAGE_KEYS.user, DEFAULT_USER);
  },
  saveUser(user: UserProfile): void {
    safeWriteJson(STORAGE_KEYS.user, user);
  },

  getInterestedIds(): string[] {
    return safeReadJson<string[]>(STORAGE_KEYS.interested, ['evt-nakshatra-main', 'evt-gs-ai-hack']);
  },
  saveInterestedIds(ids: string[]): void {
    safeWriteJson(STORAGE_KEYS.interested, ids);
  },

  getRegisteredIds(): string[] {
    return safeReadJson<string[]>(STORAGE_KEYS.registered, []);
  },
  saveRegisteredIds(ids: string[]): void {
    safeWriteJson(STORAGE_KEYS.registered, ids);
  },

  getFollowedClubs(): string[] {
    return safeReadJson<string[]>(STORAGE_KEYS.followedClubs, ['girlscript', 'gfg']);
  },
  saveFollowedClubs(ids: string[]): void {
    safeWriteJson(STORAGE_KEYS.followedClubs, ids);
  },

  getAppliedRoles(): string[] {
    return safeReadJson<string[]>(STORAGE_KEYS.appliedRoles, []);
  },
  saveAppliedRoles(ids: string[]): void {
    safeWriteJson(STORAGE_KEYS.appliedRoles, ids);
  },

  getClubApplications(): ClubApplication[] {
    return safeReadJson<ClubApplication[]>(STORAGE_KEYS.clubApps, [
      {
        id: 'app-sample-1',
        clubName: 'MITVERSE Robotics & IoT Circle',
        applicantName: 'Aarav Patil (Demo Example)',
        prn: 'PRN2026MIT042',
        category: 'Tech Club',
        preferredBlock: 'A',
        vision: 'Weekly embedded hardware & sensor prototyping jams in campus hardware labs.',
        instagramHandle: '@mitaoe_robotics_demo',
        submittedAt: 'Sample Concept Entry',
      },
    ]);
  },
  saveClubApplications(apps: ClubApplication[]): void {
    safeWriteJson(STORAGE_KEYS.clubApps, apps);
  },

  getChatMessages(): ChatRoomMessage[] {
    return safeReadJson<ChatRoomMessage[]>(STORAGE_KEYS.chatMessages, INITIAL_CHAT_MESSAGES);
  },
  saveChatMessages(msgs: ChatRoomMessage[]): void {
    safeWriteJson(STORAGE_KEYS.chatMessages, msgs);
  },

  getNotifications(): NotificationItem[] {
    const readIds = new Set(safeReadJson<string[]>(STORAGE_KEYS.readNotifications, []));
    return INITIAL_NOTIFICATIONS.map((n) => ({
      ...n,
      read: n.read || readIds.has(n.id),
    }));
  },
  saveReadNotificationIds(ids: string[]): void {
    safeWriteJson(STORAGE_KEYS.readNotifications, ids);
  },

  getHydratedEvents(interestedIds: string[], registeredIds: string[]): CamporaEvent[] {
    const intSet = new Set(interestedIds);
    const regSet = new Set(registeredIds);
    return INITIAL_EVENTS.map((e) => ({
      ...e,
      interestedCount: e.interestedCount + (intSet.has(e.id) ? 1 : 0),
      registeredCount: e.registeredCount + (regSet.has(e.id) ? 1 : 0),
    }));
  },
};
