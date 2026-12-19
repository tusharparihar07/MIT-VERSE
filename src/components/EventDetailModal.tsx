import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, Heart, Info, MapPin, ShieldCheck, Users, X } from 'lucide-react';
import { ClubSpecialtyBackground } from './ClubSpecialtyEffects';
import { getEventVisualPath } from '../utils/eventVisuals';
import type { CamporaEvent } from '../types/campora';

interface EventDetailModalProps {
  event: CamporaEvent | null;
  allEvents: CamporaEvent[];
  interestedIds: string[];
  registeredIds: string[];
  onClose: () => void;
  onSelectEvent: (eventId: string) => void;
  onToggleInterest: (eventId: string) => void;
  onToggleRegister: (eventId: string) => void;
}

export function EventDetailModal({
  event,
  allEvents,
  interestedIds,
  registeredIds,
  onClose,
  onSelectEvent,
  onToggleInterest,
  onToggleRegister,
}: EventDetailModalProps) {
  if (!event) return null;

  const isInterested = interestedIds.includes(event.id);
  const isRegistered = registeredIds.includes(event.id);
  const related = allEvents.filter((e) => event.relatedIds.includes(e.id));
  const bannerVisual = getEventVisualPath(event);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl bg-[#0D0D18] border border-white/15 rounded-3xl overflow-hidden shadow-2xl my-8"
        >
          {/* Large Live Motion-Video Banner (Ken Burns Motion + Club Specialty Animation) */}
          <div className={`relative h-56 sm:h-64 bg-gradient-to-br ${event.coverGradient} p-6 flex flex-col justify-between overflow-hidden`}>
            <motion.img
              src={bannerVisual}
              alt={event.title}
              animate={{ scale: [1, 1.1, 1], x: [-8, 8, -8] }}
              transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <ClubSpecialtyBackground clubId={event.clubId} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D18] via-black/40 to-black/60" />
            <div className="relative flex items-start justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                  {event.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#635BFF]/30 border border-[#42D9E8]/40 text-xs font-mono font-semibold text-[#42D9E8]">
                  {event.isSampleConcept ? 'Sample Concept • Demo Schedule' : 'Official Event Poster'}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-xl bg-black/55 hover:bg-black/80 text-white flex items-center justify-center border border-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative space-y-1">
              <div className="text-xs font-semibold text-white/90">{event.clubName}</div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                {event.title}
              </h2>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-7 space-y-6 max-h-[68vh] overflow-y-auto">
            {/* Simulated Registration Notice Banner */}
            {isRegistered && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-100 leading-relaxed">
                  <div className="font-bold text-sm text-emerald-300">
                    Simulated Demo Registration Confirmed!
                  </div>
                  <div>
                    Saved locally in your CAMPORA browser session. Note: This competition demo does not submit registrations to MIT AOE servers.
                  </div>
                </div>
              </motion.div>
            )}

            {event.posterPath && (
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/40">
                <img
                  src={event.posterPath}
                  alt={`${event.title} full poster`}
                  className="w-full max-h-80 object-contain mx-auto"
                />
              </div>
            )}

            <p className="text-sm text-slate-300 leading-relaxed">{event.fullDesc}</p>

            {/* Key Info Grid */}
            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-400 font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-violet-400" />
                  Date
                </div>
                <div className="font-mono font-bold text-white">{event.dateLabel}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-400 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-orange-400" />
                  Time
                </div>
                <div className="font-mono font-bold text-white">{event.timeLabel}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-400 font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  Venue
                </div>
                <div className="font-semibold text-white">{event.venue}</div>
              </div>
            </div>

            {/* Eligibility & Registration Details */}
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-violet-300">
                  <Users className="w-3.5 h-3.5" />
                  Eligibility &amp; Participation
                </div>
                <p className="text-slate-300 leading-relaxed">{event.eligibility}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-orange-300">
                  <Info className="w-3.5 h-3.5" />
                  Registration Information
                </div>
                <p className="text-slate-300 leading-relaxed">{event.registrationInfo}</p>
              </div>
            </div>

            {/* Sample Schedule */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Sample Event Schedule
              </div>
              <div className="space-y-2">
                {event.schedule.map((item) => (
                  <div
                    key={item.time + item.label}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs"
                  >
                    <span className="font-mono font-bold text-violet-300 shrink-0 w-32">
                      {item.time}
                    </span>
                    <span className="text-slate-200">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span>
                  <strong className="font-mono text-white">{event.interestedCount}</strong> interested •{' '}
                  <strong className="font-mono text-white">{event.registeredCount}</strong>/{event.capacity} demo registered
                </span>
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  LocalStorage Demo Mode
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onToggleInterest(event.id)}
                  className={`py-3.5 px-4 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer ${
                    isInterested
                      ? 'bg-orange-500/20 border-orange-400 text-orange-200'
                      : 'bg-white/[0.05] border-white/15 text-white hover:bg-white/[0.10]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isInterested ? 'fill-current' : ''}`} />
                  {isInterested ? 'Marked Interested' : 'Mark Interested'} ({event.interestedCount})
                </button>

                <button
                  type="button"
                  onClick={() => onToggleRegister(event.id)}
                  className={`py-3.5 px-4 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer ${
                    isRegistered
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-white shadow-lg shadow-violet-600/25'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isRegistered
                    ? `Registered (Demo) • Click to Cancel`
                    : `Register (Demo) (${event.registeredCount})`}
                </button>
              </div>
            </div>

            {/* Related Events */}
            {related.length > 0 && (
              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Related Campus Events
                </div>
                <div className="grid sm:grid-cols-3 gap-2.5">
                  {related.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectEvent(rel.id)}
                      className="p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-left transition cursor-pointer"
                    >
                      <div className="text-[10px] font-mono text-violet-300">{rel.category}</div>
                      <div className="text-xs font-bold text-white mt-0.5 line-clamp-2">
                        {rel.title}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
