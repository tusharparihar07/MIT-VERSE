import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Calendar,
  Compass,
  Flame,
  Gamepad2,
  Heart,
  MessageSquare,
  PartyPopper,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { ClubAvatar } from '../components/ClubAvatar';
import { EventCard } from '../components/EventCard';
import { getEventVisualPath } from '../utils/eventVisuals';
import type { CamporaEvent, ClubProfile, NavSection, UserProfile } from '../types/campora';

interface HomePageProps {
  events: CamporaEvent[];
  clubs: ClubProfile[];
  user: UserProfile;
  interestedIds: string[];
  registeredIds: string[];
  onNavigate: (section: NavSection, extra?: { clubId?: string; filterCategory?: string }) => void;
  onOpenEvent: (eventId: string) => void;
  onToggleInterest: (eventId: string) => void;
}

export function HomePage({
  events,
  clubs,
  user,
  interestedIds,
  registeredIds,
  onNavigate,
  onOpenEvent,
  onToggleInterest,
}: HomePageProps) {
  const featured = events.find((e) => e.featured) || events[0];
  const thisWeek = events.filter((e) => e.thisWeek && e.id !== featured.id).slice(0, 3);
  const trending = events.filter((e) => e.trending && e.id !== featured.id).slice(0, 4);
  const recommended = events
    .filter((e) =>
      user.interests.some((int) => e.category.toLowerCase().includes(int.toLowerCase().split(' ')[0]))
    )
    .slice(0, 3);

  const techClubs = clubs.filter((c) => c.kind === 'tech');
  const communities = clubs.filter((c) => c.kind === 'community');

  return (
    <div className="space-y-16 pb-12">
      {/* 1. IMMERSIVE HERO + FEATURED POSTER SPOTLIGHT */}
      <section className="relative pt-4 sm:pt-6 space-y-8">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#635BFF]/15 border border-[#42D9E8]/35 text-xs font-semibold text-[#42D9E8]">
              <img src="/logos/mitverse-symbol.png" alt="MITVERSE" className="w-4 h-4 object-contain" />
              MITVERSE • Discover · Connect · Experience
            </div>

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.98] text-white">
              Your Campus.
              <br />
              <span className="bg-gradient-to-r from-[#635BFF] via-[#3B82F6] to-[#42D9E8] bg-clip-text text-transparent">
                Your World.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              Your cosmic launchpad for Clubs, E-Cell &amp; MAC Auditions, Esports &amp; Sports, Nakshatra 1-Week Fest, Discord-style Campus Chat, and soft-spoken STEAVE &amp; ALEX AI.
            </p>

            {/* Quick 1-Tap Navigation Hub */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-xl">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => onNavigate('chat')}
                className="px-4 py-3 rounded-2xl bg-gradient-to-r from-[#635BFF] to-[#42D9E8] text-slate-950 font-display font-extrabold text-xs shadow-lg shadow-[#635BFF]/30 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                Campus Chat
              </motion.button>

              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="px-4 py-3 rounded-2xl bg-[#635BFF]/25 hover:bg-[#635BFF]/40 border border-[#635BFF]/50 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#42D9E8]" />
                All Events
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tech-clubs')}
                className="px-4 py-3 rounded-2xl bg-white/[0.06] hover:bg-[#635BFF]/25 border border-white/15 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#635BFF]" />
                Clubs &amp; E-Cell
              </button>

              <button
                type="button"
                onClick={() => onNavigate('gaming-sports')}
                className="px-4 py-3 rounded-2xl bg-white/[0.06] hover:bg-[#42D9E8]/20 border border-white/15 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4 text-[#42D9E8]" />
                Gaming &amp; Sports
              </button>

              <button
                type="button"
                onClick={() => onNavigate('festivals')}
                className="px-4 py-3 rounded-2xl bg-white/[0.06] hover:bg-orange-500/20 border border-white/15 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <PartyPopper className="w-4 h-4 text-orange-400" />
                Nakshatra &amp; Fest
              </button>

              <button
                type="button"
                onClick={() => onNavigate('club-leader')}
                className="px-4 py-3 rounded-2xl bg-white/[0.06] hover:bg-emerald-500/20 border border-white/15 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Award className="w-4 h-4 text-emerald-400" />
                Apply Club
              </button>
            </div>
          </motion.div>

          {/* Featured Event Card with Real Poster Backdrop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            whileHover={{ y: -4 }}
            onClick={() => onOpenEvent(featured.id)}
            className="lg:col-span-5 cursor-pointer group rounded-3xl overflow-hidden bg-[#0B0C18] border border-white/15 hover:border-[#42D9E8]/50 shadow-2xl transition-colors"
          >
            <div className={`relative h-60 bg-gradient-to-br ${featured.coverGradient} p-6 flex flex-col justify-between overflow-hidden`}>
              <motion.img
                src={getEventVisualPath(featured)}
                alt={featured.title}
                animate={{ scale: [1, 1.09, 1], x: [-6, 6, -6] }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-0 w-full h-full object-cover object-top opacity-75"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C18] via-black/45 to-black/60" />
              <div className="relative flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-[#42D9E8]/40 text-[11px] font-bold text-[#42D9E8]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured Highlight
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/50 text-[10px] font-mono text-white border border-white/15">
                  {featured.category}
                </span>
              </div>
              <div className="relative">
                <div className="text-xs font-semibold text-white/90">{featured.clubName}</div>
                <h2 className="font-display text-2xl font-bold text-white mt-1 leading-snug group-hover:text-[#42D9E8] transition-colors">
                  {featured.title}
                </h2>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed">{featured.shortDesc}</p>
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{featured.dateLabel}</span>
                <span className="inline-flex items-center gap-1 text-[#42D9E8]">
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  {featured.interestedCount}
                </span>
              </div>
              <button
                type="button"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#42D9E8] text-slate-950 font-display font-extrabold text-xs group-hover:brightness-110 transition cursor-pointer"
              >
                Open Featured Details →
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. OFFICIAL CLUB LOGOS COSMIC RIBBON */}
      <section className="relative rounded-3xl overflow-hidden bg-[#0A0B16] border border-white/15 p-6 sm:p-8 space-y-5">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              'radial-gradient(circle at 15% 20%, rgba(99,91,255,0.4), transparent 50%), radial-gradient(circle at 85% 80%, rgba(66,217,232,0.35), transparent 50%)',
          }}
        />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#42D9E8]">
              Campus Chapters &amp; Collectives
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
              Clubs, Logos &amp; Open Recruitments
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tech-clubs')}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-[#635BFF]/40 border border-white/15 text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            Explore All {clubs.length} Clubs <ArrowRight className="w-3.5 h-3.5 text-[#42D9E8]" />
          </button>
        </div>

        <div className="relative grid grid-cols-2 sm:grid-cols-5 gap-3">
          {clubs.map((club) => (
            <motion.button
              key={club.id}
              type="button"
              whileHover={{ y: -4, scale: 1.02 }}
              onClick={() =>
                onNavigate(club.kind === 'tech' ? 'tech-clubs' : 'communities', { clubId: club.id })
              }
              className="relative overflow-hidden p-4 rounded-2xl bg-black/50 border border-white/10 hover:border-[#42D9E8]/55 text-left flex flex-col items-center text-center gap-2.5 transition cursor-pointer group"
            >
              {club.logoPath && (
                <img
                  src={club.logoPath}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -bottom-4 w-20 h-20 object-contain opacity-15 group-hover:opacity-30 transition-opacity"
                />
              )}
              <ClubAvatar club={club} size="md" />
              <div className="relative">
                <div className="font-display font-bold text-xs text-white">{club.shortName}</div>
                <div className="text-[10px] font-mono text-[#42D9E8]/85 mt-0.5">
                  {club.openRoles.length} open roles
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 3. UPCOMING THIS WEEK */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#635BFF]">Weekly Radar</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
              Upcoming Events This Week
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('discover')}
            className="text-xs font-semibold text-[#42D9E8] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {thisWeek.map((evt, idx) => (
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
      </section>

      {/* 4. RECOMMENDED BASED ON INTERESTS */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#42D9E8]">
              Curated for {user.interests.slice(0, 2).join(' & ')}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
              Recommended for You
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="text-xs font-semibold text-[#635BFF] hover:underline cursor-pointer"
          >
            Update Interests →
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(recommended.length > 0 ? recommended : thisWeek).map((evt, idx) => (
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
      </section>

      {/* 5. EXPLORE TECH CLUBS & COMMUNITIES */}
      <section className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-white">Technical Clubs &amp; E-Cell</h2>
            <button
              type="button"
              onClick={() => onNavigate('tech-clubs')}
              className="text-xs font-semibold text-[#42D9E8] hover:underline cursor-pointer"
            >
              Open Clubs Menu →
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {techClubs.map((club) => (
              <motion.button
                key={club.id}
                type="button"
                whileHover={{ y: -3 }}
                onClick={() => onNavigate('tech-clubs', { clubId: club.id })}
                className="relative overflow-hidden p-4 rounded-2xl bg-[#0B0C18] border border-white/10 hover:border-[#635BFF]/60 text-left flex items-center gap-3.5 transition cursor-pointer"
              >
                {club.logoPath && (
                  <img
                    src={club.logoPath}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 -bottom-3 w-16 h-16 object-contain opacity-15"
                  />
                )}
                <ClubAvatar club={club} size="md" />
                <div className="relative min-w-0">
                  <div className="font-display font-bold text-sm text-white truncate">{club.shortName}</div>
                  <div className="text-[11px] text-slate-400 truncate">{club.focusAreas[0]}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-white">Arts, Culture &amp; Social</h2>
            <button
              type="button"
              onClick={() => onNavigate('communities')}
              className="text-xs font-semibold text-[#42D9E8] hover:underline cursor-pointer"
            >
              Open Communities →
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {communities.map((club) => (
              <motion.button
                key={club.id}
                type="button"
                whileHover={{ y: -3 }}
                onClick={() => onNavigate('communities', { clubId: club.id })}
                className="relative overflow-hidden p-4 rounded-2xl bg-[#0B0C18] border border-white/10 hover:border-[#42D9E8]/60 text-left flex items-center gap-3.5 transition cursor-pointer"
              >
                {club.logoPath && (
                  <img
                    src={club.logoPath}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 -bottom-3 w-16 h-16 object-contain opacity-15"
                  />
                )}
                <ClubAvatar club={club} size="md" />
                <div className="relative min-w-0">
                  <div className="font-display font-bold text-sm text-white truncate">{club.shortName}</div>
                  <div className="text-[11px] text-slate-400 truncate">{club.focusAreas[0]}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRENDING & ARENAS SNAPSHOT */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-3xl bg-white/[0.03] border border-white/10 p-6 space-y-4">
          <div className="flex items-center gap-2 font-display font-bold text-lg text-[#42D9E8]">
            <TrendingUp className="w-5 h-5" />
            Trending Across MITVERSE
          </div>
          <div className="space-y-2.5">
            {trending.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => onOpenEvent(e.id)}
                className="w-full p-3.5 rounded-2xl bg-black/35 hover:bg-white/[0.06] border border-white/10 flex items-center justify-between gap-3 text-left transition cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{e.title}</div>
                  <div className="text-[11px] text-slate-400 truncate">
                    {e.clubName} • {e.category}
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-[#42D9E8] shrink-0">
                  {e.interestedCount} ♥
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#635BFF]/20 via-[#0B0C18] to-[#42D9E8]/15 border border-white/15 p-6 space-y-4">
          <div className="flex items-center gap-2 font-display font-bold text-lg text-white">
            <Flame className="w-5 h-5 text-[#42D9E8]" />
            Jump Into Campus Zones
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('gaming-sports')}
              className="p-4 rounded-2xl bg-black/45 hover:bg-black/65 border border-white/10 text-left space-y-1 cursor-pointer"
            >
              <Gamepad2 className="w-5 h-5 text-[#42D9E8]" />
              <div className="font-display font-bold text-sm text-white">Esports &amp; Gaming Arena</div>
              <div className="text-[11px] text-slate-400">BGMI, Valorant, Minecraft, GTA V &amp; more</div>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('festivals')}
              className="p-4 rounded-2xl bg-black/45 hover:bg-black/65 border border-white/10 text-left space-y-1 cursor-pointer"
            >
              <PartyPopper className="w-5 h-5 text-orange-400" />
              <div className="font-display font-bold text-sm text-white">Nakshatra &amp; Parties</div>
              <div className="text-[11px] text-slate-400">1-Week Fest, Freshers, Christmas, Diwali</div>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chat')}
              className="p-4 rounded-2xl bg-black/45 hover:bg-black/65 border border-white/10 text-left space-y-1 cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 text-[#635BFF]" />
              <div className="font-display font-bold text-sm text-white">Free Discord-Style Chat</div>
              <div className="text-[11px] text-slate-400">LFG squads, club Q&amp;A &amp; open channels</div>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('club-leader')}
              className="p-4 rounded-2xl bg-black/45 hover:bg-black/65 border border-white/10 text-left space-y-1 cursor-pointer"
            >
              <Calendar className="w-5 h-5 text-emerald-400" />
              <div className="font-display font-bold text-sm text-white">Club Leader &amp; Apply</div>
              <div className="text-[11px] text-slate-400">Propose a new club or join open roles</div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
