import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Bell,
  Bot,
  Compass,
  Cpu,
  Gamepad2,
  Home,
  Menu,
  MessageSquare,
  Search,
  Sparkles,
  User,
  Users,
  X,
  Zap,
} from 'lucide-react';
import type { CamporaEvent, NavSection, UserProfile } from '../types/campora';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenSearch: () => void;
  onOpenEvent: (eventId: string) => void;
  unreadCount: number;
  events: CamporaEvent[];
  user: UserProfile;
}

const PRIMARY_NAV: { id: NavSection; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'discover', label: 'Events', icon: Compass },
  { id: 'tech-clubs', label: 'Clubs & E-Cell', icon: Cpu },
  { id: 'communities', label: 'MAC & Social', icon: Users },
  { id: 'gaming-sports', label: 'Gaming & Sports', icon: Gamepad2 },
  { id: 'festivals', label: 'Nakshatra & Fest', icon: Sparkles },
  { id: 'chat', label: 'Campus Chat', icon: MessageSquare },
  { id: 'club-leader', label: 'Apply Club', icon: Award },
  { id: 'assistant', label: 'AI Voice', icon: Bot },
];

export function Navbar({
  activeSection,
  onNavigate,
  onOpenSearch,
  onOpenEvent,
  unreadCount,
  events,
  user,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const initials = user.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const tickerEvents = events.filter((e) => !e.isPastEvent).slice(0, 8);

  return (
    <div className="sticky top-0 z-40">
      {/* Top Upcoming Competition & Event Notification Bar */}
      <div className="bg-gradient-to-r from-[#635BFF]/25 via-[#0B0C18] to-[#42D9E8]/20 border-b border-white/10 px-4 py-1.5">
        <div className="max-w-7xl mx-auto flex items-center gap-3 overflow-x-auto no-scrollbar">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#635BFF]/25 border border-[#42D9E8]/40 text-[10px] font-mono font-bold text-[#42D9E8] shrink-0">
            <Zap className="w-3 h-3 fill-current" />
            UPCOMING EVENTS &amp; COMPETITIONS
          </span>
          <div className="flex items-center gap-2 overflow-x-auto">
            {tickerEvents.map((evt) => (
              <button
                key={evt.id}
                type="button"
                onClick={() => onOpenEvent(evt.id)}
                className="px-2.5 py-0.5 rounded-lg bg-white/[0.05] hover:bg-[#635BFF]/35 border border-white/10 text-[11px] text-slate-200 whitespace-nowrap transition cursor-pointer shrink-0"
              >
                <span className="text-[#42D9E8] font-mono mr-1">[{evt.category}]</span>
                {evt.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <header className="bg-[#05050B]/90 backdrop-blur-2xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Official MITVERSE Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer group"
          >
            <img
              src="/logos/mitverse-symbol.png"
              alt="MITVERSE logo"
              className="w-9 h-9 object-contain drop-shadow-[0_0_12px_rgba(99,91,255,0.55)] group-hover:scale-105 transition-transform"
            />
            <div>
              <div className="font-editorial font-extrabold text-base tracking-wide bg-gradient-to-r from-white via-indigo-100 to-[#42D9E8] bg-clip-text text-transparent leading-none">
                MITVERSE
              </div>
              <div className="text-[10px] font-mono text-[#42D9E8]/80 mt-0.5">Campus Hub</div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden 2xl:flex items-center gap-0.5 bg-white/[0.04] border border-white/10 rounded-2xl p-1"
          >
            {PRIMARY_NAV.map((item) => {
              const active = activeSection === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative px-2.5 py-1.5 rounded-xl text-[11px] font-semibold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#42D9E8]/90 border border-[#42D9E8]/40 shadow-md"
                    />
                  )}
                  <Icon className="relative w-3.5 h-3.5" />
                  <span className="relative">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Compact Desktop Nav Strip (xl to 2xl) */}
          <nav
            aria-label="Compact navigation"
            className="hidden lg:flex 2xl:hidden items-center gap-1 overflow-x-auto bg-white/[0.04] border border-white/10 rounded-2xl p-1 max-w-2xl"
          >
            {PRIMARY_NAV.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#635BFF] to-[#42D9E8] text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('chat')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                activeSection === 'chat'
                  ? 'bg-indigo-600 border-indigo-400 text-white'
                  : 'bg-indigo-500/15 hover:bg-indigo-500/30 border-indigo-400/30 text-indigo-200'
              }`}
              title="Open Campus Chat (Discord)"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat</span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.10] border border-white/10 text-xs font-semibold text-slate-300 transition cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-violet-400" />
              <span className="hidden md:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('notifications')}
              aria-label="Notifications"
              className={`relative p-2 rounded-xl border transition cursor-pointer ${
                activeSection === 'notifications'
                  ? 'bg-violet-600/30 border-violet-400 text-white'
                  : 'bg-white/[0.05] hover:bg-white/[0.10] border-white/10 text-slate-300'
              }`}
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-orange-500 text-[10px] font-mono font-bold text-white flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border transition cursor-pointer ${
                activeSection === 'profile'
                  ? 'bg-violet-600/30 border-violet-400'
                  : 'bg-white/[0.05] hover:bg-white/[0.10] border-white/10'
              }`}
              title="Login & Profile"
            >
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-orange-500 text-white text-[11px] font-bold flex items-center justify-center">
                {initials || <User className="w-3.5 h-3.5" />}
              </span>
              <span className="hidden sm:inline text-xs font-semibold text-slate-200 max-w-[84px] truncate">
                {user.isDemoAuthenticated ? user.name : 'Sign In'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200 cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-white/10 bg-[#0A0A14]"
            >
              <div className="px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {PRIMARY_NAV.map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onNavigate(item.id);
                        setMobileOpen(false);
                      }}
                      className={`px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border transition cursor-pointer ${
                        active
                          ? 'bg-violet-600/30 border-violet-400/50 text-white'
                          : 'bg-white/[0.03] border-white/10 text-slate-300'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 text-violet-400" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
