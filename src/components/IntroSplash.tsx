import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface IntroSplashProps {
  onFinish: () => void;
}

export function IntroSplash({ onFinish }: IntroSplashProps) {
  const [wordVisible, setWordVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const symbolRef = useRef<HTMLImageElement | null>(null);
  const trailRef = useRef<SVGCircleElement | null>(null);
  const doneRef = useRef(false);

  const finishNow = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setFading(true);
    window.setTimeout(() => {
      onFinish();
    }, 450);
  };

  useEffect(() => {
    let rafId = 0;
    const start = performance.now() + 220;
    const lap = 1650;
    const radius = Math.min(window.innerWidth, window.innerHeight) * 0.18;

    const frame = (now: number) => {
      const symbol = symbolRef.current;
      const trail = trailRef.current;
      if (!symbol || !trail) {
        rafId = requestAnimationFrame(frame);
        return;
      }

      if (now < start) {
        rafId = requestAnimationFrame(frame);
        return;
      }

      symbol.style.opacity = String(Math.min(1, (now - start) / 360));
      const t = Math.min(1, (now - start) / lap);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const angle = eased * Math.PI * 2;

      symbol.style.transform = `translate(${Math.sin(angle) * radius}px, ${(1 - Math.cos(angle)) * radius}px)`;
      trail.style.strokeDasharray = `${Math.max(0, eased * 312)} 314`;

      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        symbol.style.transform = 'translate(0px, 0px)';
        trail.style.opacity = '0';
        setWordVisible(true);
        window.setTimeout(finishNow, 950);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle Cosmic Radial Glow Matching Logo Colors (#635BFF -> #42D9E8) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(99,91,255,0.22) 0%, rgba(66,217,232,0.08) 34%, #000 72%)',
        }}
      />

      <div className="relative w-[min(34vmin,330px)] -translate-y-4">
        <div className="relative">
          <svg
            viewBox="0 0 100 100"
            className="pointer-events-none absolute left-1/2 top-1/2 w-[40vmin] h-[40vmin] max-w-[80vw] max-h-[80vh] -translate-x-1/2 -translate-y-1/2 overflow-visible"
          >
            <defs>
              <linearGradient id="mitverseIntroGrad">
                <stop offset="0%" stopColor="#635BFF" />
                <stop offset="100%" stopColor="#42D9E8" />
              </linearGradient>
            </defs>
            <circle
              ref={trailRef}
              cx="50"
              cy="50"
              r="49.7"
              transform="rotate(-90 50 50)"
              fill="none"
              stroke="url(#mitverseIntroGrad)"
              strokeWidth="0.45"
              strokeLinecap="round"
              strokeDasharray="0 314"
              className="opacity-65 transition-opacity duration-300"
            />
          </svg>

          <img
            ref={symbolRef}
            src="/logos/mitverse-symbol.png"
            alt="MITVERSE emblem"
            style={{
              opacity: 0,
              filter: 'drop-shadow(0 0 16px #635bff88) drop-shadow(0 0 36px #42d9e844)',
            }}
            className="relative z-10 block w-full h-auto will-change-transform"
          />
        </div>

        <img
          src="/logos/mitverse-wordmark.png"
          alt="MITVERSE"
          className={`block w-[139.7%] max-w-none -ml-[19.85%] pt-2 transition-all duration-500 ${
            wordVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        />

        <div
          className={`mt-5 text-center text-[11px] font-mono tracking-[0.28em] text-[#42D9E8]/85 transition-opacity duration-500 ${
            wordVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          DISCOVER · CONNECT · EXPERIENCE
        </div>
      </div>

      <button
        type="button"
        onClick={finishNow}
        className="fixed right-5 bottom-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/20 text-xs font-semibold text-slate-200 transition cursor-pointer"
      >
        Skip to Sign In
        <ArrowRight className="w-3.5 h-3.5 text-[#42D9E8]" />
      </button>
    </div>
  );
}
