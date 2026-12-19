import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LogOut,
  Mail,
  ShieldAlert,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { ClubAvatar } from '../components/ClubAvatar';
import type { CamporaEvent, ClubProfile, UserProfile } from '../types/campora';

interface ProfilePageProps {
  user: UserProfile;
  events: CamporaEvent[];
  clubs: ClubProfile[];
  interestedIds: string[];
  registeredIds: string[];
  followedClubs: string[];
  onSaveUser: (u: UserProfile) => void;
  onOpenEvent: (eventId: string) => void;
  onReplayIntro?: () => void;
}

const INTEREST_OPTIONS = [
  'Artificial Intelligence',
  'Gaming & Esports',
  'Hackathons',
  'UI/UX design',
  'Web development',
  'Cloud and DevOps',
  'Cybersecurity',
  'Sports & Athletics',
  'Music & Cultural',
  'Social Service',
];

export function ProfilePage({
  user,
  events,
  clubs,
  interestedIds,
  registeredIds,
  followedClubs,
  onSaveUser,
  onOpenEvent,
  onReplayIntro,
}: ProfilePageProps) {
  const [name, setName] = useState(user.name === 'Student Explorer' ? '' : user.name);
  const [prn, setPrn] = useState(user.prn);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetNotice, setResetNotice] = useState('');

  function handleDemoLogin(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim() || 'MIT AOE Student';
    const cleanPrn = prn.trim().toUpperCase();
    const cleanEmail = email.trim().toLowerCase();

    if (!/^[A-Z0-9]{8,16}$/.test(cleanPrn)) {
      setError('Enter a valid PRN (8–16 alphanumeric characters, e.g., PRN2026MIT001).');
      return;
    }
    if (!cleanEmail.endsWith('@mitaoe.ac.in')) {
      setError('Please enter an @mitaoe.ac.in college email address.');
      return;
    }
    if (password.length < 6) {
      setError('Create a local demo password of at least 6 characters.');
      return;
    }

    setError('');
    onSaveUser({
      ...user,
      name: cleanName,
      prn: cleanPrn,
      email: cleanEmail,
      isDemoAuthenticated: true,
    });
  }

  function toggleInterest(tag: string) {
    const exists = user.interests.includes(tag);
    const updated = exists ? user.interests.filter((t) => t !== tag) : [...user.interests, tag];
    onSaveUser({ ...user, interests: updated });
  }

  if (!user.isDemoAuthenticated) {
    const orbitClubs = clubs.filter((c) => c.logoPath).slice(0, 6);

    return (
      <div className="relative py-6 sm:py-10 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* LEFT: INSANE MOTION-RICH ORBITAL SHOWCASE */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#635BFF]/15 border border-[#42D9E8]/35 text-xs font-bold text-[#42D9E8]">
                <ShieldAlert className="w-3.5 h-3.5" />
                MITVERSE Competition Demo Session
              </div>
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-[11px] font-semibold text-slate-200 cursor-pointer transition"
                >
                  Replay Intro Preview ↻
                </button>
              )}
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl font-extrabold text-white leading-[1.04]">
              Enter the{' '}
              <span className="bg-gradient-to-r from-[#635BFF] via-[#3B82F6] to-[#42D9E8] bg-clip-text text-transparent">
                MITVERSE
              </span>{' '}
              Campus Dimension.
            </h1>

            {/* Motion Orbital Showcase Card Matching Official MITVERSE Logo */}
            <div className="relative h-64 rounded-3xl bg-gradient-to-br from-[#635BFF]/20 via-[#070812] to-[#42D9E8]/15 border border-white/15 overflow-hidden flex items-center justify-center">
              {/* Rotating Orbital Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="absolute w-56 h-56 rounded-full border border-dashed border-[#635BFF]/55"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute w-40 h-40 rounded-full border border-[#42D9E8]/45"
              />

              {/* Center Official MITVERSE Emblem */}
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 flex flex-col items-center gap-1.5"
              >
                <img
                  src="/logos/mitverse-symbol.png"
                  alt="MITVERSE emblem"
                  className="w-20 h-20 object-contain drop-shadow-[0_0_24px_rgba(99,91,255,0.65)]"
                />
                <img
                  src="/logos/mitverse-wordmark.png"
                  alt="MITVERSE"
                  className="h-4 w-auto object-contain"
                />
              </motion.div>

              {/* Floating Club Logos */}
              {orbitClubs.map((club, idx) => {
                const positions = [
                  'top-4 left-6',
                  'top-5 right-7',
                  'bottom-5 left-8',
                  'bottom-4 right-8',
                  'top-1/2 left-4 -translate-y-1/2',
                  'top-1/2 right-4 -translate-y-1/2',
                ];
                return (
                  <motion.div
                    key={club.id}
                    animate={{ y: idx % 2 === 0 ? [-5, 5, -5] : [5, -5, 5] }}
                    transition={{ duration: 3.4 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                    className={`absolute ${positions[idx]}`}
                  >
                    <ClubAvatar club={club} size="sm" />
                  </motion.div>
                );
              })}

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {(['Clubs', 'Events', 'Gaming', 'Nakshatra'] as const).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-black/65 border border-[#42D9E8]/25 text-[10px] font-mono font-bold text-[#42D9E8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Sign in with your PRN and <code className="text-orange-300">@mitaoe.ac.in</code> email to enter MITVERSE and unlock Clubs, E-Cell, Campus Chat, Events &amp; STEAVE/ALEX Voice AI.
            </p>
          </motion.div>

          {/* RIGHT: CINEMATIC LOGIN CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-6 rounded-3xl bg-[#0D0D18]/95 border border-white/15 p-6 sm:p-8 shadow-2xl space-y-5"
          >
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold text-white">Student Demo Sign-In</h2>
              <p className="text-xs text-slate-400">
                Validates PRN, @mitaoe.ac.in email &amp; your local session passcode (no shared password).
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-2xl bg-rose-500/15 border border-rose-400/40 text-xs font-semibold text-rose-200">
                {error}
              </div>
            )}

            {forgotOpen ? (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-300">
                    College Email for Demo Reset Note
                  </label>
                  <input
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="yourname@mitaoe.ac.in"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
                  />
                </div>
                {resetNotice && (
                  <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-xs text-emerald-200">
                    {resetNotice}
                  </div>
                )}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setResetNotice(
                        resetEmail.toLowerCase().endsWith('@mitaoe.ac.in')
                          ? `Demo notice: Enter any 6+ char passcode for ${resetEmail} to start a fresh local session.`
                          : 'Enter a valid @mitaoe.ac.in address first.'
                      )
                    }
                    className="flex-1 py-3 rounded-xl bg-violet-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Simulate Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotOpen(false);
                      setResetNotice('');
                    }}
                    className="px-4 py-3 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-semibold cursor-pointer"
                  >
                    Back
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleDemoLogin} className="space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-300">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tushar Parihar"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-300">MIT AOE PRN</label>
                    <input
                      type="text"
                      required
                      value={prn}
                      onChange={(e) => setPrn(e.target.value)}
                      placeholder="PRN2026MIT001"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm font-mono text-white focus:outline-none focus:border-violet-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-300">College Email</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@mitaoe.ac.in"
                        className="w-full pl-10 pr-3 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold text-slate-300">
                      Session Password (6+ chars)
                    </label>
                    <button
                      type="button"
                      onClick={() => setForgotOpen(true)}
                      className="text-[11px] font-semibold text-orange-400 hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create your session password"
                      className="w-full pl-10 pr-12 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label="Toggle password visibility"
                      className="absolute right-3 top-3 text-slate-400 hover:text-white cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-orange-500 text-white font-display font-bold text-sm shadow-lg shadow-violet-600/30 cursor-pointer"
                >
                  Enter MITVERSE Demo Session →
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    );
  }

  const regEvents = events.filter((e) => registeredIds.includes(e.id));
  const intEvents = events.filter((e) => interestedIds.includes(e.id));
  const myClubs = clubs.filter((c) => followedClubs.includes(c.id));

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-gradient-to-r from-violet-950/60 via-[#0E0E1A] to-orange-950/30 border border-white/15 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-orange-500 flex items-center justify-center font-editorial font-extrabold text-2xl text-white shadow-xl">
            {user.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-[10px] font-bold text-emerald-300">
              <UserCheck className="w-3 h-3" />
              MITVERSE Demo Session Active
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">{user.name}</h1>
            <div className="text-xs font-mono text-slate-300">
              {user.prn} • {user.email}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSaveUser({ ...user, isDemoAuthenticated: false })}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-rose-500/20 border border-white/15 text-xs font-bold text-slate-200 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4 text-rose-400" />
          Sign Out Demo
        </button>
      </motion.div>

      <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 space-y-4">
        <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
          <Sparkles className="w-4 h-4 text-orange-400" />
          Your MITVERSE Interests (Personalizes Home Recommendations)
        </div>
        <div className="flex flex-wrap gap-2">
          {INTEREST_OPTIONS.map((tag) => {
            const active = user.interests.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleInterest(tag)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-violet-600 border-violet-400 text-white'
                    : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {active ? '✓ ' : '+ '}
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            Demo Registered ({regEvents.length})
          </div>
          {regEvents.length === 0 ? (
            <p className="text-xs text-slate-500">No simulated registrations yet.</p>
          ) : (
            <div className="space-y-2">
              {regEvents.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => onOpenEvent(e.id)}
                  className="w-full p-3 rounded-xl bg-black/30 hover:bg-white/[0.06] border border-white/10 text-left text-xs font-bold text-white cursor-pointer"
                >
                  {e.title}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-orange-300">
            Interested Events ({intEvents.length})
          </div>
          {intEvents.length === 0 ? (
            <p className="text-xs text-slate-500">Mark any event Interested to save it here.</p>
          ) : (
            <div className="space-y-2">
              {intEvents.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => onOpenEvent(e.id)}
                  className="w-full p-3 rounded-xl bg-black/30 hover:bg-white/[0.06] border border-white/10 text-left text-xs font-bold text-white cursor-pointer"
                >
                  {e.title}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-violet-300">
            Followed Clubs ({myClubs.length})
          </div>
          {myClubs.length === 0 ? (
            <p className="text-xs text-slate-500">Follow clubs inside Tech Clubs or Communities.</p>
          ) : (
            <div className="space-y-2">
              {myClubs.map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-xl bg-black/30 border border-white/10 text-xs font-bold text-white"
                >
                  {c.name}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
