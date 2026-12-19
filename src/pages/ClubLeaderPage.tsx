import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, PlusCircle, Send, Sparkles } from 'lucide-react';
import type { CampusBlockId, ClubApplication, ClubProfile, UserProfile } from '../types/campora';

interface ClubLeaderPageProps {
  clubs: ClubProfile[];
  applications: ClubApplication[];
  appliedRoles: string[];
  user: UserProfile;
  onSubmitApplication: (app: ClubApplication) => void;
  onToggleRoleApply: (roleKey: string) => void;
}

export function ClubLeaderPage({
  clubs,
  applications,
  appliedRoles,
  user,
  onSubmitApplication,
  onToggleRoleApply,
}: ClubLeaderPageProps) {
  const [clubName, setClubName] = useState('');
  const [applicantName, setApplicantName] = useState(
    user.name === 'Student Explorer' ? '' : user.name
  );
  const [prn, setPrn] = useState(user.prn);
  const [category, setCategory] = useState<ClubApplication['category']>('Tech Club');
  const [preferredBlock, setPreferredBlock] = useState<CampusBlockId>('E');
  const [instagramHandle, setInstagramHandle] = useState('');
  const [vision, setVision] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!clubName.trim() || !vision.trim()) return;
    const newApp: ClubApplication = {
      id: 'app-' + Date.now(),
      clubName: clubName.trim(),
      applicantName: applicantName.trim() || 'MIT AOE Student Lead',
      prn: prn.trim() || 'PRN2026MIT001',
      category,
      preferredBlock,
      vision: vision.trim(),
      instagramHandle: instagramHandle.trim() || undefined,
      submittedAt: 'Saved locally (Demo)',
    };
    onSubmitApplication(newApp);
    setClubName('');
    setVision('');
    setInstagramHandle('');
    setSubmittedNotice(`Proposal for "${newApp.clubName}" saved to your local MITVERSE demo list!`);
  }

  return (
    <div className="space-y-10 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-orange-400">
          <Award className="w-4 h-4" />
          Student Leadership &amp; Club Creation
        </span>
        <h1 className="font-editorial text-3xl sm:text-5xl font-extrabold text-white">
          Club Leader &amp; Recruitment Hub
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl">
          Apply to launch a brand-new student club on campus or apply for open leadership &amp; recruitment roles in existing chapters.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left: Apply to Start/Lead Your Own Club */}
        <div className="lg:col-span-6 rounded-3xl bg-[#0E0E1A] border border-white/15 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <PlusCircle className="w-5 h-5 text-violet-400" />
            <h2 className="font-display text-2xl font-bold text-white">Apply to Get Your Club</h2>
          </div>

          {submittedNotice && (
            <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-xs font-semibold text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {submittedNotice}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-300">Proposed Club Name</label>
              <input
                type="text"
                required
                value={clubName}
                onChange={(e) => setClubName(e.target.value)}
                placeholder="e.g. MITAOE Cybersecurity Guild or Film Society"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">Leader Name</label>
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">PRN</label>
                <input
                  type="text"
                  required
                  value={prn}
                  onChange={(e) => setPrn(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm font-mono text-white focus:outline-none focus:border-violet-400"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">Club Domain</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ClubApplication['category'])}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B0B14] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
                >
                  <option value="Tech Club">Tech Club</option>
                  <option value="Gaming / Esports">Gaming / Esports</option>
                  <option value="Cultural / Music / Dance">Cultural / Music / Dance</option>
                  <option value="Social Community">Social Community</option>
                  <option value="Sports">Sports</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">
                  Preferred Activity Wing
                </label>
                <select
                  value={preferredBlock}
                  onChange={(e) => setPreferredBlock(e.target.value as CampusBlockId)}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B0B14] border border-white/15 text-sm text-white focus:outline-none focus:border-[#42D9E8]"
                >
                  <option value="E">Computer &amp; Tech Labs</option>
                  <option value="A">Engineering &amp; Aero Labs</option>
                  <option value="D">Seminar Halls &amp; Classrooms</option>
                  <option value="H">Main Grounds &amp; Cultural Arena</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-300">
                Instagram Handle (Optional)
              </label>
              <input
                type="text"
                value={instagramHandle}
                onChange={(e) => setInstagramHandle(e.target.value)}
                placeholder="@your_club_mitaoe"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-300">
                Club Vision, Planned Workshops &amp; Guest Lectures
              </label>
              <textarea
                rows={3}
                required
                value={vision}
                onChange={(e) => setVision(e.target.value)}
                placeholder="Describe what your club will organize for MIT AOE students..."
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-orange-500 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 hover:brightness-110 transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Submit Club Proposal (Local Demo)
            </button>
          </form>
        </div>

        {/* Right: Submitted Club Proposals + Open Club Recruitment Roles */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-400" />
                Submitted Club Proposals ({applications.length})
              </h2>
              <span className="text-[10px] font-mono text-slate-400">LocalStorage Demo</span>
            </div>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="p-4 rounded-2xl bg-black/35 border border-white/10 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm text-white">{app.clubName}</span>
                    <span className="px-2 py-0.5 rounded-md bg-[#635BFF]/20 text-[#42D9E8] font-mono text-[10px] font-bold">
                      {app.category}
                    </span>
                  </div>
                  <div className="text-[11px] text-orange-300 font-semibold">
                    Lead: {app.applicantName} ({app.prn})
                  </div>
                  <p className="text-xs text-slate-300">{app.vision}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Open Club Recruitment Roles (1-Click Demo Apply)
            </h2>
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {clubs.map((club) => (
                <div
                  key={club.id}
                  className="p-4 rounded-2xl bg-black/30 border border-white/10 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{club.name}</span>
                    <span className="text-[10px] font-mono text-[#42D9E8]">{club.openRoles.length} roles</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {club.openRoles.map((role) => {
                      const key = `${club.id}::${role}`;
                      const applied = appliedRoles.includes(key);
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => onToggleRoleApply(key)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                            applied
                              ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                              : 'bg-white/[0.05] border-white/10 text-slate-300 hover:bg-violet-600/30'
                          }`}
                        >
                          {applied ? `✓ Applied: ${role}` : `+ Apply: ${role}`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
