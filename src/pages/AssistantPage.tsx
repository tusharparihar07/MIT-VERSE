import { motion } from 'framer-motion';
import { Bot, Sparkles } from 'lucide-react';
import { AssistantPanel } from '../components/AssistantPanel';
import type { CamporaEvent, ClubProfile, NavSection, NotificationItem, UserProfile } from '../types/campora';

interface AssistantPageProps {
  events: CamporaEvent[];
  clubs: ClubProfile[];
  notifications: NotificationItem[];
  user: UserProfile;
  onUpdateUserInterests?: (interests: string[], branch?: string) => void;
  onNavigate: (section: NavSection, extra?: { clubId?: string; filterCategory?: string }) => void;
  onOpenEvent: (eventId: string) => void;
}

export function AssistantPage({
  events,
  clubs,
  notifications,
  user,
  onUpdateUserInterests,
  onNavigate,
  onOpenEvent,
}: AssistantPageProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-400">
            <Bot className="w-4 h-4" />
            Dual Conversational Campus AI
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-white">
            Meet STEAVE &amp; ALEX
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Ask either assistant to discover MIT AOE clubs, filter technical workshops, check unread notifications, or jump directly to any campus section.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-300">
          <Sparkles className="w-3.5 h-3.5 text-orange-400" />
          Honest Voice + Text Fallback
        </div>
      </motion.div>

      <AssistantPanel
        events={events}
        clubs={clubs}
        notifications={notifications}
        user={user}
        onUpdateUserInterests={onUpdateUserInterests}
        onNavigate={onNavigate}
        onOpenEvent={onOpenEvent}
      />
    </div>
  );
}
