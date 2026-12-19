import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface ClubBgEffectsProps {
  clubId: string;
}

const BINARY_TOKENS = ['0', '1', '</>', '{ }', '01', '10', 'O(1)', '&&', '=>', '0110'];
const CODE_TOKENS = ['{ }', '<AI/>', 'py', 'git', '01', 'def()', 'API'];
const ECELL_TOKENS = ['MVP', '10x', '₹', 'PITCH', 'IDEA', 'SEED'];

export function ClubSpecialtyBackground({ clubId }: ClubBgEffectsProps) {
  // GFG & GirlScript: Floating 0 1 & Code Particles + Matrix glow
  if (clubId === 'gfg' || clubId === 'girlscript') {
    const tokens = clubId === 'gfg' ? BINARY_TOKENS : CODE_TOKENS;
    const textCls = clubId === 'gfg' ? 'text-[#22C55E]' : 'text-orange-300';
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
        {tokens.map((tok, idx) => (
          <motion.span
            key={tok + idx}
            initial={{ y: '110%', opacity: 0 }}
            animate={{
              y: ['105%', '-15%'],
              opacity: [0, 0.45, 0.45, 0],
            }}
            transition={{
              duration: 5.5 + (idx % 4) * 1.3,
              repeat: Infinity,
              delay: idx * 0.45,
              ease: 'linear',
            }}
            style={{ left: `${6 + (idx * 9.3) % 88}%` }}
            className={`absolute font-mono font-extrabold text-xs sm:text-sm ${textCls}`}
          >
            {tok}
          </motion.span>
        ))}
      </div>
    );
  }

  // GDG: Crisp White + Google 4-Color Floating Nodes & Brackets
  if (clubId === 'gdg') {
    const googleNodes = [
      { label: '<', color: '#4285F4', left: '12%' },
      { label: '/>', color: '#EA4335', left: '28%' },
      { label: 'UI', color: '#FBBC05', left: '52%' },
      { label: '⚡', color: '#34A853', left: '72%' },
      { label: '{ }', color: '#4285F4', left: '86%' },
    ];
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
        <div
          className="absolute inset-x-0 top-0 h-1"
          style={{
            background: 'linear-gradient(90deg, #4285F4 0%, #EA4335 33%, #FBBC05 66%, #34A853 100%)',
          }}
        />
        {googleNodes.map((n, idx) => (
          <motion.span
            key={n.label + idx}
            animate={{ y: [-6, 10, -6], opacity: [0.3, 0.75, 0.3] }}
            transition={{ duration: 3.5 + idx * 0.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ left: n.left, top: `${18 + (idx % 3) * 24}%`, color: n.color }}
            className="absolute font-mono font-extrabold text-sm sm:text-base drop-shadow"
          >
            {n.label}
          </motion.span>
        ))}
      </div>
    );
  }

  // Menace Dance & Goonj Music: Live Animated Rhythm & Stage Equalizer Bars
  if (clubId === 'menace' || clubId === 'goonj') {
    const barCount = 14;
    const barGradient =
      clubId === 'menace'
        ? 'from-pink-500 via-fuchsia-400 to-violet-500'
        : 'from-amber-400 via-orange-500 to-indigo-500';
    return (
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 flex items-end justify-around px-6 opacity-35"
        aria-hidden="true"
      >
        {Array.from({ length: barCount }).map((_, idx) => (
          <motion.div
            key={idx}
            animate={{
              height: ['18%', `${38 + ((idx * 17) % 58)}%`, '22%'],
            }}
            transition={{
              duration: 0.75 + (idx % 4) * 0.22,
              repeat: Infinity,
              repeatType: 'reverse',
              delay: idx * 0.08,
            }}
            className={`w-1.5 sm:w-2 rounded-t-full bg-gradient-to-t ${barGradient}`}
          />
        ))}
      </div>
    );
  }

  // MITAOE Aero: Rotating Radar & Telemetry Sweeps
  if (clubId === 'mitaero') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-12 -top-12 w-56 h-56 rounded-full border border-dashed border-cyan-400/35"
        />
        <motion.div
          animate={{ x: ['-15%', '115%'] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 left-0 w-16 h-0.5 bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-60"
        />
      </div>
    );
  }

  // E-Cell: Rising Venture Spark Tokens
  if (clubId === 'ecell') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
        {ECELL_TOKENS.map((tok, idx) => (
          <motion.span
            key={tok}
            animate={{ y: ['110%', '-15%'], opacity: [0, 0.45, 0] }}
            transition={{ duration: 6 + idx * 0.6, repeat: Infinity, delay: idx * 0.5, ease: 'linear' }}
            style={{ left: `${10 + idx * 15}%` }}
            className="absolute font-mono font-bold text-xs text-amber-300"
          >
            {tok}
          </motion.span>
        ))}
      </div>
    );
  }

  // MAC, NSS, Kartavya: Warm Cultural Spotlight / Soft Ripple Rings
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.18, 0.36, 0.18] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full border border-amber-300/35"
      />
    </div>
  );
}

interface ClubSpecialtyButtonProps {
  clubId: string;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}

export function ClubSpecialtyButton({
  clubId,
  onClick,
  children,
  className = '',
}: ClubSpecialtyButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className={`group relative overflow-hidden cursor-pointer ${className}`}
    >
      {/* Specialty Hover Overlay Animation Per Club */}
      {(clubId === 'gfg' || clubId === 'girlscript') && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-around font-mono text-[10px] font-bold text-white/30"
        >
          <span className="animate-bounce">0</span>
          <span>1</span>
          <span className="animate-pulse">&lt;/&gt;</span>
          <span>01</span>
        </span>
      )}

      {clubId === 'gdg' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1 opacity-80 group-hover:opacity-100 group-hover:h-1.5 transition-all"
          style={{
            background: 'linear-gradient(90deg, #4285F4, #EA4335, #FBBC05, #34A853)',
          }}
        />
      )}

      {(clubId === 'menace' || clubId === 'goonj') && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-1 flex items-end gap-0.5 opacity-0 group-hover:opacity-90 transition-opacity"
        >
          <span className="w-1 h-2 bg-white/80 rounded-full animate-bounce" />
          <span className="w-1 h-3.5 bg-white/90 rounded-full animate-pulse" />
          <span className="w-1 h-2.5 bg-white/80 rounded-full animate-bounce" />
        </span>
      )}

      {clubId === 'mitaero' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-cyan-200/40 to-transparent skew-x-12 group-hover:translate-x-[320%] transition-transform duration-700"
        />
      )}

      {clubId === 'ecell' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
        />
      )}

      <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
    </motion.button>
  );
}
