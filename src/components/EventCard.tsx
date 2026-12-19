import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Heart, MapPin, Sparkles } from 'lucide-react';
import { ClubSpecialtyBackground } from './ClubSpecialtyEffects';
import { getEventVisualPath } from '../utils/eventVisuals';
import type { CamporaEvent } from '../types/campora';

interface EventCardProps {
  event: CamporaEvent;
  isInterested: boolean;
  isRegistered: boolean;
  index?: number;
  onOpen: (eventId: string) => void;
  onToggleInterest: (eventId: string) => void;
}

export function EventCard({
  event,
  isInterested,
  isRegistered,
  index = 0,
  onOpen,
  onToggleInterest,
}: EventCardProps) {
  const coverImage = getEventVisualPath(event);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.28), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      onClick={() => onOpen(event.id)}
      className={`group cursor-pointer rounded-3xl overflow-hidden bg-[#0B0C18]/95 border ${
        isRegistered
          ? 'border-[#42D9E8]/60 ring-1 ring-[#42D9E8]/25'
          : 'border-white/10 hover:border-[#635BFF]/60'
      } flex flex-col justify-between shadow-xl shadow-black/40 transition-colors`}
    >
      <div>
        {/* Art-directed Live Motion Cover Header (Poster or Animated Domain Visual) */}
        <div className={`relative h-44 bg-gradient-to-br ${event.coverGradient} p-4 flex flex-col justify-between overflow-hidden`}>
          <motion.img
            src={coverImage}
            alt={event.title}
            animate={{ scale: [1, 1.09, 1], x: [-6, 6, -6] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-80"
          />
          <ClubSpecialtyBackground clubId={event.clubId} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C18] via-black/40 to-black/60" />
          <div className="relative flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white">
              {event.category}
            </span>

            {isRegistered ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/90 text-slate-950 text-[11px] font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Registered (Demo)
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[10px] font-mono font-semibold text-amber-200">
                Sample Concept
              </span>
            )}
          </div>

          <div className="relative flex items-end justify-between gap-2">
            <span className="text-xs font-semibold text-white/95 bg-black/35 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 truncate">
              {event.clubName}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleInterest(event.id);
              }}
              aria-label="Mark interested"
              className={`px-2.5 py-1 rounded-lg backdrop-blur-md border text-xs font-mono font-bold inline-flex items-center gap-1 transition cursor-pointer ${
                isInterested
                  ? 'bg-orange-500 text-white border-orange-300'
                  : 'bg-black/45 text-slate-200 border-white/15 hover:bg-black/65'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isInterested ? 'fill-current' : ''}`} />
              {event.interestedCount}
            </button>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5 space-y-3.5">
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-bold text-white leading-snug group-hover:text-[#42D9E8] transition-colors line-clamp-2">
              {event.title}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{event.shortDesc}</p>
          </div>

          {/* Crisp Scannable Date, Time & Venue */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3 space-y-1.5 text-xs">
            <div className="flex items-center gap-2 text-slate-200 font-mono">
              <Calendar className="w-3.5 h-3.5 text-[#635BFF] shrink-0" />
              <span className="truncate">{event.dateLabel} • {event.timeLabel}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#42D9E8] shrink-0" />
              <span className="truncate">{event.venue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 pb-5 pt-1 flex items-center justify-between gap-3">
        <span className="text-[11px] font-mono text-slate-400">
          {event.registeredCount}/{event.capacity} demo spots
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(event.id);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-gradient-to-r hover:from-[#635BFF] hover:to-[#42D9E8] text-white text-xs font-semibold border border-white/10 transition cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          View Details
        </button>
      </div>
    </motion.article>
  );
}
