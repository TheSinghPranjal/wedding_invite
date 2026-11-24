import type { CSSProperties } from 'react';

type P = { className?: string; style?: CSSProperties };

/** Antique-gold Moroccan-style lantern with a warm, softly flickering core. viewBox 60x130, hanging ring at top centre. */
export function AntiqueLantern({ className, style }: P) {
  return (
    <svg viewBox="0 0 60 130" className={className} style={style} aria-hidden="true" focusable="false">
      <circle cx="30" cy="66" r="34" fill="url(#ivGlow)" className="iv-glow" />
      <circle cx="30" cy="5" r="4" fill="none" stroke="url(#ivMetal)" strokeWidth="2" />
      <path d="M27 9h6l1 6h-8z" fill="url(#ivMetal)" />
      <path d="M14 30C14 20 22 15 30 14C38 15 46 20 46 30Z" fill="url(#ivMetal)" />
      <path d="M18 26c4-5 20-5 24 0" fill="none" stroke="#FFF2C6" strokeWidth="1" opacity=".7" />
      <rect x="11" y="30" width="38" height="6" rx="2" fill="url(#ivMetal)" />
      {/* glass body */}
      <path d="M14 36H46L44 88H16Z" fill="#FFE7A6" opacity=".55" />
      <ellipse cx="30" cy="62" rx="10" ry="18" fill="url(#ivFlame)" className="iv-flicker" />
      <path d="M14 36H46L44 88H16Z" fill="none" stroke="url(#ivMetal)" strokeWidth="2.4" />
      <path d="M23 36L22 88M37 36L38 88" stroke="url(#ivMetal)" strokeWidth="1.6" />
      <path d="M16 50C22 46 38 46 44 50M16 74C22 70 38 70 44 74" fill="none" style={{ stroke: 'var(--gold3)' }} strokeWidth="1.2" />
      {[44, 58, 80].map((y) => <path key={y} d={`M17 ${y}l3 3-3 3M43 ${y}l-3 3 3 3`} fill="none" style={{ stroke: 'var(--gold3)' }} strokeWidth=".9" />)}
      <rect x="12" y="88" width="36" height="6" rx="2" fill="url(#ivMetal)" />
      <path d="M16 94C18 104 24 108 30 109C36 108 42 104 44 94Z" fill="url(#ivMetal)" />
      <path d="M26 109h8l-2 7h-4z" fill="url(#ivMetal)" /><circle cx="30" cy="121" r="3.4" fill="url(#ivMetal)" />
    </svg>
  );
}

/** Cylindrical frosted pendant lamp on a cord (final card). viewBox 40x60. */
export function PendantLamp({ className, style }: P) {
  return (
    <svg viewBox="0 0 40 60" className={className} style={style} aria-hidden="true" focusable="false">
      <ellipse cx="20" cy="34" rx="22" ry="26" fill="url(#ivGlow)" className="iv-glow" opacity=".7" />
      <rect x="4" y="6" width="32" height="50" rx="4" fill="#FFF3CF" />
      <rect x="4" y="6" width="32" height="50" rx="4" fill="url(#ivFlame)" opacity=".6" className="iv-flicker" />
      <rect x="4" y="6" width="32" height="4" rx="2" fill="#E9CC8A" />
    </svg>
  );
}


/** Brass temple bell. viewBox 60x90. */
export function Bell({ className, style }: P) {
  return (
    <svg viewBox="0 0 60 90" className={className} style={style} aria-hidden="true" focusable="false">
      <circle cx="30" cy="5" r="4" fill="none" stroke="url(#ivMetal)" strokeWidth="2" />
      <path d="M26 9h8v8h-8z" fill="url(#ivMetal)" />
      <path d="M30 16C18 16 14 30 13 46C12 58 8 64 4 68H56C52 64 48 58 47 46C46 30 42 16 30 16Z" fill="url(#ivMetal)" />
      <path d="M16 50C24 46 36 46 44 50M14 60C24 56 36 56 46 60" fill="none" style={{ stroke: 'var(--gold3)' }} strokeWidth="1.4" />
      <path d="M4 68H56L54 74H6Z" fill="url(#ivMetal)" /><circle cx="30" cy="80" r="6" fill="url(#ivMetal)" />
      <path d="M22 26c2-4 6-6 8-6" stroke="#FFF6D0" strokeWidth="2" fill="none" opacity=".7" />
    </svg>
  );
}

/** Marigold drop: a short string of blooms ending in a tassel. viewBox 30x120. */
export function MarigoldDrop({ className, style }: P) {
  return (
    <svg viewBox="0 0 30 120" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M15 0V100" stroke="#8A4A1E" strokeWidth="1" />
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><circle cx="15" cy={10 + i * 16} r="8.5" fill={i % 2 ? 'url(#ivMari)' : 'url(#ivMariO)'} /><circle cx="15" cy={10 + i * 16} r="3" fill="#C8621A" opacity=".5" /></g>)}
      <path d="M11 100h8l4 18H7Z" fill="var(--feature)" style={{ fill: 'var(--feature)' }} /><circle cx="15" cy="100" r="3" fill="url(#ivMetal)" />
    </svg>
  );
}

/** Faceted crystal pendant. viewBox 40x90. */
export function Crystal({ className, style }: P) {
  return (
    <svg viewBox="0 0 40 90" className={className} style={style} aria-hidden="true" focusable="false">
      <circle cx="20" cy="48" r="20" fill="url(#ivGlow)" className="iv-glow" opacity=".55" />
      <path d="M20 4L34 30L20 86L6 30Z" fill="#FFFFFF" opacity=".75" />
      <path d="M20 4L34 30L20 86L6 30Z" fill="none" style={{ stroke: 'var(--gold1)' }} strokeWidth="1.4" />
      <path d="M6 30H34M20 4V86M6 30L20 50L34 30" fill="none" style={{ stroke: 'var(--gold2)' }} strokeWidth=".8" opacity=".8" />
      <path d="M12 26l6-14" stroke="#FFFFFF" strokeWidth="2" opacity=".9" />
    </svg>
  );
}

/** Hanging star charm. viewBox 40x40. */
export function StarCharm({ className, style }: P) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="18" fill="url(#ivGlow)" className="iv-glow" opacity=".6" />
      <path d="M20 2L24.7 14.8L38 15.4L27.6 23.6L31.2 36.6L20 29.2L8.8 36.6L12.4 23.6L2 15.4L15.3 14.8Z" fill="url(#ivMetal)" />
    </svg>
  );
}

/** Hanging brass diya (oil lamp in a chained dish). viewBox 60x60. */
export function HangingDiya({ className, style }: P) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} aria-hidden="true" focusable="false">
      <circle cx="30" cy="24" r="24" fill="url(#ivGlow)" className="iv-glow" />
      <path d="M30 0L8 34M30 0L52 34" style={{ stroke: 'var(--gold2)' }} strokeWidth="1" />
      <path d="M30 14C36 22 34 30 30 34C26 30 24 22 30 14Z" fill="url(#ivFlame)" className="iv-flicker" />
      <path d="M4 34H56C54 46 44 52 30 52C16 52 6 46 4 34Z" fill="url(#ivMetal)" />
      <path d="M10 40C20 44 40 44 50 40" fill="none" style={{ stroke: 'var(--gold3)' }} strokeWidth="1.2" />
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
  lamp?: 'lantern' | 'pendant' | 'bells' | 'marigold' | 'crystal' | 'stars' | 'diya';
}

/**
 * HangingLanternChain — a chain from the top edge and a lantern. Two nested wrappers keep the engines apart:
 * `.iv-lan` is moved by GSAP (descent / parallax), `.iv-swing` swings with CSS like a real pendulum.
 */
export function HangingLanternChain({ x, len, w, depth = 0.5, lamp = 'lantern', className = '' }: LanternSpec & { className?: string }) {
  const swingDur = 4 + (1 - depth) * 2.4 + (x % 7) * 0.15;
  return (
    <div className={`iv-lan ${className}`} data-ldepth={depth} style={{ left: `${x}%`, width: `${w}cqw`, marginLeft: `${-w / 2}cqw`, zIndex: depth > 0.6 ? 7 : 4, filter: depth < 0.3 ? 'blur(.4px)' : undefined }}>
      <div className="iv-swing" style={{ animationDuration: `${swingDur}s`, animationDelay: `${-(x % 5)}s` }}>
        <svg className="iv-chain" width="6" style={{ height: `${len}cqw` }} aria-hidden="true" focusable="false"><rect width="6" height="100%" fill={lamp === 'lantern' || lamp === 'bells' || lamp === 'diya' ? 'url(#ivChain)' : 'none'} /><path d="M3 0V2000" style={{ stroke: lamp === 'lantern' || lamp === 'bells' || lamp === 'diya' ? 'none' : 'var(--gold2)' }} strokeWidth="1.2" /></svg>
        {lamp === 'pendant' ? <PendantLamp className="iv-fit-w" /> : lamp === 'bells' ? <Bell className="iv-fit-w" /> : lamp === 'marigold' ? <MarigoldDrop className="iv-fit-w" /> : lamp === 'crystal' ? <Crystal className="iv-fit-w" /> : lamp === 'stars' ? <StarCharm className="iv-fit-w" /> : lamp === 'diya' ? <HangingDiya className="iv-fit-w" /> : <AntiqueLantern className="iv-fit-w" />}
      </div>
    </div>
  );
}

/** A row of hanging lanterns at different depths. */
export function LanternRow({ items, className = '' }: { items: LanternSpec[]; className?: string }) {
  return <div className={`iv-lanrow ${className}`} aria-hidden="true">{items.map((s, i) => <HangingLanternChain key={i} {...s} />)}</div>;
}

/** Common sets used by the cards (mirrors the reference compositions). */
export const lanternSets = {
  four: [{ x: 15, len: 48, w: 10, depth: 0.8 }, { x: 23, len: 24, w: 7, depth: 0.35 }, { x: 77, len: 24, w: 7, depth: 0.35 }, { x: 85, len: 48, w: 10, depth: 0.8 }] as LanternSpec[],
  pair: [{ x: 14, len: 104, w: 9, depth: 0.7 }, { x: 87, len: 70, w: 9, depth: 0.7 }] as LanternSpec[],
  side: [{ x: 84, len: 36, w: 7, depth: 0.4 }, { x: 90, len: 60, w: 10, depth: 0.8 }] as LanternSpec[],
  pendants: [{ x: 7, len: 6, w: 9, depth: 0.4, lamp: 'pendant' }, { x: 16, len: 16, w: 9, depth: 0.7, lamp: 'pendant' }, { x: 25, len: 4, w: 9, depth: 0.5, lamp: 'pendant' }, { x: 75, len: 4, w: 9, depth: 0.5, lamp: 'pendant' }, { x: 84, len: 16, w: 9, depth: 0.7, lamp: 'pendant' }, { x: 94, len: 6, w: 9, depth: 0.4, lamp: 'pendant' }] as LanternSpec[],
};
