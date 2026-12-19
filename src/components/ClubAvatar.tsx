import type { ClubProfile } from '../types/campora';

interface ClubAvatarProps {
  club: Pick<ClubProfile, 'id' | 'name' | 'logoPath' | 'monogram' | 'accentFrom' | 'accentTo'>;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const SIZE_CLASSES = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-12 h-12 text-sm',
  lg: 'w-16 h-16 text-lg',
  xl: 'w-20 h-20 text-xl',
};

export function ClubAvatar({ club, size = 'md' }: ClubAvatarProps) {
  const cls = SIZE_CLASSES[size];

  // GDG Signature: Crisp White Badge + Official Google 4-Color Ring & Brackets
  if (club.id === 'gdg') {
    return (
      <div
        className={`${cls} rounded-full p-[2.5px] shrink-0 shadow-lg`}
        style={{
          background: 'conic-gradient(#4285F4 0deg 90deg, #EA4335 90deg 180deg, #FBBC05 180deg 270deg, #34A853 270deg 360deg)',
        }}
        title="GDG Google Colors"
      >
        <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-mono font-extrabold tracking-tighter">
          <span style={{ color: '#EA4335' }}>&lt;</span>
          <span style={{ color: '#4285F4' }}>G</span>
          <span style={{ color: '#34A853' }}>/</span>
          <span style={{ color: '#FBBC05' }}>&gt;</span>
        </div>
      </div>
    );
  }

  // GFG Signature: White crest wrapped in GFG Green ring
  if (club.id === 'gfg' && club.logoPath) {
    return (
      <div
        className={`${cls} rounded-full p-[2.5px] shrink-0 shadow-lg shadow-emerald-600/30`}
        style={{
          background: 'linear-gradient(135deg, #2F8D46, #FFFFFF)',
        }}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-white">
          <img
            src={club.logoPath}
            alt={`${club.name} official logo`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  if (club.logoPath) {
    return (
      <div
        className={`${cls} rounded-full overflow-hidden border-2 shrink-0 shadow-lg bg-black/60`}
        style={{ borderColor: club.accentFrom }}
      >
        <img
          src={club.logoPath}
          alt={`${club.name} official logo`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`${cls} rounded-full flex items-center justify-center font-display font-extrabold text-white border-2 border-white/30 shrink-0 shadow-lg`}
      style={{
        background: `linear-gradient(135deg, ${club.accentFrom}, ${club.accentTo})`,
      }}
      title={`${club.name} monogram`}
    >
      {club.monogram || club.name.slice(0, 2).toUpperCase()}
    </div>
  );
}
