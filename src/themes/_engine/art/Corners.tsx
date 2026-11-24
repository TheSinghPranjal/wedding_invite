import type { CSSProperties } from 'react';
import type { CornerKind } from '../spec';
import { rng } from '../lib/rng';
import { CornerBouquet, rose, smallLeaf, tropLeaf, bloom } from './Flora';

type P = { className?: string; style?: CSSProperties; seed?: number };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const Svg = ({ className, style, children }: { className?: string; style?: CSSProperties; children: React.ReactNode }) => (
  <svg viewBox="0 0 300 300" className={className} style={style} aria-hidden="true" focusable="false">{children}</svg>
);

const mari = (x: number, y: number, r: number, k: string | number) => (
  <g key={k} transform={`translate(${x} ${y})`}>{range(14).map((i) => <ellipse key={i} cy={-r * 0.55} rx={r * 0.28} ry={r * 0.5} transform={`rotate(${i * 26})`} fill={i % 2 ? 'url(#ivMari)' : 'url(#ivMariO)'} />)}<circle r={r * 0.35} fill="#E08A1E" /></g>
);
const lotusTop = (x: number, y: number, r: number, k: string | number, a = 0) => (
  <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
    {[-50, -25, 0, 25, 50].map((t) => <path key={t} d={`M0 0C${r * 0.4} ${-r * 0.4} ${r * 0.3} ${-r} 0 ${-r * 1.15}C${-r * 0.3} ${-r} ${-r * 0.4} ${-r * 0.4} 0 0Z`} transform={`rotate(${t})`} fill="url(#ivRose)" stroke="#FFFFFF" strokeWidth=".8" />)}
  </g>
);

/** Top-left corner decoration in the theme's chosen style (mirror with CSS for the other corners). viewBox 300x300. */
export function Corner({ kind, className, style, seed = 3 }: P & { kind: CornerKind }) {
  const r = rng(seed);
  if (kind === 'none') return null;
  if (kind === 'whiteFloral') return <CornerBouquet className={className} style={style} seed={seed} />;
  if (kind === 'deco') return (
    <Svg className={className} style={style}>
      <g fill="none" style={{ stroke: 'url(#ivGold)' }} strokeWidth="2">
        <path d="M14 14H200M14 14V200M30 30H150M30 30V150M46 46H100M46 46V100" />
        {range(5).map((i) => <path key={i} d={`M14 14L${90 - i * 14} ${14 + i * 18 + 40}`} strokeWidth="1" />)}
        <path d="M14 14m40 0a40 40 0 0 1 -40 40" /><path d="M14 14m70 0a70 70 0 0 1 -70 70" strokeWidth="1" />
      </g>
      <path d="M30 30l8 8-8 8-8-8Z" style={{ fill: 'var(--gold2)' }} />
    </Svg>
  );
  if (kind === 'leaves') return (
    <Svg className={className} style={style}>
      {tropLeaf(10, 40, 190, 128, 'a', 0.26)}{tropLeaf(40, 10, 170, 152, 'b', 0.26)}{tropLeaf(0, 110, 140, 100, 'c', 0.24)}{tropLeaf(110, 0, 140, 170, 'd', 0.24)}
      {range(10).map((i) => smallLeaf(20 + r() * 140, 20 + r() * 140, 22 + r() * 16, r() * 360, `s${i}`, i % 2 ? 'url(#ivLeafL)' : 'url(#ivLeafD)'))}
    </Svg>
  );
  if (kind === 'marigold') return (
    <Svg className={className} style={style}>
      {range(12).map((i) => smallLeaf(10 + r() * 170, 10 + r() * 170, 26 + r() * 14, r() * 360, `l${i}`, i % 2 ? 'url(#ivLeaf)' : 'url(#ivLeafL)'))}
      {mari(46, 46, 40, 'a')}{mari(118, 30, 30, 'b')}{mari(30, 120, 30, 'c')}{mari(100, 96, 24, 'd')}{mari(170, 22, 20, 'e')}{mari(22, 180, 20, 'f')}
      {range(6).map((i) => <circle key={`d${i}`} cx={60 + r() * 120} cy={60 + r() * 120} r={4} style={{ fill: 'var(--feature)' }} />)}
    </Svg>
  );
  if (kind === 'lotus') return (
    <Svg className={className} style={style}>
      {range(6).map((i) => <ellipse key={i} cx={20 + r() * 150} cy={20 + r() * 150} rx={26} ry={12} transform={`rotate(${r() * 180} ${20 + r() * 150} ${20 + r() * 150})`} fill="url(#ivLeaf)" />)}
      {lotusTop(60, 70, 40, 'a', 135)}{lotusTop(140, 40, 26, 'b', 150)}{lotusTop(36, 150, 26, 'c', 120)}
      {range(5).map((i) => bloom(100 + r() * 60, 90 + r() * 60, 10, `bl${i}`))}
    </Svg>
  );
  // roses
  return (
    <Svg className={className} style={style}>
      {range(16).map((i) => smallLeaf(10 + r() * 180, 10 + r() * 180, 24 + r() * 16, r() * 360, `l${i}`, i % 3 ? 'url(#ivLeaf)' : 'url(#ivLeafL)'))}
      {rose(44, 44, 34, 'a')}{rose(112, 28, 24, 'b', 'ivory')}{rose(28, 112, 24, 'c', 'ivory')}{rose(96, 92, 20, 'd')}{rose(166, 20, 16, 'e')}{rose(20, 170, 16, 'f')}
      {range(8).map((i) => <circle key={`d${i}`} cx={60 + r() * 130} cy={60 + r() * 130} r={3.2} fill="url(#ivRose)" />)}
    </Svg>
  );
}
