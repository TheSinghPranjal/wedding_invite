import type { CardFrame } from '../../../cards/types';

const DecoCorner = () => (
  <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M2 58V2h56" /><path d="M10 58V10h48" /><path d="M18 30V18h12" />
    <path d="M2 2l16 16" /><circle cx="18" cy="18" r="2.5" fill="currentColor" />
  </svg>
);

const OrnateCorner = () => (
  <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M4 76V20Q4 4 20 4h56" />
    <path d="M12 60q0-30 14-40t34-8" />
    <path d="M20 20c8-2 14 4 10 10s-12 2-10-6" />
    <path d="M30 30c10 10 18 12 30 10M30 30c10 10 12 18 10 30" opacity=".7" />
    <circle cx="20" cy="20" r="3" fill="currentColor" />
    <circle cx="60" cy="40" r="2" fill="currentColor" /><circle cx="40" cy="60" r="2" fill="currentColor" />
  </svg>
);

const corners = ['tl', 'tr', 'bl', 'br'] as const;

/** Border treatment drawn over the card edge. */
export default function Frame({ kind }: { kind: CardFrame }) {
  if (kind === 'none') return null;
  const Corner = kind === 'deco' ? DecoCorner : kind === 'ornate' ? OrnateCorner : null;
  return (
    <div className={`ic-frame ic-frame--${kind}`} aria-hidden="true">
      {Corner && corners.map((c) => <span key={c} className={`ic-corner ic-corner--${c}`}><Corner /></span>)}
    </div>
  );
}
