import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Shield, Sparkles, Trophy } from 'lucide-react';
import { EventCard } from '../components/EventCard';
import type { CamporaEvent } from '../types/campora';

interface GamingSportsPageProps {
  events: CamporaEvent[];
  interestedIds: string[];
  registeredIds: string[];
  onOpenEvent: (eventId: string) => void;
  onToggleInterest: (eventId: string) => void;
}

interface GameTile {
  title: string;
  tag: string;
  genre: string;
  mode: string;
  gradient: string;
  accent: string;
  mark: string;
  eventId: string;
}

const ESPORTS_ROSTER: GameTile[] = [
  {
    title: 'BGMI',
    tag: 'MOBILE ESPORTS',
    genre: '4v4 Squads • Erangel & Miramar',
    mode: 'Tournament Finals',
    gradient: 'from-amber-500/35 via-orange-700/25 to-[#090A14]',
    accent: '#F59E0B',
    mark: '🎯',
    eventId: 'evt-esports-bgmi-val',
  },
  {
    title: 'Valorant',
    tag: 'PC 5v5 TACTICAL',
    genre: '5v5 Ascent / Haven Brackets',
    mode: 'High-FPS LAN',
    gradient: 'from-rose-600/40 via-red-800/25 to-[#090A14]',
    accent: '#FB7185',
    mark: '⚡',
    eventId: 'evt-gaming-midnight-lan',
  },
  {
    title: 'Free Fire',
    tag: 'SURVIVAL SQUADS',
    genre: 'Clash Squad & Bermuda Drops',
    mode: 'Knockout Cup',
    gradient: 'from-orange-500/35 via-yellow-700/25 to-[#090A14]',
    accent: '#FB923C',
    mark: '🔥',
    eventId: 'evt-esports-bgmi-val',
  },
  {
    title: 'Call of Duty',
    tag: 'MULTIPLAYER FPS',
    genre: 'Search & Destroy + Hardpoint',
    mode: 'Pro Scrims',
    gradient: 'from-emerald-500/30 via-slate-700/35 to-[#090A14]',
    accent: '#34D399',
    mark: '🎖️',
    eventId: 'evt-gaming-midnight-lan',
  },
  {
    title: 'Minecraft',
    tag: 'CREATIVE BUILD',
    genre: 'MITVERSE Campus Build Jam',
    mode: 'SMP Server',
    gradient: 'from-green-600/40 via-lime-700/25 to-[#090A14]',
    accent: '#4ADE80',
    mark: '🟩',
    eventId: 'evt-gaming-sandbox',
  },
  {
    title: 'Fortnite',
    tag: 'ZERO BUILD DUOS',
    genre: 'Storm Circle & Arena Duos',
    mode: 'Cross-Play Hub',
    gradient: 'from-sky-500/35 via-indigo-700/25 to-[#090A14]',
    accent: '#38BDF8',
    mark: '🌀',
    eventId: 'evt-gaming-sandbox',
  },
  {
    title: 'GTA V Online',
    tag: 'CREW HEISTS',
    genre: 'Stunt Races & Squad Heists',
    mode: 'Weekend Crew',
    gradient: 'from-emerald-600/35 via-teal-800/30 to-[#090A14]',
    accent: '#10B981',
    mark: '🏎️',
    eventId: 'evt-gaming-sandbox',
  },
  {
    title: 'Roblox',
    tag: 'OBBY & TRIALS',
    genre: 'Parkour Speedruns & Minigames',
    mode: 'Open Party',
    gradient: 'from-slate-500/35 via-zinc-700/30 to-[#090A14]',
    accent: '#E2E8F0',
    mark: '🟥',
    eventId: 'evt-gaming-party-night',
  },
  {
    title: 'Fall Guys',
    tag: 'CROWN KNOCKOUT',
    genre: '60-Player Obstacle Chaos',
    mode: 'Fun Showdown',
    gradient: 'from-pink-500/40 via-fuchsia-700/25 to-[#090A14]',
    accent: '#F472B6',
    mark: '👑',
    eventId: 'evt-gaming-party-night',
  },
  {
    title: 'Among Us',
    tag: 'IMPOSTER LOBBY',
    genre: 'Voice Deduction & Late-Night Lobby',
    mode: 'Social Lounge',
    gradient: 'from-red-500/40 via-violet-800/30 to-[#090A14]',
    accent: '#F87171',
    mark: '🚀',
    eventId: 'evt-gaming-party-night',
  },
];

const SPORTS_ROSTER = [
  {
    name: 'Cricket',
    mark: '🏏',
    desc: 'Box Cricket & Turf Overs Championship',
    venue: 'Main Cricket Turf',
    accent: '#22C55E',
    eventId: 'evt-sports-cricket-football',
  },
  {
    name: 'Football',
    mark: '⚽',
    desc: 'Floodlight 5v5 Futsal & 11s League',
    venue: 'Football Turf Ground',
    accent: '#42D9E8',
    eventId: 'evt-sports-cricket-football',
  },
  {
    name: 'Hockey',
    mark: '🏑',
    desc: 'Campus Field Hockey Cup & Trials',
    venue: 'Hockey Grass Field',
    accent: '#F59E0B',
    eventId: 'evt-sports-basketball-hockey',
  },
  {
    name: 'Basketball',
    mark: '🏀',
    desc: '3v3 Half-Court & Full-Court Brackets',
    venue: 'Floodlit Basketball Court',
    accent: '#F97316',
    eventId: 'evt-sports-basketball-hockey',
  },
];

export function GamingSportsPage({
  events,
  interestedIds,
  registeredIds,
  onOpenEvent,
  onToggleInterest,
}: GamingSportsPageProps) {
  const [tab, setTab] = useState<'all' | 'esports' | 'gaming' | 'sports'>('all');

  const arenaEvents = events.filter((e) => e.domain === 'gaming' || e.domain === 'sports');
  const filtered = arenaEvents.filter((e) => {
    if (tab === 'all') return true;
    if (tab === 'esports') return e.category === 'Esports';
    if (tab === 'gaming') return e.category === 'Gaming Arena';
    return e.domain === 'sports';
  });

  return (
    <div className="space-y-10 pb-12">
      {/* CINEMATIC ESPORTS & GAMING ARENA HERO */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-white/15 p-7 sm:p-10 space-y-6 bg-[#090A14]"
      >
        <img
          src="/generated/gaming-arena.jpg"
          alt="MITVERSE Esports & Gaming Stage"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060710]/85 via-[#060710]/70 to-[#060710]/95" />

        <div className="relative z-10 space-y-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#635BFF]/25 border border-[#42D9E8]/40 text-xs font-bold text-[#42D9E8]">
            <Gamepad2 className="w-3.5 h-3.5" />
            MITVERSE Esports, Gaming &amp; Sports Arena
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-extrabold text-white">
            Esports Brackets, Party Lobbies &amp; Stadium Sports
          </h1>
          <p className="text-sm text-slate-200 max-w-2xl">
            Click any game card below to jump straight into its tournament details—from <strong>BGMI, Valorant, Free Fire &amp; Call of Duty</strong> to <strong>Minecraft, Fortnite, GTA V Online, Roblox, Fall Guys &amp; Among Us</strong>!
          </p>
        </div>

        {/* 10 Visual Game Emblem Cards */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {ESPORTS_ROSTER.map((g, idx) => (
            <motion.button
              key={g.title}
              type="button"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              onClick={() => onOpenEvent(g.eventId)}
              className={`relative overflow-hidden p-4 rounded-2xl bg-gradient-to-br ${g.gradient} border border-white/15 hover:border-[#42D9E8]/60 text-left space-y-2 shadow-lg cursor-pointer group`}
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bg-black/55 border border-white/15 flex items-center justify-center text-lg shadow">
                  {g.mark}
                </span>
                <span
                  className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-black/55 border border-white/10"
                  style={{ color: g.accent }}
                >
                  {g.tag}
                </span>
              </div>
              <div>
                <div className="font-display font-extrabold text-sm text-white group-hover:text-[#42D9E8] transition-colors">
                  {g.title}
                </div>
                <div className="text-[11px] text-slate-300 line-clamp-1">{g.genre}</div>
              </div>
              <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between pt-1 border-t border-white/10">
                <span>{g.mode}</span>
                <span className="text-[#42D9E8] font-bold">Join →</span>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* FLOODLIT OUTDOOR SPORTS STADIUM SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-emerald-400/25 p-7 sm:p-9 space-y-5 bg-[#080B12]"
      >
        <img
          src="/generated/sports-stadium.jpg"
          alt="MITVERSE Outdoor Turf Stadium"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060910]/90 via-[#060910]/70 to-black/80" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#42D9E8] flex items-center gap-1.5 font-bold">
              <Trophy className="w-4 h-4" />
              Outdoor Sports Complex &amp; Turf Grounds
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Cricket · Football · Hockey · Basketball
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-black/55 border border-white/15 text-xs text-emerald-300 font-semibold inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Floodlight Turf Matches
          </span>
        </div>

        <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SPORTS_ROSTER.map((s) => (
            <motion.button
              key={s.name}
              type="button"
              whileHover={{ y: -3 }}
              onClick={() => onOpenEvent(s.eventId)}
              className="p-4 rounded-2xl bg-black/60 hover:bg-black/75 border border-white/15 hover:border-[#42D9E8]/55 text-left space-y-2 transition cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{s.mark}</span>
                <span
                  className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white/10"
                  style={{ color: s.accent }}
                >
                  {s.venue}
                </span>
              </div>
              <div className="font-display font-bold text-base text-white">{s.name}</div>
              <div className="text-xs text-slate-300">{s.desc}</div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2 bg-white/[0.04] border border-white/10 p-1.5 rounded-2xl">
          {(
            [
              ['all', 'All Gaming & Sports'],
              ['esports', 'Esports Tournaments'],
              ['gaming', 'Casual & Party Games'],
              ['sports', 'Cricket, Football, Hockey & Basketball'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                tab === id
                  ? 'bg-gradient-to-r from-[#635BFF] to-[#42D9E8] text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <Shield className="w-3.5 h-3.5 text-[#42D9E8]" />
          Simulated local tournament &amp; squad registration
        </span>
      </div>

      {/* Events Grid */}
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
    </div>
  );
}
