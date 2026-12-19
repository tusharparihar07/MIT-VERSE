import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { EventCard } from '../components/EventCard';
import type { CamporaEvent } from '../types/campora';

const CATEGORIES = [
  'All',
  'Hackathons',
  'Coding competitions',
  'Workshops',
  'Guest Lectures',
  'Web development',
  'Machine Learning',
  'Cloud and DevOps',
  'App development',
  'UI/UX design',
  'Cybersecurity',
  'Technical talks',
  'Recruitment drives',
  'Esports',
  'Gaming Arena',
  'Sports',
  'Party Night',
  'Cultural Festival',
  'Community',
];

interface DiscoverEventsPageProps {
  events: CamporaEvent[];
  initialCategory?: string;
  interestedIds: string[];
  registeredIds: string[];
  onOpenEvent: (eventId: string) => void;
  onToggleInterest: (eventId: string) => void;
}

export function DiscoverEventsPage({
  events,
  initialCategory = 'All',
  interestedIds,
  registeredIds,
  onOpenEvent,
  onToggleInterest,
}: DiscoverEventsPageProps) {
  const [category, setCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'spots' | 'az'>('popular');

  const filtered = events
    .filter((e) => {
      const catMatch = category === 'All' || e.category.toLowerCase() === category.toLowerCase();
      const q = query.trim().toLowerCase();
      if (!q) return catMatch;
      return (
        catMatch &&
        (e.title.toLowerCase().includes(q) ||
          e.clubName.toLowerCase().includes(q) ||
          e.venue.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.shortDesc.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => {
      if (sortBy === 'popular') return b.interestedCount - a.interestedCount;
      if (sortBy === 'spots') return b.capacity - b.registeredCount - (a.capacity - a.registeredCount);
      return a.title.localeCompare(b.title);
    });

  return (
    <div className="space-y-8 pb-12">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <span className="text-xs font-mono uppercase tracking-wider text-violet-400">
          MITVERSE Complete Directory
        </span>
        <h1 className="font-editorial text-3xl sm:text-5xl font-extrabold text-white">
          Discover All Campus Events
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl">
          Filter by Tech Workshops, Guest Lectures, UI/UX, Esports, Sports, Parties, or 1-Week Nakshatra Festivals.
        </p>
      </motion.div>

      {/* Search + Sort */}
      <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        <div className="relative flex-1 max-w-xl">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, Beauty & The Bug, SAHAJ, MAC, BGMI, Nakshatra..."
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#42D9E8]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">

          <div className="flex items-center gap-1.5 bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            <ArrowUpDown className="w-3.5 h-3.5 text-orange-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'popular' | 'spots' | 'az')}
              aria-label="Sort events"
              className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
            >
              <option value="popular" className="bg-[#0D0D18]">Most Interested</option>
              <option value="spots" className="bg-[#0D0D18]">Most Spots Open</option>
              <option value="az" className="bg-[#0D0D18]">Title A–Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 border-violet-400/50 text-white shadow-md'
                  : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>
          Showing <strong className="font-mono text-white">{filtered.length}</strong> events
        </span>
        {(category !== 'All' || query.trim() !== '') && (
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="inline-flex items-center gap-1.5 text-[#42D9E8] font-semibold hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl bg-white/[0.03] border border-dashed border-white/15 p-12 text-center space-y-4"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#635BFF]/15 border border-[#42D9E8]/30 flex items-center justify-center text-[#42D9E8]">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-white">No events match your filters</h2>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Try clearing your search or category to explore all MITVERSE events.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#42D9E8] text-slate-950 text-xs font-extrabold transition cursor-pointer"
          >
            Show All Events
          </button>
        </motion.div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((evt, idx) => (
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
      )}
    </div>
  );
}
