import type { CSSProperties } from 'react';

type P = { className?: string; style?: CSSProperties };

/** Antique-gold Moroccan-style lantern with a warm, softly flickering core. viewBox 60x130, hanging ring at top centre. */
export function AntiqueLantern({ className, style }: P) {
  return (
    <svg viewBox="0 0 60 130" className={className} style={style} aria-hidden="true" focusable="false">
      <circle cx="30" cy="66" r="34" fill="url(#gmGlow)" className="gm-glow" />
      <circle cx="30" cy="5" r="4" fill="none" stroke="url(#gmMetal)" strokeWidth="2" />
      <path d="M27 9h6l1 6h-8z" fill="url(#gmMetal)" />
      <path d="M14 30C14 20 22 15 30 14C38 15 46 20 46 30Z" fill="url(#gmMetal)" />
      <path d="M18 26c4-5 20-5 24 0" fill="none" stroke="#FFF2C6" strokeWidth="1" opacity=".7" />
      <rect x="11" y="30" width="38" height="6" rx="2" fill="url(#gmMetal)" />
      {/* glass body */}
      <path d="M14 36H46L44 88H16Z" fill="#FFE7A6" opacity=".55" />
      <ellipse cx="30" cy="62" rx="10" ry="18" fill="url(#gmFlame)" className="gm-flicker" />
      <path d="M14 36H46L44 88H16Z" fill="none" stroke="url(#gmMetal)" strokeWidth="2.4" />
      <path d="M23 36L22 88M37 36L38 88" stroke="url(#gmMetal)" strokeWidth="1.6" />
      <path d="M16 50C22 46 38 46 44 50M16 74C22 70 38 70 44 74" fill="none" stroke="#B8893A" strokeWidth="1.2" />
      {[44, 58, 80].map((y) => <path key={y} d={`M17 ${y}l3 3-3 3M43 ${y}l-3 3 3 3`} fill="none" stroke="#B8893A" strokeWidth=".9" />)}
      <rect x="12" y="88" width="36" height="6" rx="2" fill="url(#gmMetal)" />
      <path d="M16 94C18 104 24 108 30 109C36 108 42 104 44 94Z" fill="url(#gmMetal)" />
      <path d="M26 109h8l-2 7h-4z" fill="url(#gmMetal)" /><circle cx="30" cy="121" r="3.4" fill="url(#gmMetal)" />
    </svg>
  );
}

/** Cylindrical frosted pendant lamp on a cord (final card). viewBox 40x60. */
export function PendantLamp({ className, style }: P) {
  return (
    <svg viewBox="0 0 40 60" className={className} style={style} aria-hidden="true" focusable="false">
      <ellipse cx="20" cy="34" rx="22" ry="26" fill="url(#gmGlow)" className="gm-glow" opacity=".7" />
      <rect x="4" y="6" width="32" height="50" rx="4" fill="#FFF3CF" />
      <rect x="4" y="6" width="32" height="50" rx="4" fill="url(#gmFlame)" opacity=".6" className="gm-flicker" />
      <rect x="4" y="6" width="32" height="4" rx="2" fill="#E9CC8A" />
    </svg>
  );
}

export interface LanternSpec {
  /** horizontal position in % of the board */
  x: number;
  /** chain length in cqw */
  len: number;
  /** lantern width in cqw */
  w: number;
  /** depth: 0 back .. 1 front (scales glow, parallax and blur) */
  depth?: number;
  lamp?: 'lantern' | 'pendant';
}

/**
 * HangingLanternChain — a chain from the top edge and a lantern. Two nested wrappers keep the engines apart:
 * `.gm-lan` is moved by GSAP (descent / parallax), `.gm-swing` swings with CSS like a real pendulum.
 */
export function HangingLanternChain({ x, len, w, depth = 0.5, lamp = 'lantern', className = '' }: LanternSpec & { className?: string }) {
  const swingDur = 4 + (1 - depth) * 2.4 + (x % 7) * 0.15;
  return (
    <div className={`gm-lan ${className}`} data-ldepth={depth} style={{ left: `${x}%`, width: `${w}cqw`, marginLeft: `${-w / 2}cqw`, zIndex: depth > 0.6 ? 7 : 4, filter: depth < 0.3 ? 'blur(.4px)' : undefined }}>
      <div className="gm-swing" style={{ animationDuration: `${swingDur}s`, animationDelay: `${-(x % 5)}s` }}>
        <svg className="gm-chain" width="6" style={{ height: `${len}cqw` }} aria-hidden="true" focusable="false"><rect width="6" height="100%" fill={lamp === 'pendant' ? 'none' : 'url(#gmChain)'} /><path d="M3 0V2000" stroke={lamp === 'pendant' ? '#B4825C' : 'none'} strokeWidth="1.4" /></svg>
        {lamp === 'pendant' ? <PendantLamp className="gm-fit-w" /> : <AntiqueLantern className="gm-fit-w" />}
      </div>
    </div>
  );
}

/** A row of hanging lanterns at different depths. */
export function LanternRow({ items, className = '' }: { items: LanternSpec[]; className?: string }) {
  return <div className={`gm-lanrow ${className}`} aria-hidden="true">{items.map((s, i) => <HangingLanternChain key={i} {...s} />)}</div>;
}

/** Common sets used by the cards (mirrors the reference compositions). */
export const lanternSets = {
  four: [{ x: 15, len: 48, w: 10, depth: 0.8 }, { x: 23, len: 24, w: 7, depth: 0.35 }, { x: 77, len: 24, w: 7, depth: 0.35 }, { x: 85, len: 48, w: 10, depth: 0.8 }] as LanternSpec[],
  pair: [{ x: 14, len: 104, w: 9, depth: 0.7 }, { x: 87, len: 70, w: 9, depth: 0.7 }] as LanternSpec[],
  side: [{ x: 84, len: 36, w: 7, depth: 0.4 }, { x: 90, len: 60, w: 10, depth: 0.8 }] as LanternSpec[],
  pendants: [{ x: 7, len: 6, w: 9, depth: 0.4, lamp: 'pendant' }, { x: 16, len: 16, w: 9, depth: 0.7, lamp: 'pendant' }, { x: 25, len: 4, w: 9, depth: 0.5, lamp: 'pendant' }, { x: 75, len: 4, w: 9, depth: 0.5, lamp: 'pendant' }, { x: 84, len: 16, w: 9, depth: 0.7, lamp: 'pendant' }, { x: 94, len: 6, w: 9, depth: 0.4, lamp: 'pendant' }] as LanternSpec[],
};
