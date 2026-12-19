import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCheck, Sparkles } from 'lucide-react';
import type { NavSection, NotificationCategory, NotificationItem } from '../types/campora';

interface NotificationsPageProps {
  notifications: NotificationItem[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onNavigate: (section: NavSection) => void;
  onOpenEvent: (eventId: string) => void;
}

const CATEGORIES: ('All' | NotificationCategory)[] = [
  'All',
  'Announcement',
  'Reminder',
  'Recruitment',
  'Schedule',
  'Festival',
  'Recommendation',
];

export function NotificationsPage({
  notifications,
  onMarkRead,
  onMarkAllRead,
  onNavigate,
  onOpenEvent,
}: NotificationsPageProps) {
  const [filter, setFilter] = useState<'All' | NotificationCategory>('All');
  const unreadCount = notifications.filter((n) => !n.read).length;

  const visible = notifications.filter((n) => filter === 'All' || n.category === filter);

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div className="space-y-1">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-400">
            Campus Updates
          </span>
          <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-white">
            Notification Center
          </h1>
          <p className="text-xs text-slate-400">
            {unreadCount} unread update(s) across MIT AOE clubs, festivals, and recommendations.
          </p>
        </div>

        <button
          type="button"
          onClick={onMarkAllRead}
          disabled={unreadCount === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-violet-600 disabled:opacity-40 border border-white/15 text-xs font-bold text-white transition cursor-pointer"
        >
          <CheckCheck className="w-4 h-4 text-emerald-400" />
          Mark All as Read
        </button>
      </motion.div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              filter === cat
                ? 'bg-violet-600 border-violet-400 text-white'
                : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {visible.length === 0 ? (
          <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-10 text-center text-xs text-slate-400">
            No notifications under {filter}.
          </div>
        ) : (
          visible.map((n, idx) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className={`rounded-2xl p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition ${
                n.read
                  ? 'bg-white/[0.02] border-white/10 opacity-80'
                  : 'bg-gradient-to-r from-violet-950/40 to-[#0E0E1A] border-violet-400/40'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  {!n.read && <span className="w-2 h-2 rounded-full bg-orange-400" />}
                  <span className="px-2.5 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-[10px] font-mono font-bold text-violet-300">
                    {n.category}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">{n.timestamp}</span>
                </div>
                <h2 className="font-display text-base font-bold text-white flex items-center gap-2">
                  <Bell className="w-4 h-4 text-orange-400 shrink-0" />
                  {n.title}
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">{n.body}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!n.read && (
                  <button
                    type="button"
                    onClick={() => onMarkRead(n.id)}
                    className="px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.10] border border-white/10 text-xs font-semibold text-slate-300 cursor-pointer"
                  >
                    Mark Read
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onMarkRead(n.id);
                    if (n.eventId) onOpenEvent(n.eventId);
                    else onNavigate(n.targetSection);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Open
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
