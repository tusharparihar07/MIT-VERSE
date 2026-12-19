import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Bot, X } from 'lucide-react';
import { AssistantPanel } from './components/AssistantPanel';
import { EventDetailModal } from './components/EventDetailModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { IntroSplash } from './components/IntroSplash';
import { Navbar } from './components/Navbar';
import TechLinesBackground from './components/TechLinesBackground';
import { CLUBS } from './data/clubs';
import { AssistantPage } from './pages/AssistantPage';
import { ClubLeaderPage } from './pages/ClubLeaderPage';
import { ClubsPage } from './pages/ClubsPage';
import { DiscordChatPage } from './pages/DiscordChatPage';
import { DiscoverEventsPage } from './pages/DiscoverEventsPage';
import { FestivalsPage } from './pages/FestivalsPage';
import { GamingSportsPage } from './pages/GamingSportsPage';
import { HomePage } from './pages/HomePage';
import { NotificationsPage } from './pages/NotificationsPage';
import { ProfilePage } from './pages/ProfilePage';
import { camporaStore } from './services/camporaStore';
import type {
  ChatRoomMessage,
  ClubApplication,
  NavSection,
  NotificationItem,
  UserProfile,
} from './types/campora';

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [section, setSection] = useState<NavSection>('home');
  const [selectedClubId, setSelectedClubId] = useState<string | null>(null);
  const [discoverCategory, setDiscoverCategory] = useState<string>('All');
  const [modalEventId, setModalEventId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [floatingAssistantOpen, setFloatingAssistantOpen] = useState(false);

  const [user, setUser] = useState<UserProfile>(() => camporaStore.getUser());
  const [interestedIds, setInterestedIds] = useState<string[]>(() => camporaStore.getInterestedIds());
  const [registeredIds, setRegisteredIds] = useState<string[]>(() => camporaStore.getRegisteredIds());
  const [followedClubs, setFollowedClubs] = useState<string[]>(() => camporaStore.getFollowedClubs());
  const [appliedRoles, setAppliedRoles] = useState<string[]>(() => camporaStore.getAppliedRoles());
  const [clubApps, setClubApps] = useState<ClubApplication[]>(() => camporaStore.getClubApplications());
  const [chatMessages, setChatMessages] = useState<ChatRoomMessage[]>(() => camporaStore.getChatMessages());
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => camporaStore.getNotifications());
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const events = camporaStore.getHydratedEvents(interestedIds, registeredIds);
  const modalEvent = modalEventId ? events.find((e) => e.id === modalEventId) || null : null;
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');
      if (e.key === '/' && !inInput && user.isDemoAuthenticated) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setModalEventId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [user.isDemoAuthenticated]);

  function flashToast(msg: string) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg((cur) => (cur === msg ? null : cur)), 3200);
  }

  function handleNavigate(target: NavSection, extra?: { clubId?: string; filterCategory?: string }) {
    setSection(target);
    if (extra?.clubId) setSelectedClubId(extra.clubId);
    else if (target !== 'tech-clubs' && target !== 'communities') setSelectedClubId(null);
    if (extra?.filterCategory) setDiscoverCategory(extra.filterCategory);
    setFloatingAssistantOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleToggleInterest(eventId: string) {
    const exists = interestedIds.includes(eventId);
    const next = exists ? interestedIds.filter((id) => id !== eventId) : [...interestedIds, eventId];
    setInterestedIds(next);
    camporaStore.saveInterestedIds(next);
    const evt = events.find((e) => e.id === eventId);
    flashToast(exists ? `Removed interest in "${evt?.title}"` : `Marked Interested in "${evt?.title}"`);
  }

  function handleToggleRegister(eventId: string) {
    const exists = registeredIds.includes(eventId);
    const next = exists ? registeredIds.filter((id) => id !== eventId) : [...registeredIds, eventId];
    setRegisteredIds(next);
    camporaStore.saveRegisteredIds(next);
    const evt = events.find((e) => e.id === eventId);
    flashToast(
      exists
        ? `Cancelled local demo registration for "${evt?.title}"`
        : `Simulated demo registration saved for "${evt?.title}"`
    );
  }

  function handleToggleFollowClub(clubId: string) {
    const exists = followedClubs.includes(clubId);
    const next = exists ? followedClubs.filter((id) => id !== clubId) : [...followedClubs, clubId];
    setFollowedClubs(next);
    camporaStore.saveFollowedClubs(next);
    const club = CLUBS.find((c) => c.id === clubId);
    flashToast(exists ? `Unfollowed ${club?.shortName}` : `Following ${club?.shortName} (Local Demo)`);
  }

  function handleToggleRoleApply(roleKey: string) {
    const exists = appliedRoles.includes(roleKey);
    const next = exists ? appliedRoles.filter((k) => k !== roleKey) : [...appliedRoles, roleKey];
    setAppliedRoles(next);
    camporaStore.saveAppliedRoles(next);
    const roleName = roleKey.split('::')[1] || 'role';
    flashToast(exists ? `Withdrew demo application for ${roleName}` : `Applied (Demo) for ${roleName}`);
  }

  function handleSubmitClubApp(app: ClubApplication) {
    const next = [app, ...clubApps];
    setClubApps(next);
    camporaStore.saveClubApplications(next);
    flashToast(`Saved club proposal "${app.clubName}" locally`);
  }

  function handleSendChat(channel: string, text: string) {
    const msg: ChatRoomMessage = {
      id: 'chat-' + Date.now(),
      channel,
      author: user.isDemoAuthenticated ? user.name : 'MIT AOE Student',
      badge: user.isDemoAuthenticated ? user.prn : 'Guest Demo',
      text,
      timestamp: 'Just now',
      reactions: {},
    };
    const next = [...chatMessages, msg];
    setChatMessages(next);
    camporaStore.saveChatMessages(next);
  }

  function handleReactChat(messageId: string, emoji: string) {
    const next = chatMessages.map((m) => {
      if (m.id !== messageId) return m;
      return {
        ...m,
        reactions: { ...m.reactions, [emoji]: (m.reactions[emoji] || 0) + 1 },
      };
    });
    setChatMessages(next);
    camporaStore.saveChatMessages(next);
  }

  function handleMarkRead(id: string) {
    const next = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    setNotifications(next);
    camporaStore.saveReadNotificationIds(next.filter((n) => n.read).map((n) => n.id));
  }

  function handleMarkAllRead() {
    const next = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(next);
    camporaStore.saveReadNotificationIds(next.map((n) => n.id));
    flashToast('All notifications marked as read');
  }

  function handleSaveUser(nextUser: UserProfile) {
    const justSignedIn = nextUser.isDemoAuthenticated && !user.isDemoAuthenticated;
    setUser(nextUser);
    camporaStore.saveUser(nextUser);
    if (justSignedIn) {
      setSection('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (!nextUser.isDemoAuthenticated) {
      setFloatingAssistantOpen(false);
      setSearchOpen(false);
      setModalEventId(null);
    }
    flashToast(
      nextUser.isDemoAuthenticated
        ? `Welcome to MITVERSE, ${nextUser.name}!`
        : 'Signed out of demo session'
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <TechLinesBackground />
      <div className="relative min-h-screen flex flex-col bg-transparent text-slate-100">
        {showIntro && <IntroSplash onFinish={() => setShowIntro(false)} />}

        {!user.isDemoAuthenticated ? (
          <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 flex items-center justify-center">
            <ProfilePage
              user={user}
              events={events}
              clubs={CLUBS}
              interestedIds={interestedIds}
              registeredIds={registeredIds}
              followedClubs={followedClubs}
              onSaveUser={handleSaveUser}
              onOpenEvent={(id) => setModalEventId(id)}
              onReplayIntro={() => setShowIntro(true)}
            />
          </main>
        ) : (
          <>
            <Navbar
              activeSection={section}
              onNavigate={(s) => handleNavigate(s)}
              onOpenSearch={() => setSearchOpen(true)}
              onOpenEvent={(id) => setModalEventId(id)}
              unreadCount={unreadCount}
              events={events}
              user={user}
            />

            <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={section + (selectedClubId || '')}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {section === 'home' && (
                <HomePage
                  events={events}
                  clubs={CLUBS}
                  user={user}
                  interestedIds={interestedIds}
                  registeredIds={registeredIds}
                  onNavigate={handleNavigate}
                  onOpenEvent={(id) => setModalEventId(id)}
                  onToggleInterest={handleToggleInterest}
                />
              )}

              {section === 'discover' && (
                <DiscoverEventsPage
                  events={events}
                  initialCategory={discoverCategory}
                  interestedIds={interestedIds}
                  registeredIds={registeredIds}
                  onOpenEvent={(id) => setModalEventId(id)}
                  onToggleInterest={handleToggleInterest}
                />
              )}

              {section === 'tech-clubs' && (
                <ClubsPage
                  kind="tech"
                  clubs={CLUBS}
                  events={events}
                  selectedClubId={selectedClubId}
                  followedClubs={followedClubs}
                  appliedRoles={appliedRoles}
                  interestedIds={interestedIds}
                  registeredIds={registeredIds}
                  onSelectClub={setSelectedClubId}
                  onToggleFollow={handleToggleFollowClub}
                  onToggleRoleApply={handleToggleRoleApply}
                  onOpenEvent={(id) => setModalEventId(id)}
                  onToggleInterest={handleToggleInterest}
                />
              )}

              {section === 'communities' && (
                <ClubsPage
                  kind="community"
                  clubs={CLUBS}
                  events={events}
                  selectedClubId={selectedClubId}
                  followedClubs={followedClubs}
                  appliedRoles={appliedRoles}
                  interestedIds={interestedIds}
                  registeredIds={registeredIds}
                  onSelectClub={setSelectedClubId}
                  onToggleFollow={handleToggleFollowClub}
                  onToggleRoleApply={handleToggleRoleApply}
                  onOpenEvent={(id) => setModalEventId(id)}
                  onToggleInterest={handleToggleInterest}
                />
              )}

              {section === 'gaming-sports' && (
                <GamingSportsPage
                  events={events}
                  interestedIds={interestedIds}
                  registeredIds={registeredIds}
                  onOpenEvent={(id) => setModalEventId(id)}
                  onToggleInterest={handleToggleInterest}
                />
              )}

              {section === 'festivals' && (
                <FestivalsPage
                  events={events}
                  interestedIds={interestedIds}
                  registeredIds={registeredIds}
                  onOpenEvent={(id) => setModalEventId(id)}
                  onToggleInterest={handleToggleInterest}
                />
              )}

              {section === 'club-leader' && (
                <ClubLeaderPage
                  clubs={CLUBS}
                  applications={clubApps}
                  appliedRoles={appliedRoles}
                  user={user}
                  onSubmitApplication={handleSubmitClubApp}
                  onToggleRoleApply={handleToggleRoleApply}
                />
              )}

              {section === 'chat' && (
                <DiscordChatPage
                  messages={chatMessages}
                  user={user}
                  onSendMessage={handleSendChat}
                  onReact={handleReactChat}
                />
              )}

              {section === 'notifications' && (
                <NotificationsPage
                  notifications={notifications}
                  onMarkRead={handleMarkRead}
                  onMarkAllRead={handleMarkAllRead}
                  onNavigate={(s) => handleNavigate(s)}
                  onOpenEvent={(id) => setModalEventId(id)}
                />
              )}

              {section === 'assistant' && (
                <AssistantPage
                  events={events}
                  clubs={CLUBS}
                  notifications={notifications}
                  user={user}
                  onUpdateUserInterests={(interests, branch) =>
                    handleSaveUser({
                      ...user,
                      interests,
                      branch: branch || user.branch,
                    })
                  }
                  onNavigate={handleNavigate}
                  onOpenEvent={(id) => setModalEventId(id)}
                />
              )}

              {section === 'profile' && (
                <ProfilePage
                  user={user}
                  events={events}
                  clubs={CLUBS}
                  interestedIds={interestedIds}
                  registeredIds={registeredIds}
                  followedClubs={followedClubs}
                  onSaveUser={handleSaveUser}
                  onOpenEvent={(id) => setModalEventId(id)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="relative z-10 border-t border-white/10 bg-black/30 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <img src="/logos/mitverse-symbol.png" alt="MITVERSE" className="w-4 h-4 object-contain" />
              <strong className="font-editorial text-slate-200">MITVERSE</strong> • Discover · Connect · Experience
            </div>
            <div>Competition Demo Prototype • LocalStorage Data Only</div>
          </div>
        </footer>

        {/* Persistent Floating STEAVE & ALEX ChatGPT-Style Voice AI */}
        {section !== 'assistant' && (
          <div className="fixed bottom-5 right-5 z-40">
            <AnimatePresence>
              {floatingAssistantOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 16 }}
                  className="mb-3 w-[360px] sm:w-[420px]"
                >
                  <AssistantPanel
                    compact
                    events={events}
                    clubs={CLUBS}
                    notifications={notifications}
                    user={user}
                    onUpdateUserInterests={(interests, branch) =>
                      handleSaveUser({
                        ...user,
                        interests,
                        branch: branch || user.branch,
                      })
                    }
                    onNavigate={handleNavigate}
                    onOpenEvent={(id) => setModalEventId(id)}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => setFloatingAssistantOpen((v) => !v)}
              className="ml-auto flex items-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#635BFF] to-[#42D9E8] text-slate-950 text-xs font-extrabold shadow-2xl shadow-[#635BFF]/40 border border-white/25 cursor-pointer"
            >
              {floatingAssistantOpen ? (
                <>
                  <X className="w-4 h-4" />
                  Close AI
                </>
              ) : (
                <>
                  <Bot className="w-4 h-4" />
                  Ask STEAVE &amp; ALEX
                </>
              )}
            </motion.button>
          </div>
        )}

        <EventDetailModal
          event={modalEvent}
          allEvents={events}
          interestedIds={interestedIds}
          registeredIds={registeredIds}
          onClose={() => setModalEventId(null)}
          onSelectEvent={(id) => setModalEventId(id)}
          onToggleInterest={handleToggleInterest}
          onToggleRegister={handleToggleRegister}
        />

        <GlobalSearchModal
          open={searchOpen}
          events={events}
          clubs={CLUBS}
          onClose={() => setSearchOpen(false)}
          onSelectEvent={(id) => setModalEventId(id)}
          onSelectClub={(clubId, kind) =>
            handleNavigate(kind === 'tech' ? 'tech-clubs' : 'communities', { clubId })
          }
          onNavigate={(s) => handleNavigate(s)}
        />
          </>
        )}

        <AnimatePresence>
          {toastMsg && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-5 left-5 z-50 px-4 py-3 rounded-2xl bg-[#111120] border border-violet-400/40 text-xs font-semibold text-white shadow-2xl"
            >
              {toastMsg}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
