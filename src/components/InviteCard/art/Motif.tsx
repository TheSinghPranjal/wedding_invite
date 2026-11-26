import type { ReactNode } from 'react';
import Mandala from '../../common/Mandala';
import type { CardMotif } from '../../../cards/types';

/* Line-art motifs drawn in currentColor (the palette accent). */

const Lotus = () => (
  <svg viewBox="0 0 120 60" fill="currentColor">
    <path d="M60 4c9 12 9 30 0 48-9-18-9-36 0-48z" />
    <path d="M60 52C44 48 30 34 24 16c18 4 30 16 36 36z" opacity=".8" />
    <path d="M60 52c16-4 30-18 36-36-18 4-30 16-36 36z" opacity=".8" />
    <path d="M60 54C40 56 18 48 4 32c22-2 42 6 56 22z" opacity=".55" />
    <path d="M60 54c20 2 42-6 56-22-22-2-42 6-56 22z" opacity=".55" />
  </svg>
);

const Feather = () => (
  <svg viewBox="0 0 60 200" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M30 200V60" />
    {Array.from({ length: 14 }, (_, i) => (
      <g key={i}>
        <path d={`M30 ${190 - i * 10}q-${12 + i} -6 -${16 + i} -${18 + i}`} opacity=".6" />
        <path d={`M30 ${190 - i * 10}q${12 + i} -6 ${16 + i} -${18 + i}`} opacity=".6" />
      </g>
    ))}
    <ellipse cx="30" cy="40" rx="20" ry="30" fill="currentColor" fillOpacity=".25" />
    <ellipse cx="30" cy="44" rx="11" ry="17" fill="currentColor" fillOpacity=".55" />
    <ellipse cx="30" cy="47" rx="5" ry="8" fill="currentColor" />
  </svg>
);

const Rose = () => (
  <svg viewBox="0 0 100 100">
    <g fill="currentColor">
      <path d="M8 70c14-30 40-44 70-40-10 10-22 16-38 18 8 6 12 14 12 26-14-12-28-14-44-4z" opacity=".35" />
      <circle cx="58" cy="54" r="24" opacity=".35" />
      <circle cx="58" cy="54" r="16" opacity=".5" />
      <circle cx="58" cy="54" r="8" opacity=".8" />
      <circle cx="26" cy="32" r="12" opacity=".4" />
      <circle cx="26" cy="32" r="5" opacity=".8" />
      <circle cx="86" cy="22" r="7" opacity=".5" />
    </g>
    <g fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".7">
      <path d="M58 40c8 2 10 12 4 16M46 52c2-8 12-12 18-8" />
    </g>
  </svg>
);

const Branch = () => (
  <svg viewBox="0 0 200 60" fill="currentColor">
    <path d="M4 40C60 30 120 28 196 14" fill="none" stroke="currentColor" strokeWidth="1.2" />
    {Array.from({ length: 9 }, (_, i) => {
      const x = 20 + i * 20;
      const y = 38 - i * 2.6;
      return (
        <g key={i} opacity={0.45 + (i % 3) * 0.18}>
          <ellipse cx={x} cy={y - 8} rx="5" ry="9" transform={`rotate(-30 ${x} ${y - 8})`} />
          <ellipse cx={x + 6} cy={y + 7} rx="5" ry="9" transform={`rotate(40 ${x + 6} ${y + 7})`} />
        </g>
      );
    })}
  </svg>
);

const Toran = () => (
  <svg viewBox="0 0 300 70" preserveAspectRatio="none">
    <path d="M0 8Q150 40 300 8" fill="none" stroke="currentColor" strokeWidth="2" />
    {Array.from({ length: 13 }, (_, i) => {
      const x = 12 + i * 23;
      const y = 8 + 32 * (1 - ((x - 150) / 150) ** 2) * 0.75;
      return (
        <g key={i} className="ic-swing" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${i * -0.3}s` }}>
          <circle cx={x} cy={y + 6} r="6" fill="#f28c1b" />
          <circle cx={x} cy={y + 18} r="5" fill="#f6b21b" />
          <path d={`M${x - 4} ${y + 26}l4 8 4-8z`} fill="#2f7a3a" />
        </g>
      );
    })}
  </svg>
);

const Palace = () => (
  <svg viewBox="0 0 300 90" preserveAspectRatio="xMidYMax meet" fill="currentColor">
    <path d="M0 90V60h20V40l6-8 6 8v20h22V48q20-30 40 0v12h20V30q26-40 52 0v30h20V48q20-30 40 0v12h22V40l6-8 6 8v20h20v30z" opacity=".85" />
    {[64, 104, 150, 196, 236].map((x) => <rect key={x} x={x - 3} y="66" width="6" height="12" rx="3" fill="#ffd27a" className="ic-flicker" />)}
  </svg>
);

const Moon = () => (
  <svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="40" fill="currentColor" opacity=".15" className="ic-glow" />
    <path d="M62 18a34 34 0 1 0 22 46A28 28 0 0 1 62 18z" fill="currentColor" />
  </svg>
);

const Paisley = () => (
  <svg viewBox="0 0 80 100" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M40 96C10 90 4 60 20 44 34 30 60 34 62 54 64 70 48 76 40 66c-6-8 2-18 10-14" />
    <path d="M40 86C20 80 16 60 26 50" strokeDasharray="2 3" />
    <path d="M62 54C70 30 60 10 40 4" />
    <circle cx="44" cy="58" r="3" fill="currentColor" />
  </svg>
);

const Diya = () => (
  <svg viewBox="0 0 40 40">
    <path d="M20 4c4 6 4 10 0 14-4-4-4-8 0-14z" fill="#ffc94a" className="ic-flicker" />
    <path d="M2 22h36c-2 10-10 14-18 14S4 32 2 22z" fill="currentColor" />
  </svg>
);

const Kalash = () => (
  <svg viewBox="0 0 80 100" fill="currentColor">
    <path d="M40 6c8 4 12 10 10 18H30c-2-8 2-14 10-18z" opacity=".8" />
    {[-1, 1].map((s) => <path key={s} d={`M40 24c${s * 10} -4 ${s * 22} -2 ${s * 30} 6c${-s * 10} 2 ${-s * 20} 0 ${-s * 30} -6z`} opacity=".6" />)}
    <rect x="28" y="26" width="24" height="6" rx="2" />
    <path d="M30 32h20c18 8 22 26 14 40-6 10-16 14-24 14S22 82 16 72C8 58 12 40 30 32z" opacity=".9" />
    <path d="M18 58h44" stroke="currentColor" strokeWidth="2" fill="none" opacity=".4" />
  </svg>
);

const Rings = () => (
  <svg viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2.4">
    <circle cx="38" cy="34" r="20" />
    <circle cx="62" cy="34" r="20" />
    <path d="M38 8l4-6h-8z" fill="currentColor" />
  </svg>
);

const Bell = () => (
  <svg viewBox="0 0 40 90" fill="currentColor">
    <path d="M20 0v40" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="20" cy="22" r="3" />
    <path d="M8 74c0-16 4-30 12-30s12 14 12 30z" />
    <rect x="5" y="72" width="30" height="4" rx="2" />
    <circle cx="20" cy="82" r="4" />
  </svg>
);

type Placement = { cls: string; art: ReactNode };

const layouts: Record<Exclude<CardMotif, 'none'>, Placement[]> = {
  mandala: [{ cls: 'ic-m-center ic-spin', art: <Mandala /> }],
  lotus: [
    { cls: 'ic-m-bottom ic-float', art: <Lotus /> },
    { cls: 'ic-m-top-sm', art: <Lotus /> },
  ],
  peacock: [
    { cls: 'ic-m-side ic-m-side--l ic-sway', art: <Feather /> },
    { cls: 'ic-m-side ic-m-side--r ic-sway', art: <Feather /> },
  ],
  florals: [
    { cls: 'ic-m-corner ic-m-corner--tl ic-sway', art: <Rose /> },
    { cls: 'ic-m-corner ic-m-corner--br ic-sway', art: <Rose /> },
  ],
  toran: [{ cls: 'ic-m-toran', art: <Toran /> }],
  palace: [{ cls: 'ic-m-skyline', art: <Palace /> }],
  moon: [{ cls: 'ic-m-moon ic-float', art: <Moon /> }],
  leaves: [
    { cls: 'ic-m-branch ic-m-branch--t ic-sway', art: <Branch /> },
    { cls: 'ic-m-branch ic-m-branch--b ic-sway', art: <Branch /> },
  ],
  paisley: [
    { cls: 'ic-m-corner ic-m-corner--tl', art: <Paisley /> },
    { cls: 'ic-m-corner ic-m-corner--tr', art: <Paisley /> },
    { cls: 'ic-m-corner ic-m-corner--bl', art: <Paisley /> },
    { cls: 'ic-m-corner ic-m-corner--br', art: <Paisley /> },
  ],
  diyas: [{ cls: 'ic-m-diyas', art: <>{Array.from({ length: 5 }, (_, i) => <Diya key={i} />)}</> }],
  kalash: [{ cls: 'ic-m-top ic-float', art: <Kalash /> }],
  rings: [{ cls: 'ic-m-top-sm ic-float', art: <Rings /> }],
  bells: [
    { cls: 'ic-m-bell ic-m-bell--l ic-swing', art: <Bell /> },
    { cls: 'ic-m-bell ic-m-bell--r ic-swing', art: <Bell /> },
  ],
};

/** Decorative illustration layer behind the card text. */
export default function Motif({ kind }: { kind: CardMotif }) {
  if (kind === 'none') return null;
  return (
    <div className="ic-motif" aria-hidden="true">
      {layouts[kind].map((p, i) => <div key={i} className={p.cls}>{p.art}</div>)}
    </div>
  );
}
