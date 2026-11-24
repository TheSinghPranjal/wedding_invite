import type { CSSProperties } from 'react';

type P = { className?: string; style?: CSSProperties };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Maroon Indian scalloped arch panel (Sangeet). viewBox 300x500, stretch with preserveAspectRatio none. */
export const SCALLOP_D = 'M20 500V170C4 168 4 140 22 138C14 118 30 100 50 106C48 84 70 72 88 82C92 62 112 58 124 70C130 56 140 50 150 30C160 50 170 56 176 70C188 58 208 62 212 82C230 72 252 84 250 106C270 100 286 118 278 138C296 140 296 168 280 170V500Z';
export function ScallopPanel({ className, style, fill = 'url(#ivFeature)', stroke = 'var(--gold1)' }: P & { fill?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 300 500" preserveAspectRatio="none" className={className} style={style} aria-hidden="true" focusable="false">
      <path d={SCALLOP_D} fill={fill} />
      <path d={SCALLOP_D} fill="none" style={{ stroke }} strokeWidth="1.2" opacity=".55" transform="translate(150 290) scale(.96) translate(-150 -290)" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Coral palace arch with fluted pillars and a vine-patterned surround (traditional wedding card). viewBox 360x640. */
export function PalaceArchFrame({ className, style }: P) {
  const opening = 'M44 640V170C44 130 70 118 80 92C90 62 118 58 138 40C158 22 202 22 222 40C242 58 270 62 280 92C290 118 316 130 316 170V640Z';
  const pillar = (x: number) => (
    <g transform={`translate(${x} 0)`}>
      <path d="M-4 236H48V252H-4Z" fill="#F6D9CE" stroke="#B2504A" strokeWidth="1.4" />
      <path d="M0 252C4 264 40 264 44 252L40 272H4Z" fill="#F2C2B6" stroke="#B2504A" strokeWidth="1.2" />
      {range(5).map((i) => <path key={i} d={`M${6 + i * 8} 256c2 6 4 6 6 0`} stroke="#B2504A" fill="none" strokeWidth="1" />)}
      <path d="M6 272H38L36 560H8Z" fill="#F6DCD2" stroke="#B2504A" strokeWidth="1.2" />
      {range(4).map((i) => <path key={i} d={`M${13 + i * 6} 278V556`} stroke="#D98F82" strokeWidth="1" />)}
      <path d="M8 470C2 490 2 520 8 540H36C42 520 42 490 36 470Z" fill="#F2C2B6" stroke="#B2504A" strokeWidth="1.2" />
      {range(6).map((i) => <path key={i} d={`M${10 + i * 5} 480c-2 18-2 34 0 52`} stroke="#B2504A" fill="none" strokeWidth=".9" />)}
      <path d="M0 560H44L48 600H-4Z" fill="#F6D9CE" stroke="#B2504A" strokeWidth="1.3" /><path d="M-6 600H50V640H-6Z" fill="#F2C2B6" stroke="#B2504A" strokeWidth="1.3" />
    </g>
  );
  return (
    <svg viewBox="0 0 360 640" className={className} style={style} aria-hidden="true" focusable="false">
      <path d={`M0 0H360V640H0Z${opening}`} fillRule="evenodd" fill="url(#ivVine)" />
      <path className="iv-draw" d={opening} fill="none" stroke="#D98F82" strokeWidth="5" />
      <path className="iv-draw" d={opening} fill="none" stroke="#B2504A" strokeWidth="1.3" transform="translate(180 360) scale(1.035) translate(-180 -360)" />
      <g className="iv-pillar">{pillar(-6)}</g><g className="iv-pillar">{pillar(322)}</g>
    </svg>
  );
}

/** Ivory drape that falls from the top and gathers at the side. Mirror for the right side. viewBox 120x500. */
export function Drape({ className, style }: P) {
  return (
    <svg viewBox="0 0 120 500" preserveAspectRatio="none" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M0 0H120C110 80 70 150 44 220C34 300 50 400 70 500H0Z" fill="url(#ivDrape)" />
      {range(6).map((i) => <path key={i} d={`M${8 + i * 14} 0C${16 + i * 10} ${90 + i * 10} ${10 + i * 6} ${200 + i * 6} ${14 + i * 6} ${300 + i * 8}S${30 + i * 6} 460 ${36 + i * 6} 500`} fill="none" stroke="url(#ivDrapeD)" strokeWidth={6 - i * 0.6} opacity=".55" />)}
      <path d="M44 220C34 300 50 400 70 500" fill="none" stroke="#CDB397" strokeWidth="1.5" />
    </svg>
  );
}

/** Brass thali with diya, turmeric bowl and petals (haldi). viewBox 200x90. */
export function HaldiThali({ className, style }: P) {
  return (
    <svg viewBox="0 0 200 90" className={className} style={style} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="66" rx="92" ry="20" fill="url(#ivMetal)" /><ellipse cx="100" cy="62" rx="80" ry="15" fill="#E7C064" stroke="#B8893A" />
      <path d="M48 58C48 40 82 40 82 58Z" fill="#B8893A" /><ellipse cx="65" cy="52" rx="16" ry="5" fill="#F2B82C" />
      <path d="M118 58C118 44 146 44 146 58Z" fill="#B8893A" /><ellipse cx="132" cy="52" rx="13" ry="4" fill="#C3303A" />
      <path d="M92 60C92 52 108 52 108 60Z" fill="#B8893A" /><path d="M100 30C106 40 104 48 100 52C96 48 94 40 100 30Z" fill="url(#ivFlame)" className="iv-flicker" />
      {range(9).map((i) => <circle key={i} cx={30 + i * 18} cy={70 + (i % 2) * 4} r="3.6" fill={i % 2 ? '#F2B82C' : '#EE8E22'} />)}
    </svg>
  );
}

/** Two crossed champagne glasses (engagement). viewBox 120x120. */
export function ChampagneGlasses({ className, style }: P) {
  const glass = (rot: number) => (
    <g transform={`rotate(${rot} 60 110)`}>
      <path d="M48 12H72C72 40 66 52 60 54C54 52 48 40 48 12Z" fill="#F7E7B8" stroke="#C6A052" strokeWidth="1.6" />
      <path d="M50 24H70C69 40 64 48 60 49C56 48 51 40 50 24Z" fill="#EFC96A" opacity=".8" />
      <path d="M60 54V100M48 102H72" stroke="#C6A052" strokeWidth="2" />
      {range(4).map((i) => <circle key={i} cx={56 + (i % 2) * 6} cy={42 - i * 5} r="1.2" fill="#fff" />)}
    </g>
  );
  return <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden="true" focusable="false">{glass(-14)}{glass(14)}<path d="M54 8l6-6 6 6M60 2v-2" stroke="#C6A052" fill="none" /></svg>;
}

/** Thin gold double rule frame with corner flourishes. Fills its box. */
export function GoldFrame({ className, style, inset = 3 }: P & { inset?: number }) {
  return (
    <svg className={className} style={style} width="100%" height="100%" aria-hidden="true" focusable="false">
      <rect className="iv-draw" x={`${inset}%`} y={`${inset * 0.56}%`} width={`${100 - inset * 2}%`} height={`${100 - inset * 1.12}%`} fill="none" stroke="url(#ivFoil)" strokeWidth="7" />
      <rect className="iv-draw" x={`${inset + 1.4}%`} y={`${inset * 0.56 + 0.8}%`} width={`${100 - inset * 2 - 2.8}%`} height={`${100 - inset * 1.12 - 1.6}%`} fill="none" style={{ stroke: 'var(--gold2)' }} strokeWidth=".8" />
    </svg>
  );
}

/** Small gold divider ✦ with tapered lines. */
export function StarRule({ className, style, color = 'var(--gold2)' }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 240 16" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M8 8C50 7 80 7 104 8M232 8C190 7 160 7 136 8" style={{ stroke: color }} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M120 0L123 6L130 8L123 10L120 16L117 10L110 8L117 6Z" style={{ fill: color }} />
    </svg>
  );
}
