import type { CSSProperties, ReactNode } from 'react';
import { rng } from '../lib/rng';

type P = { className?: string; style?: CSSProperties };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const Svg = ({ vb, className, style, children, preserve }: P & { vb: string; children: ReactNode; preserve?: string }) => (
  <svg viewBox={vb} className={className} style={style} preserveAspectRatio={preserve} aria-hidden="true" focusable="false">{children}</svg>
);

/* ---------- primitives (return <g>) ---------- */

/** Layered white gardenia / jasmine bloom. */
export const bloom = (x: number, y: number, r: number, k: string | number, tilt = 0) => (
  <g key={k} transform={`translate(${x} ${y}) rotate(${tilt})`} className="gm-bloom-g">
    {range(8).map((i) => <ellipse key={`a${i}`} cx="0" cy={-r * 0.55} rx={r * 0.42} ry={r * 0.6} transform={`rotate(${i * 45})`} fill="url(#gmBloom)" stroke="#CFCAB4" strokeWidth=".8" />)}
    {range(6).map((i) => <ellipse key={`b${i}`} cx="0" cy={-r * 0.36} rx={r * 0.3} ry={r * 0.42} transform={`rotate(${i * 60 + 22})`} fill="#FFFFFF" stroke="#D8D3BF" strokeWidth=".7" />)}
    {range(5).map((i) => <ellipse key={`c${i}`} cx="0" cy={-r * 0.18} rx={r * 0.17} ry={r * 0.25} transform={`rotate(${i * 72 + 10})`} fill="#FBFAF2" stroke="#DCD7C2" strokeWidth=".6" />)}
    <circle r={r * 0.09} fill="#EAD9A0" />
  </g>
);

export const daisy = (x: number, y: number, r: number, k: string | number) => (
  <g key={k} transform={`translate(${x} ${y})`}>
    {range(14).map((i) => <ellipse key={i} cx="0" cy={-r * 0.55} rx={r * 0.16} ry={r * 0.48} transform={`rotate(${i * (360 / 14)})`} fill="#FFFFFF" stroke="#DAD6C6" strokeWidth=".5" />)}
    <circle r={r * 0.3} fill="#E9B934" /><circle r={r * 0.17} fill="#D49A22" opacity=".6" />
  </g>
);

/** Yellow mimosa spray: arching stem with pom-pom clusters. */
export const mimosa = (x: number, y: number, len: number, angle: number, k: string | number, seed = 1) => {
  const r = rng(seed);
  return (
    <g key={k} transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0 0Q${len * 0.2} ${-len * 0.5} ${len * 0.05} ${-len}`} fill="none" stroke="#7A6A3A" strokeWidth="1.1" />
      {range(Math.round(len / 6)).map((i) => {
        const t = i / (len / 6), px = len * 0.2 * 2 * t * (1 - t) + len * 0.05 * t * t, py = -len * t;
        const side = i % 2 ? 1 : -1;
        return <g key={i}><path d={`M${px} ${py}l${side * 6} -3`} stroke="#7A6A3A" strokeWidth=".7" />{range(3).map((j) => <circle key={j} cx={px + side * (6 + j * 3 + r() * 2)} cy={py - 3 - r() * 4 + j} r={1.8 + r()} fill={j % 2 ? '#F2C230' : '#F7D54A'} />)}</g>;
      })}
    </g>
  );
};

/** Pale pink astilbe plume. */
export const plume = (x: number, y: number, h: number, k: string | number, lean = 0, seed = 2) => {
  const r = rng(seed);
  return (
    <g key={k} transform={`translate(${x} ${y}) rotate(${lean})`}>
      <path d={`M0 0V${-h}`} stroke="#B8A08E" strokeWidth=".8" />
      {range(Math.round(h / 3)).map((i) => {
        const t = i / (h / 3), w = 7 * (1 - t) + 1.5;
        return <circle key={i} cx={(r() - 0.5) * w * 2} cy={-h * 0.25 - t * h * 0.75} r={1.1 + r() * 0.9} fill={r() > 0.4 ? '#F2C9CC' : '#E9AEB4'} />;
      })}
    </g>
  );
};

/** Long tropical (calathea) leaf with stripes. */
export const tropLeaf = (x: number, y: number, len: number, angle: number, k: string | number, w = 0.32) => (
  <g key={k} transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path d={`M0 0C${len * w} ${-len * 0.25} ${len * w} ${-len * 0.75} 0 ${-len}C${-len * w} ${-len * 0.75} ${-len * w} ${-len * 0.25} 0 0Z`} fill="url(#gmLeaf)" />
    <path d={`M0 0V${-len * 0.98}`} stroke="#D7DFC2" strokeWidth="1.1" />
    {range(9).map((i) => { const t = 0.1 + i * 0.09, yy = -len * t, ww = len * w * 0.7 * Math.sin(Math.PI * t); return <path key={i} d={`M0 ${yy}Q${ww * 0.6} ${yy - 8} ${ww} ${yy - 14}M0 ${yy}Q${-ww * 0.6} ${yy - 8} ${-ww} ${yy - 14}`} stroke="#CBD6B4" strokeWidth=".6" fill="none" opacity=".8" />; })}
  </g>
);

export const smallLeaf = (x: number, y: number, s: number, a: number, k: string | number, fill = 'url(#gmLeafL)') => (
  <path key={k} d={`M0 0C${s * 0.4} ${-s * 0.3} ${s * 0.4} ${-s * 0.8} 0 ${-s}C${-s * 0.4} ${-s * 0.8} ${-s * 0.4} ${-s * 0.3} 0 0Z`} transform={`translate(${x} ${y}) rotate(${a})`} fill={fill} />
);

/** Spiral blush rose. */
export const rose = (x: number, y: number, r: number, k: string | number, tone: 'blush' | 'ivory' | 'red' = 'blush') => {
  const c = tone === 'red' ? ['#C23A3F', '#8E1F2A'] : tone === 'ivory' ? ['#FBF4E8', '#D9C7AE'] : ['#F3D3CB', '#C99189'];
  return (
    <g key={k} transform={`translate(${x} ${y})`}>
      <circle r={r} fill={tone === 'blush' ? 'url(#gmRose)' : c[0]} stroke={c[1]} strokeWidth=".6" />
      <path d={`M${-r * 0.7} ${r * 0.2}C${-r * 0.6} ${-r * 0.6} ${r * 0.5} ${-r * 0.7} ${r * 0.6} 0C${r * 0.6} ${r * 0.5} ${-r * 0.1} ${r * 0.6} ${-r * 0.2} ${r * 0.1}C${-r * 0.2} ${-r * 0.3} ${r * 0.3} ${-r * 0.3} ${r * 0.25} ${r * 0.05}`} fill="none" stroke={c[1]} strokeWidth={Math.max(0.7, r * 0.07)} strokeLinecap="round" />
    </g>
  );
};

/* ---------- compositions ---------- */

/** Dense white floral corner (top-left orientation; mirror / rotate with CSS for other corners). viewBox 300x300. */
export function CornerBouquet({ className, style, seed = 4, plumes = true }: P & { seed?: number; plumes?: boolean }) {
  const r = rng(seed);
  return (
    <Svg vb="0 0 300 300" className={className} style={style}>
      {tropLeaf(20, 40, 150, 120, 'l1', 0.28)}{tropLeaf(40, 20, 130, 150, 'l2', 0.28)}
      {range(14).map((i) => smallLeaf(10 + r() * 160, 10 + r() * 160, 22 + r() * 18, r() * 360, `s${i}`, i % 3 ? 'url(#gmLeafL)' : 'url(#gmLeafD)'))}
      {plumes && range(6).map((i) => plume(110 + i * 22, 6 + (i % 2) * 10, 60 + r() * 40, `p${i}`, 180 + (r() - 0.5) * 20, seed + i))}
      {mimosa(30, 150, 110, 160, 'm1', seed + 3)}{mimosa(150, 40, 90, 120, 'm2', seed + 5)}
      {bloom(40, 40, 38, 'b1', 10)}{bloom(100, 26, 30, 'b2', 40)}{bloom(26, 106, 32, 'b3', -20)}{bloom(86, 86, 26, 'b4', 70)}
      {bloom(150, 14, 22, 'b5')}{bloom(16, 168, 24, 'b6', 30)}
      {range(7).map((i) => daisy(60 + r() * 120, 50 + r() * 90, 8 + r() * 5, `d${i}`))}
    </Svg>
  );
}

/** Row of pale pink plumes (top or bottom fringe). viewBox 300x80, plumes grow upward. */
export function PinkFringe({ className, style, seed = 7, count = 16 }: P & { seed?: number; count?: number }) {
  const r = rng(seed);
  return (
    <Svg vb="0 0 300 80" className={className} style={style} preserve="none">
      {range(count).map((i) => plume(10 + (i * 280) / (count - 1) + (r() - 0.5) * 8, 80, 40 + r() * 36, i, (r() - 0.5) * 22, seed + i))}
      {range(6).map((i) => smallLeaf(20 + i * 52, 80, 18, (r() - 0.5) * 60, `l${i}`))}
    </Svg>
  );
}

/** Bottom bouquet bank: white blooms, daisies, plumes and leaves across the full width. viewBox 360x150. */
export function FloralBank({ className, style, seed = 11 }: P & { seed?: number }) {
  const r = rng(seed);
  return (
    <Svg vb="0 0 360 150" className={className} style={style}>
      {range(18).map((i) => plume(100 + i * 9 + (r() - 0.5) * 6, 150, 50 + r() * 50, `p${i}`, (r() - 0.5) * 24, seed + i))}
      {tropLeaf(30, 150, 120, -30, 'tl')}{tropLeaf(330, 150, 120, 30, 'tr')}
      {range(16).map((i) => smallLeaf(r() * 360, 110 + r() * 40, 20 + r() * 16, (r() - 0.5) * 120, `l${i}`, i % 2 ? 'url(#gmLeaf)' : 'url(#gmLeafL)'))}
      {mimosa(70, 130, 80, 20, 'm1', seed + 2)}{mimosa(290, 130, 80, -20, 'm2', seed + 3)}
      {bloom(20, 120, 30, 'b1')}{bloom(70, 136, 26, 'b2', 30)}{bloom(340, 120, 30, 'b3')}{bloom(290, 136, 26, 'b4', -30)}{bloom(44, 90, 22, 'b5', 10)}{bloom(316, 90, 22, 'b6', -10)}
      {range(12).map((i) => daisy(i < 6 ? 60 + r() * 70 : 230 + r() * 70, 110 + r() * 36, 6 + r() * 4, `d${i}`))}
    </Svg>
  );
}

/** Saffron side panel with gold-foil botanical engraving (stroke paths have gm-draw). viewBox 100x400. */
export function FoilBotanical({ className, style, seed = 5 }: P & { seed?: number }) {
  const r = rng(seed);
  return (
    <Svg vb="0 0 100 400" className={className} style={style} preserve="xMidYMid slice">
      <rect width="100" height="400" fill="url(#gmSaffron)" />
      <g fill="none" stroke="url(#gmFoil)" strokeWidth="1.8" strokeLinecap="round" opacity=".95">
        {range(4).map((i) => {
          const y = 40 + i * 95, dx = i % 2 ? 70 : 30;
          return (
            <g key={i}>
              <path className="gm-draw" d={`M${dx} ${y + 90}C${dx - 30} ${y + 50} ${dx + 30} ${y + 30} ${dx} ${y}`} />
              {range(4).map((j) => <path key={j} className="gm-draw" d={`M${dx + (j % 2 ? 8 : -8)} ${y + 20 + j * 18}c${j % 2 ? 18 : -18} -6 ${j % 2 ? 24 : -24} -18 ${j % 2 ? 20 : -20} -28c${j % 2 ? -10 : 10} 2 ${j % 2 ? -18 : 18} 14 ${j % 2 ? -20 : 20} 28`} />)}
              <g transform={`translate(${dx} ${y})`}>{range(7).map((k) => <ellipse key={k} className="gm-draw" cx="0" cy="-9" rx="4.5" ry="9" transform={`rotate(${k * 51})`} />)}<circle r="3" fill="url(#gmFoil)" /></g>
            </g>
          );
        })}
      </g>
      <g fill="url(#gmFoil)" opacity=".75">{range(40).map((i) => <circle key={i} cx={r() * 100} cy={r() * 400} r={0.8 + r() * 1.6} />)}</g>
    </Svg>
  );
}

/** Garland of roses + foliage forming an arch (welcome scene). viewBox 360x220, arch spans the top. */
export function RoseArch({ className, style, seed = 21 }: P & { seed?: number }) {
  const r = rng(seed);
  const pts = range(26).map((i) => { const t = i / 25, a = Math.PI * (1 - t); return { x: 180 + Math.cos(a) * 176, y: 214 - Math.sin(a) * 196 }; });
  return (
    <Svg vb="0 0 360 220" className={className} style={style}>
      {pts.map((p, i) => <g key={`l${i}`}>{smallLeaf(p.x, p.y, 26, r() * 360, `a${i}`, 'url(#gmLeaf)')}{smallLeaf(p.x + 6, p.y + 4, 20, r() * 360, `b${i}`, 'url(#gmLeafL)')}</g>)}
      {pts.map((p, i) => (i % 2 ? rose(p.x + (r() - 0.5) * 10, p.y + (r() - 0.5) * 10, 9 + r() * 6, `r${i}`, i % 5 === 0 ? 'ivory' : 'blush') : <circle key={`d${i}`} cx={p.x} cy={p.y + 8} r="3" fill="#F3D3CB" />))}
      {range(8).map((i) => { const p = pts[3 + i * 3]; return <path key={`h${i}`} d={`M${p.x} ${p.y}q${(r() - 0.5) * 10} 20 0 ${30 + r() * 20}`} stroke="#7E9A62" strokeWidth="1" fill="none" />; })}
    </Svg>
  );
}

/** Two flowering branches meeting overhead (final card). viewBox 300x260. */
export function BranchArch({ className, style, seed = 31 }: P & { seed?: number }) {
  const r = rng(seed);
  const side = (flip: boolean) => (
    <g transform={flip ? 'translate(300 0) scale(-1 1)' : undefined}>
      <path d="M40 260C34 200 30 140 60 90C80 60 110 44 136 36" fill="none" stroke="#A88660" strokeWidth="7" strokeLinecap="round" />
      <path d="M40 260C34 200 30 140 60 90" fill="none" stroke="#C8A57A" strokeWidth="2" />
      {range(9).map((i) => { const t = i / 8, x = 40 + t * 96 - Math.sin(t * 3) * 14, y = 230 - t * 194; return <g key={i}>{smallLeaf(x, y, 22, -60 + r() * 120, `l${i}`, 'url(#gmLeafL)')}{bloom(x + (r() - 0.5) * 16, y, 9 + r() * 5, `b${i}`, r() * 90)}{rose(x + 10, y + 12, 5 + r() * 3, `r${i}`)}</g>; })}
    </g>
  );
  return <Svg vb="0 0 300 260" className={className} style={style}>{side(false)}{side(true)}</Svg>;
}

/** Marigold garland swag (haldi). viewBox 300x60. */
export function MarigoldSwag({ className, style }: P) {
  const pts = range(22).map((i) => { const t = i / 21; return { x: 6 + t * 288, y: 8 + Math.sin(t * Math.PI) * 40 }; });
  return (
    <Svg vb="0 0 300 60" className={className} style={style}>
      {pts.map((p, i) => <g key={i}><circle cx={p.x} cy={p.y} r="7" fill={i % 3 ? 'url(#gmMari)' : 'url(#gmMariO)'} /><circle cx={p.x} cy={p.y} r="2.5" fill="#C8621A" opacity=".5" /></g>)}
      {[0.25, 0.5, 0.75].map((t) => <g key={t} transform={`translate(${6 + t * 288} ${8 + Math.sin(t * Math.PI) * 40})`}>{range(4).map((j) => <circle key={j} cy={10 + j * 9} r="5" fill="url(#gmMari)" />)}<path d="M0 44v10" stroke="#3E5A2E" strokeWidth="2" /></g>)}
    </Svg>
  );
}

/** Vertical marigold + bead string with tassel (palace arch). viewBox 20x260. */
export function FlowerString({ className, style }: P) {
  return (
    <Svg vb="0 0 20 260" className={className} style={style}>
      <path d="M10 0V236" stroke="#9C3B2E" strokeWidth="1" />
      {range(16).map((i) => (i % 4 === 1 ? <g key={i}><circle cx="10" cy={10 + i * 14} r="6.5" fill="url(#gmMari)" stroke="#C8621A" strokeWidth=".8" /><circle cx="10" cy={10 + i * 14} r="2" fill="#C23A3F" /></g> : <circle key={i} cx="10" cy={10 + i * 14} r="2.6" fill={i % 2 ? '#C23A3F' : '#F2C230'} />))}
      <path d="M6 236h8l3 22H3Z" fill="#2E5A30" /><circle cx="10" cy="236" r="3" fill="#C6A052" />
    </Svg>
  );
}

/** Mehendi henna motif drawn progressively (stroke paths gm-draw). viewBox 200x200. */
export function HennaMotif({ className, style, stroke = '#7A4A26' }: P & { stroke?: string }) {
  return (
    <Svg vb="0 0 200 200" className={className} style={style}>
      <g fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round">
        <circle className="gm-draw" cx="100" cy="100" r="18" /><circle className="gm-draw" cx="100" cy="100" r="8" />
        {range(12).map((i) => <path key={i} className="gm-draw" d="M100 82C108 70 108 58 100 46C92 58 92 70 100 82Z" transform={`rotate(${i * 30} 100 100)`} />)}
        {range(12).map((i) => <path key={`b${i}`} className="gm-draw" d="M100 42c6-6 6-14 0-18c-6 4-6 12 0 18" transform={`rotate(${i * 30 + 15} 100 100)`} />)}
        <circle className="gm-draw" cx="100" cy="100" r="62" strokeDasharray="2 4" />
        {range(24).map((i) => <path key={`c${i}`} className="gm-draw" d="M100 30q5-8 0-14q-5 6 0 14" transform={`rotate(${i * 15} 100 100)`} />)}
        <circle className="gm-draw" cx="100" cy="100" r="88" />
      </g>
    </Svg>
  );
}

/** Small floral wreath ring for couples (welcome / engagement). viewBox 200x200. */
export function FlowerWreath({ className, style, seed = 41 }: P & { seed?: number }) {
  const r = rng(seed);
  return (
    <Svg vb="0 0 200 200" className={className} style={style}>
      {range(30).map((i) => { const a = (i / 30) * Math.PI * 2, x = 100 + Math.cos(a) * 84, y = 100 + Math.sin(a) * 84; return <g key={i}>{smallLeaf(x, y, 14, (a * 180) / Math.PI + 90 + (r() - 0.5) * 40, `l${i}`, 'url(#gmLeafL)')}{i % 3 === 0 ? rose(x, y, 7, `r${i}`, i % 2 ? 'blush' : 'red') : <circle cx={x} cy={y} r={3 + r() * 2} fill={['#EE9B2A', '#F3D3CB', '#C23A3F', '#F7D54A'][i % 4]} />}</g>; })}
    </Svg>
  );
}
