import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, Search, Sparkles, X } from 'lucide-react';
import type { CamporaEvent, ClubProfile, NavSection } from '../types/campora';
import { ClubAvatar } from './ClubAvatar';

interface GlobalSearchModalProps {
  open: boolean;
  events: CamporaEvent[];
  clubs: ClubProfile[];
  onClose: () => void;
  onSelectEvent: (eventId: string) => void;
  onSelectClub: (clubId: string, kind: 'tech' | 'community') => void;
  onNavigate: (section: NavSection) => void;
}

export function GlobalSearchModal({
  open,
  events,
  clubs,
  onClose,
  onSelectEvent,
  onSelectClub,
  onNavigate,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedEvents = events
    .filter(
      (e) =>
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.clubName.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q)
    )
    .slice(0, 5);

  const matchedClubs = clubs
    .filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.focusAreas.some((f) => f.toLowerCase().includes(q))
    )
    .slice(0, 4);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center p-4 pt-20"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -12 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl rounded-3xl bg-[#0D0D18] border border-white/15 shadow-2xl overflow-hidden"
        >
          <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
            <Search className="w-5 h-5 text-violet-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search MIT AOE events, GirlScript, GDG, GFG, Nakshatra, NSS..."
              className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-5 max-h-[62vh] overflow-y-auto">
            {matchedEvents.length === 0 && matchedClubs.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <div className="text-sm font-semibold text-white">No matches found for "{query}"</div>
                <p className="text-xs text-slate-400">
                  Try searching "Hackathon", "GirlScript", "GDG", "GFG", "Nakshatra", or ask STEAVE/ALEX.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('assistant');
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-semibold cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Ask AI Assistant
                </button>
              </div>
            ) : (
              <>
                {matchedClubs.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Clubs &amp; Communities
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {matchedClubs.map((club) => (
                        <button
                          key={club.id}
                          type="button"
                          onClick={() => {
                            onSelectClub(club.id, club.kind);
                            onClose();
                          }}
                          className="p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center gap-3 text-left transition cursor-pointer"
                        >
                          <ClubAvatar club={club} size="sm" />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-white truncate">{club.name}</div>
                            <div className="text-[11px] text-slate-400 truncate">{club.tagline}</div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {matchedEvents.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Events &amp; Festivals (Sample Concepts)
                    </div>
                    <div className="space-y-1.5">
                      {matchedEvents.map((evt) => (
                        <button
                          key={evt.id}
                          type="button"
                          onClick={() => {
                            onSelectEvent(evt.id);
                            onClose();
                          }}
                          className="w-full p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between gap-3 text-left transition cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Calendar className="w-4 h-4 text-orange-400 shrink-0" />
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-white truncate">{evt.title}</div>
                              <div className="text-[11px] text-slate-400 truncate">
                                {evt.clubName} • {evt.category}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
