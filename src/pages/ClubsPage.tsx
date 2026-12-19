import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  AtSign,
  BellRing,
  Check,
  GraduationCap,
  History,
  Image as ImageIcon,
  Mic2,
  Plus,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { ClubAvatar } from '../components/ClubAvatar';
import { ClubSpecialtyBackground, ClubSpecialtyButton } from '../components/ClubSpecialtyEffects';
import { EventCard } from '../components/EventCard';
import type { CamporaEvent, ClubProfile } from '../types/campora';

interface ClubsPageProps {
  kind: 'tech' | 'community';
  clubs: ClubProfile[];
  events: CamporaEvent[];
  selectedClubId: string | null;
  followedClubs: string[];
  appliedRoles: string[];
  interestedIds: string[];
  registeredIds: string[];
  onSelectClub: (clubId: string | null) => void;
  onToggleFollow: (clubId: string) => void;
  onToggleRoleApply: (roleKey: string) => void;
  onOpenEvent: (eventId: string) => void;
  onToggleInterest: (eventId: string) => void;
}

function getClubHeroTheme(club: ClubProfile) {
  if (club.id === 'gdg') {
    return {
      surfaceClass: 'bg-white/[0.94] text-slate-950 border-white shadow-[0_0_50px_rgba(66,133,244,0.28)]',
      subTextClass: 'text-slate-700',
      badgeClass: 'bg-slate-900 text-white border-slate-700',
      bgVisual: '/posters/beauty-and-bug.jpg',
      isLightCard: true,
    };
  }
  if (club.id === 'gfg') {
    return {
      surfaceClass: 'bg-gradient-to-br from-[#0F2F19] via-[#133D20] to-[#08150D] text-white border-[#4ADE80]/45 shadow-[0_0_50px_rgba(47,141,70,0.32)]',
      subTextClass: 'text-emerald-100',
      badgeClass: 'bg-white text-[#1B6A30] border-white font-extrabold',
      bgVisual: '/generated/coding-matrix.jpg',
      isLightCard: false,
    };
  }
  if (club.id === 'menace') {
    return {
      surfaceClass: 'bg-gradient-to-br from-[#2B0921] via-[#170926] to-[#0A0816] text-white border-pink-400/40',
      subTextClass: 'text-pink-100',
      badgeClass: 'bg-pink-500/25 text-pink-200 border-pink-400/40',
      bgVisual: '/generated/menace-dance.jpg',
      isLightCard: false,
    };
  }
  if (club.id === 'mac') {
    return {
      surfaceClass: 'bg-gradient-to-br from-[#291B07] via-[#0B1633] to-[#080A14] text-white border-amber-400/40',
      subTextClass: 'text-amber-100',
      badgeClass: 'bg-amber-400/20 text-amber-200 border-amber-400/40',
      bgVisual: '/generated/mac-culture.jpg',
      isLightCard: false,
    };
  }
  if (club.id === 'ecell') {
    return {
      surfaceClass: 'bg-gradient-to-br from-[#271605] via-[#1B0D1E] to-[#080914] text-white border-amber-400/45 shadow-[0_0_50px_rgba(245,158,11,0.22)]',
      subTextClass: 'text-amber-100',
      badgeClass: 'bg-amber-400/20 text-amber-300 border-amber-400/40',
      bgVisual: '/generated/ecell-startup.jpg',
      isLightCard: false,
    };
  }
  if (club.id === 'mitaero') {
    return {
      surfaceClass: 'bg-gradient-to-br from-[#061D2C] via-[#0B1128] to-[#060812] text-white border-cyan-400/45',
      subTextClass: 'text-cyan-100',
      badgeClass: 'bg-cyan-400/20 text-cyan-200 border-cyan-400/40',
      bgVisual: '/generated/aero-drone.jpg',
      isLightCard: false,
    };
  }
  if (club.id === 'goonj') {
    return {
      surfaceClass: 'bg-gradient-to-br from-[#2A1109] via-[#140E29] to-[#070812] text-white border-orange-400/40',
      subTextClass: 'text-orange-100',
      badgeClass: 'bg-orange-400/20 text-orange-200 border-orange-400/40',
      bgVisual: '/generated/festival-lights.jpg',
      isLightCard: false,
    };
  }
  if (club.id === 'nss' || club.id === 'kartavya') {
    return {
      surfaceClass: 'bg-gradient-to-br from-[#0C1D2E] via-[#0C1022] to-[#060812] text-white border-emerald-400/35',
      subTextClass: 'text-slate-200',
      badgeClass: 'bg-emerald-400/20 text-emerald-200 border-emerald-400/40',
      bgVisual: '/generated/social-community.jpg',
      isLightCard: false,
    };
  }
  return {
    surfaceClass: 'text-white border-white/15',
    subTextClass: 'text-slate-300',
    badgeClass: 'bg-black/50 text-white border-white/15',
    bgVisual: '/generated/coding-matrix.jpg',
    isLightCard: false,
  };
}

export function ClubsPage({
  kind,
  clubs,
  events,
  selectedClubId,
  followedClubs,
  appliedRoles,
  interestedIds,
  registeredIds,
  onSelectClub,
  onToggleFollow,
  onToggleRoleApply,
  onOpenEvent,
  onToggleInterest,
}: ClubsPageProps) {
  const [clubEventFilter, setClubEventFilter] = useState<'all' | 'workshops' | 'hackathons' | 'lectures'>('all');
  const [scopeTab, setScopeTab] = useState<'all' | 'tech' | 'community'>('all');

  useEffect(() => {
    setScopeTab('all');
  }, [kind]);

  const activeClub = clubs.find((c) => c.id === selectedClubId) || null;
  const scopedClubs = clubs.filter((c) => {
    if (scopeTab === 'all') return true;
    return c.kind === scopeTab;
  });

  if (activeClub) {
    const clubEvents = events.filter((e) => e.clubId === activeClub.id);
    const filteredClubEvents = clubEvents.filter((e) => {
      if (clubEventFilter === 'all') return true;
      if (clubEventFilter === 'workshops') {
        return e.category === 'Workshops' || e.category === 'Technical talks' || e.category === 'Machine Learning';
      }
      if (clubEventFilter === 'lectures') {
        return e.category === 'Guest Lectures' || e.category === 'Technical talks';
      }
      return e.category === 'Hackathons' || e.category === 'Coding competitions';
    });
    const isFollowing = followedClubs.includes(activeClub.id);
    const theme = getClubHeroTheme(activeClub);

    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8 pb-12"
      >
        <button
          type="button"
          onClick={() => {
            onSelectClub(null);
            setClubEventFilter('all');
          }}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-[#42D9E8] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Clubs Showcase
        </button>

        {/* Club Hero Banner Custom-Themed to Each Club's Signature Colors & Specialty Animations */}
        <div
          className={`relative rounded-3xl overflow-hidden border p-6 sm:p-10 ${theme.surfaceClass}`}
          style={
            theme.isLightCard ||
            activeClub.id === 'gfg' ||
            activeClub.id === 'menace' ||
            activeClub.id === 'mac' ||
            activeClub.id === 'ecell' ||
            activeClub.id === 'mitaero' ||
            activeClub.id === 'goonj' ||
            activeClub.id === 'nss' ||
            activeClub.id === 'kartavya'
              ? undefined
              : {
                  background: `linear-gradient(135deg, ${activeClub.accentFrom}32, #070812 58%, ${activeClub.accentTo}2B)`,
                }
          }
        >
          {/* Specialty Animated Background (0/1 Binary for GFG, Equalizer Bars for Menace/Goonj, Google Nodes for GDG, Radar for Aero) */}
          <ClubSpecialtyBackground clubId={activeClub.id} />

          {/* Motion Ken-Burns Artwork / Logo Watermark Background */}
          <motion.img
            src={theme.bgVisual}
            alt=""
            aria-hidden="true"
            animate={{ scale: [1, 1.09, 1], x: [-6, 6, -6] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className={`pointer-events-none absolute right-0 top-0 h-full w-3/5 object-cover select-none ${
              theme.isLightCard ? 'opacity-25' : 'opacity-40'
            }`}
          />
          {!theme.isLightCard && (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />
          )}

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              <ClubAvatar club={activeClub} size="xl" />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${theme.badgeClass}`}>
                    {activeClub.kind === 'tech' ? 'Tech & Innovation Chapter' : 'Arts, Dance & Social Collective'}
                  </span>
                  {activeClub.instagramHandle && (
                    <span
                      className={`text-xs font-mono font-bold ${
                        theme.isLightCard ? 'text-[#4285F4]' : 'text-[#42D9E8]'
                      }`}
                    >
                      {activeClub.instagramHandle}
                    </span>
                  )}
                </div>
                <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold">
                  {activeClub.name}
                </h1>
                <p className={`text-sm max-w-2xl ${theme.subTextClass}`}>{activeClub.tagline}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <ClubSpecialtyButton
                clubId={activeClub.id}
                onClick={() => onToggleFollow(activeClub.id)}
                className={`px-5 py-3 rounded-2xl text-xs font-extrabold transition shadow-lg ${
                  isFollowing
                    ? 'bg-emerald-500 text-slate-950 border border-emerald-300'
                    : activeClub.id === 'gdg'
                    ? 'bg-[#4285F4] text-white border border-blue-700'
                    : activeClub.id === 'gfg'
                    ? 'bg-white text-[#1B6A30] border border-emerald-200'
                    : 'bg-gradient-to-r from-[#635BFF] to-[#42D9E8] text-slate-950 border border-white/20'
                }`}
              >
                {isFollowing ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {isFollowing ? 'Following ✓' : `Follow ${activeClub.shortName}`}
              </ClubSpecialtyButton>

              {activeClub.instagramUrl && (
                <a
                  href={activeClub.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-4 py-3 rounded-2xl border text-xs font-semibold inline-flex items-center gap-2 ${
                    theme.isLightCard
                      ? 'bg-slate-900 text-white border-slate-800 hover:bg-slate-800'
                      : 'bg-white/[0.08] hover:bg-white/[0.15] border-white/15 text-white'
                  }`}
                >
                  <AtSign className="w-4 h-4 text-[#42D9E8]" />
                  Instagram
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* About, Guest Lectures, Recruitment Roles & Visual Gallery */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-6">
            <div
              className={`rounded-3xl border p-6 space-y-4 ${
                activeClub.id === 'gdg'
                  ? 'bg-white text-slate-900 border-slate-200'
                  : activeClub.id === 'gfg'
                  ? 'bg-white text-slate-900 border-emerald-400/50'
                  : 'bg-white/[0.04] border-white/10 text-white'
              }`}
            >
              <h2 className="font-display text-xl font-bold">About &amp; Areas of Focus</h2>
              <p
                className={`text-sm leading-relaxed ${
                  activeClub.id === 'gdg' || activeClub.id === 'gfg' ? 'text-slate-700' : 'text-slate-300'
                }`}
              >
                {activeClub.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {activeClub.focusAreas.map((area, aIdx) => {
                  const googleChipColors = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];
                  return (
                    <span
                      key={area}
                      style={
                        activeClub.id === 'gdg'
                          ? {
                              borderColor: googleChipColors[aIdx % 4],
                              color: googleChipColors[aIdx % 4] === '#FBBC05' ? '#B45309' : googleChipColors[aIdx % 4],
                              backgroundColor: `${googleChipColors[aIdx % 4]}14`,
                            }
                          : activeClub.id === 'gfg'
                          ? { backgroundColor: '#2F8D4618', borderColor: '#2F8D46', color: '#1B6A30' }
                          : { borderColor: `${activeClub.accentFrom}55`, backgroundColor: `${activeClub.accentFrom}1A` }
                      }
                      className="px-3 py-1.5 rounded-xl border text-xs font-bold"
                    >
                      {area}
                    </span>
                  );
                })}
              </div>
              <div
                className={`pt-2 text-[11px] inline-flex items-center gap-1.5 ${
                  activeClub.id === 'gdg' || activeClub.id === 'gfg' ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" style={{ color: activeClub.accentFrom }} />
                {activeClub.verifiedNote}
              </div>
            </div>

            {/* Guest Lectures Option Inside Club */}
            <div
              className="relative overflow-hidden rounded-3xl border p-6 space-y-4"
              style={{
                background: `linear-gradient(135deg, ${activeClub.accentFrom}22, #0B0C18)`,
                borderColor: `${activeClub.accentFrom}45`,
              }}
            >
              <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <Mic2 className="w-4 h-4" style={{ color: activeClub.accentText }} />
                Guest Lectures &amp; Expert Talks
              </div>
              {activeClub.guestLectures.length === 0 ? (
                <p className="text-xs text-slate-300">
                  Upcoming speaker series &amp; stage mentorship sessions announced inside {activeClub.shortName} workshops &amp; events.
                </p>
              ) : (
                <div className="space-y-3">
                  {activeClub.guestLectures.map((gl) => (
                    <div
                      key={gl.id}
                      className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display font-bold text-sm text-white">{gl.title}</span>
                        <span
                          className="px-2 py-0.5 rounded font-mono text-[10px] font-bold"
                          style={{ backgroundColor: `${activeClub.accentFrom}30`, color: activeClub.accentText }}
                        >
                          {gl.format}
                        </span>
                      </div>
                      <div className="text-xs text-amber-300 font-semibold flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5" />
                        {gl.speaker} • {gl.role}
                      </div>
                      <p className="text-xs text-slate-300">{gl.topic}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Club Recruitment + Past Club Events Archive */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 space-y-3">
                <div
                  className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                  style={{ color: activeClub.accentText }}
                >
                  <BellRing className="w-3.5 h-3.5" />
                  Club Recruitment (Apply)
                </div>
                <p className="text-xs text-slate-400">{activeClub.recruitmentNote}</p>
                <div className="flex flex-wrap gap-1.5">
                  {activeClub.openRoles.map((role) => {
                    const key = `${activeClub.id}::${role}`;
                    const applied = appliedRoles.includes(key);
                    return (
                      <ClubSpecialtyButton
                        key={key}
                        clubId={activeClub.id}
                        onClick={() => onToggleRoleApply(key)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition ${
                          applied
                            ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                            : 'bg-white/[0.06] border-white/15 text-slate-100 hover:bg-white/[0.14]'
                        }`}
                      >
                        {applied ? `✓ Applied: ${role}` : `+ Apply: ${role}`}
                      </ClubSpecialtyButton>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5" style={{ color: activeClub.accentFrom }} />
                  Previous Club Events
                </div>
                <div className="space-y-2.5">
                  {activeClub.pastEvents.map((pe) => (
                    <div key={pe.title} className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-0.5">
                      <div className="text-xs font-bold text-white">{pe.title}</div>
                      <div className="text-[10px] font-mono" style={{ color: activeClub.accentText }}>
                        {pe.term}
                      </div>
                      <p className="text-[11px] text-slate-400">{pe.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Photo & Logo Visual Moments Gallery */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 space-y-4">
              <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <ImageIcon className="w-4 h-4" style={{ color: activeClub.accentText }} />
                Visual Moments &amp; Club Gallery
              </div>
              <div className="space-y-3">
                {activeClub.galleryCaptions.map((g) => (
                  <div
                    key={g.title}
                    className={`relative h-36 rounded-2xl overflow-hidden bg-gradient-to-r ${g.gradient} border border-white/15 p-4 flex items-end justify-between group`}
                  >
                    {g.imagePath && (
                      <img
                        src={g.imagePath}
                        alt={g.title}
                        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                    <span className="relative font-display font-bold text-sm text-white">{g.title}</span>
                    <span
                      className="relative text-[10px] font-mono bg-black/70 border border-white/20 px-2.5 py-0.5 rounded-md font-bold"
                      style={{ color: activeClub.accentText }}
                    >
                      {activeClub.shortName}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Club Highlights &amp; Notices
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {activeClub.pastHighlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
                {activeClub.announcements.map((a) => (
                  <li key={a}>• {a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Club Events + Filter */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-white">
              Club Workshops, Competitions &amp; Lectures ({filteredClubEvents.length})
            </h2>
            <div className="flex flex-wrap gap-1.5 bg-white/[0.04] border border-white/10 p-1 rounded-xl text-xs">
              {(['all', 'workshops', 'hackathons', 'lectures'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setClubEventFilter(tab)}
                  className={`px-3 py-1.5 rounded-lg font-semibold capitalize cursor-pointer ${
                    clubEventFilter === tab ? 'bg-[#635BFF] text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab === 'all' ? 'All' : tab}
                </button>
              ))}
            </div>
          </div>

          {filteredClubEvents.length === 0 ? (
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-8 text-center text-xs text-slate-400">
              No events under this filter for {activeClub.shortName}. Switch to All to see everything.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredClubEvents.map((evt, idx) => (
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
      </motion.div>
    );
  }

  return (
    <div className="space-y-10 pb-12">
      {/* COSMIC CLUB DIRECTORY HERO WITH REAL CLUB LOGOS & GENERATED ARTWORKS */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#635BFF]/28 via-[#080912] to-[#42D9E8]/22 border border-white/15 p-7 sm:p-10 space-y-6"
      >
        <div className="pointer-events-none absolute -right-8 -top-8 w-[460px] h-[460px] opacity-25 grid grid-cols-3 gap-3 rotate-12">
          <img src="/logos/girlscript.png" alt="" className="w-full h-full object-contain rounded-full" />
          <img src="/generated/menace-dance.jpg" alt="" className="w-full h-full object-cover rounded-2xl" />
          <img src="/logos/gfg.png" alt="" className="w-full h-full object-contain rounded-full" />
          <img src="/generated/coding-matrix.jpg" alt="" className="w-full h-full object-cover rounded-2xl" />
          <img src="/logos/mitverse-symbol.png" alt="" className="w-full h-full object-contain" />
          <img src="/generated/mac-culture.jpg" alt="" className="w-full h-full object-cover rounded-2xl" />
          <img src="/posters/sahaj-girlscript.jpg" alt="" className="w-full h-full object-cover rounded-2xl" />
          <img src="/logos/goonj.png" alt="" className="w-full h-full object-contain rounded-full" />
          <img src="/logos/mitaero.png" alt="" className="w-full h-full object-contain rounded-full" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060710]/95 via-[#060710]/75 to-transparent" />

        <div className="relative space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 border border-[#42D9E8]/40 text-xs font-mono font-bold text-[#42D9E8]">
            <img src="/logos/mitverse-symbol.png" alt="MITVERSE" className="w-4 h-4 object-contain" />
            MITVERSE CLUBS UNIVERSE • CUSTOM THEMES &amp; ANIMATIONS
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Explore Every Campus Club in Its Own Colors
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            GFG green &amp; white floating <code className="text-[#4ADE80]">0/1</code> binary matrix, GDG white + Google 4-color design energy, Menace hip-hop &amp; traditional dance stages, MAC theatre art, E-Cell ventures &amp; Aero telemetry!
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {clubs.map((c) => (
              <ClubSpecialtyButton
                key={c.id}
                clubId={c.id}
                onClick={() => onSelectClub(c.id)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/85 border border-white/15 transition"
              >
                <ClubAvatar club={c} size="sm" />
                <span className="text-xs font-bold text-slate-100">{c.shortName}</span>
              </ClubSpecialtyButton>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { id: 'all' as const, label: `All Clubs (${clubs.length})` },
              { id: 'tech' as const, label: `Tech & E-Cell (${clubs.filter((c) => c.kind === 'tech').length})` },
              { id: 'community' as const, label: `Dance, Arts & Social (${clubs.filter((c) => c.kind === 'community').length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setScopeTab(t.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  scopeTab === t.id
                    ? 'bg-gradient-to-r from-[#635BFF] to-[#42D9E8] text-slate-950 shadow-lg'
                    : 'bg-black/45 border border-white/15 text-slate-300 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* SIGNATURE COLORED CLUB CARDS WITH SPECIALTY BACKGROUND ANIMATIONS & CUSTOM VISUALS */}
      <div className="grid md:grid-cols-2 gap-6">
        {scopedClubs.map((club, idx) => {
          const isFollowing = followedClubs.includes(club.id);
          const clubEvents = events.filter((e) => e.clubId === club.id);
          const theme = getClubHeroTheme(club);

          return (
            <motion.div
              key={club.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className={`relative overflow-hidden rounded-3xl border p-6 flex flex-col justify-between gap-5 shadow-2xl transition-colors ${theme.surfaceClass}`}
              style={
                theme.isLightCard ||
                club.id === 'gfg' ||
                club.id === 'menace' ||
                club.id === 'mac' ||
                club.id === 'ecell' ||
                club.id === 'mitaero' ||
                club.id === 'goonj' ||
                club.id === 'nss' ||
                club.id === 'kartavya'
                  ? undefined
                  : {
                      background: `linear-gradient(145deg, ${club.accentFrom}24, #090A14 58%, ${club.accentTo}20)`,
                    }
              }
            >
              {/* Per-Club Animated Specialty Background (0/1 Binary, Dance Equalizer, Google Nodes, etc.) */}
              <ClubSpecialtyBackground clubId={club.id} />

              {/* Real Artwork / Motion Watermark Background */}
              <motion.img
                src={theme.bgVisual}
                alt=""
                aria-hidden="true"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-4 -bottom-4 w-56 h-56 select-none object-cover rounded-3xl opacity-28"
              />
              {!theme.isLightCard && (
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              )}

              <div className="relative z-10 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <ClubAvatar club={club} size="lg" />
                    <div>
                      <h2 className="font-display text-xl font-extrabold">{club.name}</h2>
                      <p className={`text-xs mt-0.5 ${theme.subTextClass}`}>{club.tagline}</p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold shrink-0 ${theme.badgeClass}`}>
                    {club.kind === 'tech' ? 'TECH / E-CELL' : 'ARTS / SOCIAL'}
                  </span>
                </div>

                <p className={`text-xs leading-relaxed ${theme.subTextClass}`}>{club.description}</p>

                {clubEvents.length > 0 && (
                  <div
                    className={`rounded-2xl border p-3 space-y-1.5 ${
                      theme.isLightCard ? 'bg-slate-100 border-slate-200' : 'bg-black/50 border-white/10'
                    }`}
                  >
                    <div
                      className="text-[10px] font-mono uppercase tracking-wider font-bold"
                      style={{ color: theme.isLightCard ? '#4285F4' : club.accentText }}
                    >
                      Featured Events &amp; Workshops ({clubEvents.length})
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {clubEvents.slice(0, 2).map((evt) => (
                        <button
                          key={evt.id}
                          type="button"
                          onClick={() => onOpenEvent(evt.id)}
                          className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold truncate max-w-full cursor-pointer transition ${
                            theme.isLightCard
                              ? 'bg-white border-slate-300 text-slate-900 hover:bg-blue-50'
                              : 'bg-white/[0.06] hover:bg-white/[0.14] border-white/10 text-white'
                          }`}
                        >
                          {evt.title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {club.focusAreas.map((f) => (
                    <span
                      key={f}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold ${
                        theme.isLightCard
                          ? 'bg-slate-100 border-slate-300 text-slate-800'
                          : 'bg-white/[0.06] border-white/10 text-slate-200'
                      }`}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className={`relative z-10 pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                  theme.isLightCard ? 'border-slate-200' : 'border-white/10'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ClubSpecialtyButton
                    clubId={club.id}
                    onClick={() => onSelectClub(club.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition shadow-md ${
                      club.id === 'gdg'
                        ? 'bg-[#4285F4] text-white'
                        : club.id === 'gfg'
                        ? 'bg-white text-[#1B6A30]'
                        : 'bg-gradient-to-r from-[#635BFF] to-[#42D9E8] text-slate-950'
                    }`}
                  >
                    Open {club.shortName} ({clubEvents.length} events • {club.openRoles.length} roles)
                  </ClubSpecialtyButton>

                  <button
                    type="button"
                    onClick={() => onToggleFollow(club.id)}
                    className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      isFollowing
                        ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-400'
                        : theme.isLightCard
                        ? 'bg-slate-900 text-white border-slate-800'
                        : 'bg-black/45 border-white/15 text-slate-200 hover:bg-white/[0.10]'
                    }`}
                  >
                    {isFollowing ? 'Following ✓' : 'Follow'}
                  </button>
                </div>

                {club.instagramUrl && (
                  <a
                    href={club.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`text-xs font-mono font-bold hover:underline inline-flex items-center gap-1 ${
                      theme.isLightCard ? 'text-[#EA4335]' : 'text-[#42D9E8]'
                    }`}
                  >
                    <AtSign className="w-3.5 h-3.5" />
                    {club.instagramHandle}
                  </a>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
