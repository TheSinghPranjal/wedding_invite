import type { CSSProperties } from 'react';
import type { Signature } from '../spec';
import { rng } from '../lib/rng';

type P = { className?: string; style?: CSSProperties };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const f = (v: string) => ({ fill: v });
const s = (v: string, w = 1.4) => ({ stroke: v, strokeWidth: w, fill: 'none' });
const GOLD = 'url(#ivGold)', METAL = 'url(#ivMetal)';
const Svg = ({ vb, className, style, children, preserve }: P & { vb: string; children: React.ReactNode; preserve?: string }) => (
  <svg viewBox={vb} className={className} style={style} preserveAspectRatio={preserve} aria-hidden="true" focusable="false">{children}</svg>
);

/* All motifs: viewBox 360 wide. "Ground" motifs (pond, elephants, palms …) are 360x200 and sit on the card's bottom edge;
   "sky" motifs (moon, chandelier, snowflakes) are 360x200 and hang from the top edge. */

const lotus = (x: number, y: number, r: number, k: string | number) => (
  <g key={k} transform={`translate(${x} ${y})`}>
    {[-60, -30, 0, 30, 60].map((a) => <path key={a} d={`M0 0C${r * 0.4} ${-r * 0.4} ${r * 0.3} ${-r} 0 ${-r * 1.15}C${-r * 0.3} ${-r} ${-r * 0.4} ${-r * 0.4} 0 0Z`} transform={`rotate(${a})`} style={f('url(#ivRose)')} stroke="#FFFFFF" strokeWidth=".8" />)}
    <ellipse cy="-2" rx={r * 0.35} ry={r * 0.18} fill="#F7D35A" />
  </g>
);

export function LotusPond({ className, style }: P) {
  const r = rng(5);
  return (
    <Svg vb="0 0 360 200" className={className} style={style}>
      <rect y="120" width="360" height="80" style={f('color-mix(in srgb, var(--leaf), #6FB6C8 55%)')} opacity=".55" />
      {range(7).map((i) => <path key={i} d={`M${20 + i * 50} ${135 + (i % 3) * 18}q20 -5 40 0`} style={s('#FFFFFF', 1.2)} opacity=".6" className="iv-breeze" />)}
      {range(8).map((i) => <ellipse key={`p${i}`} cx={20 + r() * 320} cy={140 + r() * 50} rx={18 + r() * 10} ry={6 + r() * 3} style={f('url(#ivLeaf)')} />)}
      {range(4).map((i) => <path key={`s${i}`} d={`M${60 + i * 80} 150C${58 + i * 80} 120 ${66 + i * 80} 90 ${62 + i * 80} 70`} style={s('var(--leaf)', 2)} />)}
      {lotus(62, 72, 22, 'a')}{lotus(142, 92, 16, 'b')}{lotus(222, 80, 20, 'c')}{lotus(302, 96, 15, 'd')}
      {lotus(180, 150, 28, 'e')}
    </Svg>
  );
}

const elephant = (x: number, flip: boolean, k: string) => (
  <g key={k} transform={`translate(${x} 0) ${flip ? 'scale(-1 1)' : ''}`}>
    <path d="M-60 150C-64 110 -40 92 -6 92C30 92 46 104 50 128L52 196H38L36 160H-40L-42 196H-56Z" fill="#9AA0A8" />
    <path d="M44 106C60 96 76 100 80 116C84 132 78 150 70 160C66 168 70 176 76 176" style={s('#9AA0A8', 10)} strokeLinecap="round" />
    <path d="M30 98C38 84 58 86 62 102C64 118 50 126 40 120Z" fill="#8C929B" />
    <circle cx="58" cy="108" r="2.4" fill="#2A2A2A" />
    <path d="M-40 96H34L30 150C10 160 -20 160 -42 150Z" style={f('var(--feature)')} />
    <path d="M-40 96H34L30 150C10 160 -20 160 -42 150Z" style={s('var(--gold1)', 3)} />
    {range(6).map((i) => <circle key={i} cx={-34 + i * 12} cy="152" r="3" style={f('var(--gold1)')} />)}
    <path d="M60 96C68 88 76 88 80 96L72 112Z" style={f('var(--feature)')} />
    <path d="M-10 96V60M-34 60H14L-10 40Z" style={s('var(--gold2)', 2)} /><path d="M-36 60C-30 50 10 50 16 60Z" style={f('var(--feature)')} />
  </g>
);
export function Elephants({ className, style }: P) {
  return <Svg vb="0 0 360 200" className={className} style={style}>{elephant(90, false, 'l')}{elephant(270, true, 'r')}<path d="M0 196H360" style={s('var(--gold2)', 2)} /></Svg>;
}

export function Gopuram({ className, style }: P) {
  const tiers = range(6);
  return (
    <Svg vb="0 0 360 200" className={className} style={style}>
      {tiers.map((i) => { const w = 150 - i * 20, y = 190 - i * 24; return <g key={i}><path d={`M${180 - w / 2} ${y}H${180 + w / 2}L${180 + w / 2 - 8} ${y - 24}H${180 - w / 2 + 8}Z`} style={f(i % 2 ? 'var(--paper2)' : 'color-mix(in srgb, var(--feature), white 25%)')} /><path d={`M${180 - w / 2} ${y}H${180 + w / 2}L${180 + w / 2 - 8} ${y - 24}H${180 - w / 2 + 8}Z`} style={s('var(--gold2)', 1.4)} />{range(Math.max(1, Math.floor(w / 22))).map((j) => <path key={j} d={`M${180 - w / 2 + 14 + j * 22} ${y - 4}v-12a4 4 0 0 1 8 0v12`} style={s('var(--gold3)', 1)} />)}</g>; })}
      <path d="M150 46C150 30 210 30 210 46Z" style={f('var(--feature)')} /><path d="M150 46C150 30 210 30 210 46Z" style={s('var(--gold1)', 1.6)} />
      {[160, 180, 200].map((x) => <g key={x}><path d={`M${x - 5} 34C${x - 5} 22 ${x + 5} 22 ${x + 5} 34Z`} fill={METAL} /><path d={`M${x} 22V14`} style={s('var(--gold2)', 1.4)} /></g>)}
      <path d="M150 190V160a30 30 0 0 1 60 0V190Z" style={f('color-mix(in srgb, var(--feature), black 30%)')} />
      {[30, 330].map((x) => <g key={x}><rect x={x - 10} y="110" width="20" height="80" style={f('var(--paper2)')} /><rect x={x - 10} y="110" width="20" height="80" style={s('var(--gold2)', 1.2)} /><path d={`M${x - 14} 110H${x + 14}L${x} 92Z`} style={f('var(--feature)')} /></g>)}
    </Svg>
  );
}

const palm = (x: number, flip: boolean, k: string) => (
  <g key={k} transform={`translate(${x} 0)${flip ? ' scale(-1 1)' : ''}`}>
    <path d="M0 200C4 150 20 100 46 60" style={s('#8C6A44', 9)} strokeLinecap="round" />
    {range(6).map((i) => <path key={i} d="M46 60l2 0" style={s('#6E5232', 1)} />)}
    {[-150, -115, -80, -45, -10, 25].map((a, i) => <path key={i} d="M0 0C30 -10 60 0 86 20C60 10 30 6 0 0Z" transform={`translate(46 60) rotate(${a})`} style={f(i % 2 ? 'url(#ivLeaf)' : 'url(#ivLeafD)')} />)}
    <circle cx="44" cy="66" r="5" fill="#7A5A2E" /><circle cx="52" cy="64" r="5" fill="#6E5028" />
  </g>
);
export function Palms({ className, style }: P) {
  return <Svg vb="0 0 360 200" className={className} style={style}>{palm(20, false, 'l')}{palm(340, true, 'r')}<path d="M0 196C90 186 270 186 360 196V200H0Z" style={f('url(#ivLeafL)')} /></Svg>;
}

export function Cypress({ className, style }: P) {
  return (
    <Svg vb="0 0 360 200" className={className} style={style}>
      {[24, 64, 296, 336].map((x, i) => <g key={x}><path d={`M${x} 200C${x - 16} 160 ${x - 14} 90 ${x} ${40 + (i % 2) * 20}C${x + 14} 90 ${x + 16} 160 ${x} 200Z`} style={f('url(#ivLeafD)')} /><path d={`M${x} 200V${60 + (i % 2) * 20}`} style={s('color-mix(in srgb, var(--leaf), white 30%)', 0.8)} /></g>)}
      <path d="M110 200V110C110 80 140 70 180 40C220 70 250 80 250 110V200Z" style={f('var(--paper2)')} /><path d="M110 200V110C110 80 140 70 180 40C220 70 250 80 250 110V200Z" style={s('var(--gold2)', 2)} />
      <path d="M130 200V118C130 96 152 86 180 64C208 86 230 96 230 118V200" style={s('var(--gold2)', 1)} />
      <path d="M150 196h60v-10h-60Z" style={f('color-mix(in srgb, var(--leaf), #6FB6C8 60%)')} opacity=".7" />
      {range(5).map((i) => <path key={i} d={`M${180 + (i - 2) * 6} 186C${180 + (i - 2) * 10} 160 ${180 + (i - 2) * 4} 150 180 146`} style={s('#BFE3EF', 1.2)} className="iv-water" />)}
    </Svg>
  );
}

export function MoonStars({ className, style }: P) {
  const r = rng(11);
  return (
    <Svg vb="0 0 360 200" className={className} style={style}>
      <circle cx="270" cy="60" r="34" fill="url(#ivGlow)" opacity=".5" />
      <path d="M270 30A30 30 0 1 0 290 84A24 24 0 1 1 270 30Z" fill="url(#ivMoon)" />
      {range(26).map((i) => { const x = r() * 360, y = r() * 190, z = 1 + r() * 2.6; return <path key={i} className="iv-twinkle" style={{ ...f('var(--gold1)'), animationDelay: `${-r() * 3}s` }} d={`M${x} ${y - z * 2}L${x + z * 0.6} ${y - z * 0.6}L${x + z * 2} ${y}L${x + z * 0.6} ${y + z * 0.6}L${x} ${y + z * 2}L${x - z * 0.6} ${y + z * 0.6}L${x - z * 2} ${y}L${x - z * 0.6} ${y - z * 0.6}Z`} />; })}
    </Svg>
  );
}

export function DecoFan({ className, style }: P) {
  return (
    <Svg vb="0 0 360 200" className={className} style={style}>
      {range(5).map((i) => <path key={i} d={`M${180 - 170 + i * 30} 200A${170 - i * 30} ${170 - i * 30} 0 0 1 ${180 + 170 - i * 30} 200`} style={s(GOLD, i === 0 ? 3 : 1.4)} />)}
      {range(13).map((i) => { const a = Math.PI + (i * Math.PI) / 12; return <path key={`r${i}`} d={`M180 200L${180 + Math.cos(a) * 170} ${200 + Math.sin(a) * 170}`} style={s('var(--gold2)', 1)} />; })}
      <circle cx="180" cy="200" r="26" style={f('var(--paper)')} /><circle cx="180" cy="200" r="26" style={s(GOLD, 2)} />
      {[[20, 20], [340, 20]].map(([x, y], i) => <path key={i} d={`M${x} ${y}h${i ? -30 : 30}M${x} ${y}v30M${x + (i ? -8 : 8)} ${y + 8}h${i ? -22 : 22}M${x + (i ? -8 : 8)} ${y + 8}v22`} style={s(GOLD, 1.6)} />)}
    </Svg>
  );
}

export function Alpona({ className, style }: P) {
  return (
    <Svg vb="0 0 360 200" className={className} style={style}>
      <g transform="translate(180 200)" style={s('var(--accent)', 2.2)} opacity=".9">
        {[150, 118, 86, 54].map((r) => <circle key={r} r={r} />)}
        {range(16).map((i) => <path key={i} d="M0 -150C14 -136 14 -122 0 -118C-14 -122 -14 -136 0 -150Z" transform={`rotate(${-90 + i * 12})`} />)}
        {range(12).map((i) => <path key={`b${i}`} d="M0 -86C10 -100 22 -104 30 -100C24 -94 12 -88 0 -86Z" transform={`rotate(${-90 + i * 16})`} />)}
        {range(10).map((i) => <circle key={`d${i}`} cy="-102" r="3" style={f('var(--accent)')} transform={`rotate(${-81 + i * 18})`} />)}
        {range(8).map((i) => <path key={`c${i}`} d="M0 -54C8 -44 8 -36 0 -30C-8 -36 -8 -44 0 -54Z" transform={`rotate(${-84 + i * 24})`} />)}
      </g>
    </Svg>
  );
}

export function Kolam({ className, style }: P) {
  return (
    <Svg vb="0 0 360 120" className={className} style={style}>
      {range(9).map((i) => range(3).map((j) => <circle key={`${i}-${j}`} cx={20 + i * 40} cy={20 + j * 40} r="2.6" style={f('var(--gold2)')} />))}
      {range(8).map((i) => <path key={i} d={`M${20 + i * 40} 20C${40 + i * 40} 0 ${60 + i * 40} 40 ${40 + i * 40} 60C${20 + i * 40} 80 ${40 + i * 40} 100 ${60 + i * 40} 100`} style={s('var(--gold2)', 1.6)} />)}
      {range(8).map((i) => <path key={`b${i}`} d={`M${20 + i * 40} 100C${40 + i * 40} 120 ${60 + i * 40} 80 ${40 + i * 40} 60C${20 + i * 40} 40 ${40 + i * 40} 20 ${60 + i * 40} 20`} style={s('var(--gold2)', 1.6)} />)}
    </Svg>
  );
}

export function Jaali({ className, style }: P) {
  return (
    <Svg vb="0 0 200 260" className={className} style={style}>
      <defs><clipPath id="ivJaaliClip"><path d="M10 260V100C10 50 60 30 100 6C140 30 190 50 190 100V260Z" /></clipPath></defs>
      <g clipPath="url(#ivJaaliClip)">
        <rect width="200" height="260" style={f('color-mix(in srgb, var(--paper2), black 6%)')} />
        {range(9).map((i) => range(11).map((j) => <g key={`${i}-${j}`} transform={`translate(${i * 24 + (j % 2) * 12} ${j * 24})`}><path d="M0 -10L10 0L0 10L-10 0Z" style={s('var(--gold2)', 1.2)} /><circle r="2.6" style={f('var(--gold2)')} /></g>))}
      </g>
      <path d="M10 260V100C10 50 60 30 100 6C140 30 190 50 190 100V260" style={s(GOLD, 4)} />
    </Svg>
  );
}

const feather = (rot: number, k: string) => (
  <g key={k} transform={`translate(180 200) rotate(${rot})`}>
    <path d="M0 0V-170" style={s('var(--gold3)', 2)} />
    {range(22).map((i) => <path key={i} d={`M0 ${-40 - i * 6}q${16 - i * 0.4} -6 ${26 - i * 0.6} -2M0 ${-40 - i * 6}q${-16 + i * 0.4} -6 ${-26 + i * 0.6} -2`} style={s('color-mix(in srgb, var(--leaf), #2F9A8A 50%)', 1.2)} />)}
    <ellipse cy="-150" rx="22" ry="28" fill="#1D6B78" /><ellipse cy="-148" rx="15" ry="19" fill="#2F9A6A" /><ellipse cy="-146" rx="9" ry="12" fill="#0F3F73" /><ellipse cy="-145" rx="4.5" ry="6" fill="#071E3A" />
    <ellipse cy="-150" rx="22" ry="28" style={s('var(--gold1)', 1.4)} />
  </g>
);
export function PeacockFeathers({ className, style }: P) {
  return <Svg vb="0 0 360 200" className={className} style={style}>{feather(-34, 'a')}{feather(0, 'b')}{feather(34, 'c')}</Svg>;
}

export function Chandelier({ className, style }: P) {
  return (
    <Svg vb="0 0 360 200" className={className} style={style}>
      <path d="M180 0V40" style={s('var(--gold2)', 2)} />
      <circle cx="180" cy="110" r="70" fill="url(#ivGlow)" opacity=".45" className="iv-glow" />
      <path d="M100 90C120 120 240 120 260 90" style={s(GOLD, 4)} /><path d="M130 64C144 84 216 84 230 64" style={s(GOLD, 3)} />
      <path d="M180 40L130 64M180 40L230 64M180 40L100 90M180 40L260 90" style={s('var(--gold2)', 1)} />
      {[100, 140, 180, 220, 260].map((x, i) => <g key={x}><path d={`M${x} ${i % 4 === 0 ? 90 : 112}v${30 + (i % 2) * 14}`} style={s('var(--gold1)', 1)} /><path d={`M${x} ${i % 4 === 0 ? 120 : 142 + (i % 2) * 14}l6 10-6 16-6-16Z`} fill="#FFFFFF" style={{ stroke: 'var(--gold2)' }} strokeWidth=".8" /></g>)}
      {[130, 160, 200, 230].map((x) => <g key={x}><path d={`M${x} 60v-12`} style={s('var(--gold2)', 3)} /><path d={`M${x} 46c4 -6 2 -12 0 -16c-2 4 -4 10 0 16Z`} fill="url(#ivFlame)" className="iv-flicker" /></g>)}
    </Svg>
  );
}

export function Snowflakes({ className, style }: P) {
  const r = rng(17);
  return (
    <Svg vb="0 0 360 200" className={className} style={style}>
      {range(16).map((i) => { const x = r() * 360, y = r() * 190, z = 6 + r() * 10; return <g key={i} transform={`translate(${x} ${y})`} className="iv-twinkle" style={{ animationDelay: `${-r() * 3}s` }}>{range(6).map((j) => <path key={j} d={`M0 0V${-z}M0 ${-z * 0.6}l${z * 0.25} ${-z * 0.25}M0 ${-z * 0.6}l${-z * 0.25} ${-z * 0.25}`} transform={`rotate(${j * 60})`} style={s('var(--gold1)', 1)} />)}</g>; })}
    </Svg>
  );
}

export function Kalash({ className, style }: P) {
  return (
    <Svg vb="0 0 200 220" className={className} style={style}>
      {[-50, -25, 0, 25, 50].map((a, i) => <path key={i} d="M0 0C10 -20 8 -50 0 -70C-8 -50 -10 -20 0 0Z" transform={`translate(100 92) rotate(${a})`} style={f(i % 2 ? 'url(#ivLeaf)' : 'url(#ivLeafD)')} />)}
      <ellipse cx="100" cy="72" rx="24" ry="28" fill="#8C6A44" /><path d="M86 56c6-6 22-6 28 0" style={s('#6E5232', 2)} />
      <path d="M70 100H130C150 120 156 160 140 186C130 200 70 200 60 186C44 160 50 120 70 100Z" fill={METAL} />
      <path d="M64 130H136M58 160H142" style={s('var(--feature)', 5)} /><path d="M100 140l6 10-6 10-6-10Z" style={f('var(--feature)')} />
      <path d="M66 96H134V104H66Z" fill={METAL} /><ellipse cx="100" cy="206" rx="46" ry="8" fill={METAL} />
    </Svg>
  );
}

export function PalaceSkyline({ className, style }: P) {
  const dome = (x: number, w: number, h: number) => `M${x - w / 2} ${200 - h}C${x - w / 2} ${200 - h - w * 0.7} ${x} ${200 - h - w} ${x} ${200 - h - w * 1.1}C${x} ${200 - h - w} ${x + w / 2} ${200 - h - w * 0.7} ${x + w / 2} ${200 - h}Z`;
  return (
    <Svg vb="0 0 360 200" className={className} style={style}>
      <g style={f('color-mix(in srgb, var(--gold2), var(--paper) 55%)')}>
        <rect x="40" y="120" width="280" height="80" /><path d={dome(180, 70, 80)} /><path d={dome(100, 36, 80)} /><path d={dome(260, 36, 80)} />
        <rect x="20" y="70" width="18" height="130" /><path d={dome(29, 18, 130)} /><rect x="322" y="70" width="18" height="130" /><path d={dome(331, 18, 130)} />
      </g>
      {range(9).map((i) => <path key={i} d={`M${60 + i * 30} 200v-30a8 8 0 0 1 16 0v30`} style={f('color-mix(in srgb, var(--paper), white 30%)')} opacity=".85" />)}
      <path d="M180 26v-14" style={s('var(--gold2)', 2)} />
    </Svg>
  );
}

/** Map a signature key to its component. 'drapes' is drawn by the scenes themselves (Venue.Drape). */
export const SIGNATURE: Record<Exclude<Signature, 'drapes'>, (p: P) => React.ReactElement> = {
  lotusPond: LotusPond, elephants: Elephants, gopuram: Gopuram, palms: Palms, cypress: Cypress, moonStars: MoonStars, decoFan: DecoFan,
  alpona: Alpona, kolam: Kolam, jaali: Jaali, peacockFeather: PeacockFeathers, chandelier: Chandelier, snowflakes: Snowflakes, kalash: Kalash, palace: PalaceSkyline,
};
/** motifs that hang from the top rather than stand on the ground */
export const SKY_SIGNATURES: Signature[] = ['moonStars', 'chandelier', 'snowflakes'];
