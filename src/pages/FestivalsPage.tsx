import { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Music, PartyPopper, Sparkles, Star } from 'lucide-react';
import { EventCard } from '../components/EventCard';
import type { CamporaEvent } from '../types/campora';

interface FestivalsPageProps {
  events: CamporaEvent[];
  interestedIds: string[];
  registeredIds: string[];
  onOpenEvent: (eventId: string) => void;
  onToggleInterest: (eventId: string) => void;
}

const FESTIVE_PILLARS = [
  { name: 'Nakshatra — 1 Week Mega Fest', note: '7 days of Dance, Annual Gathering & Tech/Art Exhibitions' },
  { name: 'Ganesh Chaturthi', note: 'Eco-friendly Sthapana, Maha-Aarti & dhol-tasha' },
  { name: 'Garba Night', note: 'Dandiya circles & folk beats on Main Grounds' },
  { name: 'Diwali Celebration', note: 'Diyas, rangoli, ethnic wear & musical night' },
  { name: 'Holi Color Fest', note: 'Safe herbal eco-gulal & festive rain beats' },
  { name: 'Ethnic Day & Rhythm Night', note: 'Ramp walk, Goonj acoustic & Menace stages' },
];

const NAKSHATRA_WEEK = [
  { day: 'Day 1', title: 'Grand Opening & Traditional Day', highlight: 'Dhol-Tasha rally, ethnic showcase & inaugural campus parade' },
  { day: 'Day 2', title: 'Art, Aero & E-Cell Exhibitions', highlight: 'MAC Art Gallery, MITAOE Aero Drone Expo & E-Cell Startup Booths' },
  { day: 'Day 3', title: 'Dance Prelims & Street Cyphers', highlight: 'Menace Dance Club solo, duo & group dance battles' },
  { day: 'Day 4', title: 'Music, Unplugged & Theatre Night', highlight: 'Goonj Unplugged live bands, stand-up & MAC Firodia drama acts' },
  { day: 'Day 5', title: 'Annual Social Gathering & Awards', highlight: 'Main Gathering stage, Fashion Show, Club Honors & cultural performances' },
  { day: 'Day 6', title: 'Garba & DJ Celebration Night', highlight: 'Open Grounds celebration with lights, dandiya & DJ drop' },
  { day: 'Day 7', title: 'Grand Finale & Rhythm Night', highlight: 'Mega stage headliners, Menace finale crew & closing fireworks vibe' },
];

export function FestivalsPage({
  events,
  interestedIds,
  registeredIds,
  onOpenEvent,
  onToggleInterest,
}: FestivalsPageProps) {
  const [tab, setTab] = useState<'all' | 'festival' | 'party'>('all');

  const occasionalEvents = events.filter((e) => e.domain === 'festival' || e.domain === 'party');
  const visible = occasionalEvents.filter((e) => {
    if (tab === 'all') return true;
    return e.domain === tab;
  });

  return (
    <div className="space-y-10 pb-12">
      {/* Immersive Cultural & Party Header with Stage Dance & Heritage Backdrops */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#635BFF]/30 via-[#100B1C] to-orange-900/40 border border-white/15 p-8 sm:p-10 space-y-6"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 hidden md:grid grid-cols-2 opacity-30">
          <img src="/generated/menace-dance.jpg" alt="" className="w-full h-full object-cover" />
          <img src="/generated/mac-culture.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090A14]/95 via-[#090A14]/75 to-black/50" />

        <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/40 text-xs font-bold text-orange-200">
          <Sparkles className="w-3.5 h-3.5" />
          MITVERSE Occasional, Parties &amp; 1-Week Festivals Zone
        </div>
        <h1 className="relative z-10 font-editorial text-4xl sm:text-5xl font-extrabold text-white">
          Occasional Events, Parties &amp; Festivals
        </h1>
        <p className="relative z-10 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
          All occasional celebrations in one dedicated arena—from <strong>Freshers’ Party, Christmas Party &amp; Diwali Party</strong> to grand <strong>Ganesh Chaturthi, Garba, Holi &amp; 1-Week Nakshatra</strong> festivities!
        </p>

        <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {FESTIVE_PILLARS.map((p) => (
            <div key={p.name} className="p-4 rounded-2xl bg-black/55 backdrop-blur-md border border-white/10 space-y-1">
              <div className="flex items-center gap-2 font-display font-bold text-sm text-amber-300">
                <Star className="w-3.5 h-3.5 fill-current" />
                {p.name}
              </div>
              <p className="text-xs text-slate-300">{p.note}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Nakshatra 1-Week (7-Day) Festival Schedule */}
      <section className="rounded-3xl bg-[#0B0C18] border border-white/15 p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-orange-400">7-Day Cultural &amp; Exhibition Lineup</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Nakshatra — 1-Week Campus Festival
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#635BFF]/20 border border-[#42D9E8]/35 text-[11px] font-mono text-[#42D9E8]">
            Dance · Gathering · Exhibitions
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {NAKSHATRA_WEEK.map((item) => (
            <div
              key={item.day}
              className="p-4 rounded-2xl bg-gradient-to-br from-violet-950/40 to-black/50 border border-white/10 space-y-1.5"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-orange-500/20 border border-orange-400/30 text-[10px] font-mono font-bold text-orange-300">
                {item.day}
              </span>
              <h3 className="font-display font-bold text-sm text-white">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.highlight}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Tabs: All Occasional / Festive Events / Party Section */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2 bg-white/[0.04] border border-white/10 p-1.5 rounded-2xl">
          <button
            type="button"
            onClick={() => setTab('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              tab === 'all' ? 'bg-gradient-to-r from-violet-600 to-orange-500 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            All Occasional Events ({occasionalEvents.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('festival')}
            className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              tab === 'festival' ? 'bg-orange-500 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            Festive Events (Ganesh Chaturthi, Garba, Holi, Nakshatra)
          </button>
          <button
            type="button"
            onClick={() => setTab('party')}
            className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              tab === 'party' ? 'bg-fuchsia-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            <PartyPopper className="w-3.5 h-3.5" />
            Party Section (Freshers, Christmas, Diwali)
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((evt, idx) => (
          <EventCard
            key={evt.id}
            event={evt}
            index={idx}
            isInterested={interestedIds.includes(evt.id)}
            isRegistered={registeredIds.includes(evt.id)}
            onOpen={onOpenEvent}
            onToggleInterest={onToggleInterest}
          />
        ))}
      </div>

      <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 flex items-center gap-3 text-xs text-slate-400">
        <Music className="w-4 h-4 text-violet-400 shrink-0" />
        <span>
          Performances &amp; parties feature <strong className="text-white">Menace Dance Club</strong> and <strong className="text-white">Goonj Unplugged</strong>. Dates shown are sample concepts pending official MIT AOE confirmation.
        </span>
      </div>
    </div>
  );
}
