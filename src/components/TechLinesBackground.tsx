import type { CSSProperties } from 'react';
import './tech-lines.css';

type CssVarStyle = CSSProperties & {
  '--mv-dur'?: string;
  '--mv-delay'?: string;
};

export default function TechLinesBackground() {
  return (
    <>
      <div className="mv-bg" aria-hidden="true">
        <div className="mv-bg__grain" />
        <div className="mv-circuit mv-circuit--l">
          <svg viewBox="0 0 400 1000" preserveAspectRatio="xMinYMid slice" focusable="false">
            <g>
              <defs>
                <linearGradient id="mv-grad-p-l" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0">
                  <stop offset="0" stopColor="#635BFF" stopOpacity=".95" />
                  <stop offset=".65" stopColor="#635BFF" stopOpacity=".45" />
                  <stop offset="1" stopColor="#635BFF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="mv-grad-c-l" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0">
                  <stop offset="0" stopColor="#42D9E8" stopOpacity=".85" />
                  <stop offset=".65" stopColor="#42D9E8" stopOpacity=".38" />
                  <stop offset="1" stopColor="#42D9E8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="mv-line mv-line--p mv-line--faint" style={{ stroke: 'url(#mv-grad-p-l)' }} d="M0 40 L90 130 V140" />
              <path className="mv-line mv-line--p" style={{ stroke: 'url(#mv-grad-p-l)' }} d="M0 140 H90 L130 180 H210 L250 140 H320" />
              <path className="mv-line mv-line--c mv-line--faint" style={{ stroke: 'url(#mv-grad-c-l)' }} d="M130 180 V260 L170 300 H240" />
              <path className="mv-line mv-line--c" style={{ stroke: 'url(#mv-grad-c-l)' }} d="M0 330 H60 L110 380 V470 L150 510 H260" />
              <path className="mv-line mv-line--p mv-line--faint" style={{ stroke: 'url(#mv-grad-p-l)' }} d="M110 470 H190 L230 430 H300" />
              <path className="mv-line mv-line--p" style={{ stroke: 'url(#mv-grad-p-l)' }} d="M0 620 H120 L160 580 H230 L270 620 H350" />
              <path className="mv-line mv-line--c" style={{ stroke: 'url(#mv-grad-c-l)' }} d="M0 790 H80 L140 850 H200 V920 L230 950 H300" />
              <path className="mv-line mv-line--c mv-line--faint mv-hide-sm" style={{ stroke: 'url(#mv-grad-c-l)' }} d="M0 700 H40 L70 730 H170" />
              <path className="mv-line mv-line--p mv-line--faint mv-hide-sm" style={{ stroke: 'url(#mv-grad-p-l)' }} d="M0 900 H30 L60 870" />
              <path className="mv-light mv-light--p" pathLength="100" style={{ '--mv-dur': '11s', '--mv-delay': '0s' } as CssVarStyle} d="M0 140 H90 L130 180 H210 L250 140 H320" />
              <path className="mv-light mv-light--c" pathLength="100" style={{ '--mv-dur': '14s', '--mv-delay': '3s' } as CssVarStyle} d="M0 330 H60 L110 380 V470 L150 510 H260" />
              <path className="mv-light mv-light--p" pathLength="100" style={{ '--mv-dur': '13s', '--mv-delay': '6s' } as CssVarStyle} d="M0 620 H120 L160 580 H230 L270 620 H350" />
              <path className="mv-light mv-light--c" pathLength="100" style={{ '--mv-dur': '15s', '--mv-delay': '2s' } as CssVarStyle} d="M0 790 H80 L140 850 H200 V920 L230 950 H300" />
              <g><circle className="mv-node mv-node--p" cx="90" cy="130" r="3.2" /><circle className="mv-dot--p" cx="90" cy="130" r="1.2" /></g>
              <g><circle className="mv-node mv-node--p" cx="320" cy="140" r="3.2" /><circle className="mv-dot--p" cx="320" cy="140" r="1.2" /><circle className="mv-pulse mv-pulse--p" cx="320" cy="140" r="3.2" style={{ '--mv-delay': '0s' } as CssVarStyle} /></g>
              <g><circle className="mv-node mv-node--c" cx="130" cy="180" r="3.2" /><circle className="mv-dot--c" cx="130" cy="180" r="1.2" /></g>
              <g className="mv-hide-sm"><circle className="mv-node mv-node--c" cx="240" cy="300" r="3.2" /><circle className="mv-dot--c" cx="240" cy="300" r="1.2" /><circle className="mv-pulse mv-pulse--c" cx="240" cy="300" r="3.2" style={{ '--mv-delay': '2.5s' } as CssVarStyle} /></g>
              <g><circle className="mv-node mv-node--c" cx="260" cy="510" r="3.2" /><circle className="mv-dot--c" cx="260" cy="510" r="1.2" /><circle className="mv-pulse mv-pulse--c" cx="260" cy="510" r="3.2" style={{ '--mv-delay': '1.2s' } as CssVarStyle} /></g>
              <g className="mv-hide-sm"><circle className="mv-node mv-node--p" cx="300" cy="430" r="3.2" /><circle className="mv-dot--p" cx="300" cy="430" r="1.2" /></g>
              <g><circle className="mv-node mv-node--p" cx="110" cy="470" r="3.2" /><circle className="mv-dot--p" cx="110" cy="470" r="1.2" /></g>
              <g><circle className="mv-node mv-node--p" cx="350" cy="620" r="3.2" /><circle className="mv-dot--p" cx="350" cy="620" r="1.2" /><circle className="mv-pulse mv-pulse--p" cx="350" cy="620" r="3.2" style={{ '--mv-delay': '4s' } as CssVarStyle} /></g>
              <g className="mv-hide-sm"><circle className="mv-node mv-node--c" cx="170" cy="730" r="3.2" /><circle className="mv-dot--c" cx="170" cy="730" r="1.2" /></g>
              <g><circle className="mv-node mv-node--c" cx="300" cy="950" r="3.2" /><circle className="mv-dot--c" cx="300" cy="950" r="1.2" /><circle className="mv-pulse mv-pulse--c" cx="300" cy="950" r="3.2" style={{ '--mv-delay': '1.8s' } as CssVarStyle} /></g>
              <g className="mv-hide-sm"><circle className="mv-node mv-node--p" cx="60" cy="870" r="3.2" /><circle className="mv-dot--p" cx="60" cy="870" r="1.2" /></g>
            </g>
          </svg>
        </div>

        <div className="mv-circuit mv-circuit--r">
          <svg viewBox="0 0 400 1000" preserveAspectRatio="xMaxYMid slice" focusable="false">
            <g transform="translate(400 1000) rotate(180)">
              <defs>
                <linearGradient id="mv-grad-p-r" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0">
                  <stop offset="0" stopColor="#635BFF" stopOpacity=".95" />
                  <stop offset=".65" stopColor="#635BFF" stopOpacity=".45" />
                  <stop offset="1" stopColor="#635BFF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="mv-grad-c-r" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0">
                  <stop offset="0" stopColor="#42D9E8" stopOpacity=".85" />
                  <stop offset=".65" stopColor="#42D9E8" stopOpacity=".38" />
                  <stop offset="1" stopColor="#42D9E8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="mv-line mv-line--p mv-line--faint" style={{ stroke: 'url(#mv-grad-p-r)' }} d="M0 40 L90 130 V140" />
              <path className="mv-line mv-line--p" style={{ stroke: 'url(#mv-grad-p-r)' }} d="M0 140 H90 L130 180 H210 L250 140 H320" />
              <path className="mv-line mv-line--c mv-line--faint" style={{ stroke: 'url(#mv-grad-c-r)' }} d="M130 180 V260 L170 300 H240" />
              <path className="mv-line mv-line--c" style={{ stroke: 'url(#mv-grad-c-r)' }} d="M0 330 H60 L110 380 V470 L150 510 H260" />
              <path className="mv-line mv-line--p mv-line--faint" style={{ stroke: 'url(#mv-grad-p-r)' }} d="M110 470 H190 L230 430 H300" />
              <path className="mv-line mv-line--p" style={{ stroke: 'url(#mv-grad-p-r)' }} d="M0 620 H120 L160 580 H230 L270 620 H350" />
              <path className="mv-line mv-line--c" style={{ stroke: 'url(#mv-grad-c-r)' }} d="M0 790 H80 L140 850 H200 V920 L230 950 H300" />
              <path className="mv-line mv-line--c mv-line--faint mv-hide-sm" style={{ stroke: 'url(#mv-grad-c-r)' }} d="M0 700 H40 L70 730 H170" />
              <path className="mv-line mv-line--p mv-line--faint mv-hide-sm" style={{ stroke: 'url(#mv-grad-p-r)' }} d="M0 900 H30 L60 870" />
              <path className="mv-light mv-light--p" pathLength="100" style={{ '--mv-dur': '12s', '--mv-delay': '1.5s' } as CssVarStyle} d="M0 140 H90 L130 180 H210 L250 140 H320" />
              <path className="mv-light mv-light--c" pathLength="100" style={{ '--mv-dur': '15s', '--mv-delay': '4.5s' } as CssVarStyle} d="M0 330 H60 L110 380 V470 L150 510 H260" />
              <path className="mv-light mv-light--p" pathLength="100" style={{ '--mv-dur': '13s', '--mv-delay': '7s' } as CssVarStyle} d="M0 620 H120 L160 580 H230 L270 620 H350" />
              <path className="mv-light mv-light--c" pathLength="100" style={{ '--mv-dur': '16s', '--mv-delay': '0.5s' } as CssVarStyle} d="M0 790 H80 L140 850 H200 V920 L230 950 H300" />
              <g><circle className="mv-node mv-node--p" cx="90" cy="130" r="3.2" /><circle className="mv-dot--p" cx="90" cy="130" r="1.2" /></g>
              <g><circle className="mv-node mv-node--p" cx="320" cy="140" r="3.2" /><circle className="mv-dot--p" cx="320" cy="140" r="1.2" /><circle className="mv-pulse mv-pulse--p" cx="320" cy="140" r="3.2" style={{ '--mv-delay': '1s' } as CssVarStyle} /></g>
              <g><circle className="mv-node mv-node--c" cx="130" cy="180" r="3.2" /><circle className="mv-dot--c" cx="130" cy="180" r="1.2" /></g>
              <g className="mv-hide-sm"><circle className="mv-node mv-node--c" cx="240" cy="300" r="3.2" /><circle className="mv-dot--c" cx="240" cy="300" r="1.2" /><circle className="mv-pulse mv-pulse--c" cx="240" cy="300" r="3.2" style={{ '--mv-delay': '3.5s' } as CssVarStyle} /></g>
              <g><circle className="mv-node mv-node--c" cx="260" cy="510" r="3.2" /><circle className="mv-dot--c" cx="260" cy="510" r="1.2" /><circle className="mv-pulse mv-pulse--c" cx="260" cy="510" r="3.2" style={{ '--mv-delay': '2s' } as CssVarStyle} /></g>
              <g className="mv-hide-sm"><circle className="mv-node mv-node--p" cx="300" cy="430" r="3.2" /><circle className="mv-dot--p" cx="300" cy="430" r="1.2" /></g>
              <g><circle className="mv-node mv-node--p" cx="110" cy="470" r="3.2" /><circle className="mv-dot--p" cx="110" cy="470" r="1.2" /></g>
              <g><circle className="mv-node mv-node--p" cx="350" cy="620" r="3.2" /><circle className="mv-dot--p" cx="350" cy="620" r="1.2" /><circle className="mv-pulse mv-pulse--p" cx="350" cy="620" r="3.2" style={{ '--mv-delay': '4.5s' } as CssVarStyle} /></g>
              <g className="mv-hide-sm"><circle className="mv-node mv-node--c" cx="170" cy="730" r="3.2" /><circle className="mv-dot--c" cx="170" cy="730" r="1.2" /></g>
              <g><circle className="mv-node mv-node--c" cx="300" cy="950" r="3.2" /><circle className="mv-dot--c" cx="300" cy="950" r="1.2" /><circle className="mv-pulse mv-pulse--c" cx="300" cy="950" r="3.2" style={{ '--mv-delay': '2.8s' } as CssVarStyle} /></g>
              <g className="mv-hide-sm"><circle className="mv-node mv-node--p" cx="60" cy="870" r="3.2" /><circle className="mv-dot--p" cx="60" cy="870" r="1.2" /></g>
            </g>
          </svg>
        </div>
      </div>
      <div className="mv-hero-glow" aria-hidden="true" />
    </>
  );
}
