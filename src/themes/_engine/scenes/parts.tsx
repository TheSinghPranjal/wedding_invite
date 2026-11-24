import { createContext, useContext, type CSSProperties } from 'react';
import type { ThemeSpec, Signature } from '../spec';
import { GoldenMandala, LotusMandala, ornaments, type MandalaKind, type OrnSpec } from '../art/Mandala';
import { LanternRow, type LanternSpec } from '../art/Lantern';
import { GaneshaLine, GaneshaMark, Om } from '../art/Ganesha';
import { GoldFrame } from '../art/Venue';
import { Corner } from '../art/Corners';
import { SIGNATURE, SKY_SIGNATURES, Kalash } from '../art/Motifs';
import { A } from './common';
import { SceneOrnaments } from './kit';
import { couple, weddingDate, timeOf } from './data';

export const SpecCtx = createContext<ThemeSpec | null>(null);
export const useSpec = () => {
  const s = useContext(SpecCtx);
  if (!s) throw new Error('Engine scenes must render inside <InviteEngine>');
  return s;
};

/** Side-entering mandalas in this theme's families. */
export function Ornaments({ alt = false, op = 0.4 }: { alt?: boolean; op?: number }) {
  const s = useSpec();
  const [a, b, c] = s.mandalas;
  const specs: OrnSpec[] = alt ? ornaments(b, c ?? a, op) : ornaments(a, b, op);
  return <SceneOrnaments specs={specs} color="var(--gold2)" />;
}
export function BoardOrnaments({ alt = false, op = 0.4 }: { alt?: boolean; op?: number }) {
  const s = useSpec();
  const [a, b, c] = s.mandalas;
  return <SceneOrnaments specs={alt ? ornaments(b, c ?? a, op) : ornaments(a, b, op)} color="var(--gold2)" inBoard />;
}

/** Background pattern for the card. */
export const Pattern = ({ opacity = 1 }: { opacity?: number }) => {
  const s = useSpec();
  if (s.pattern === 'none') return null;
  return <svg className="iv-pattern" style={{ opacity }} aria-hidden="true" focusable="false"><rect width="100%" height="100%" fill={`url(#ivPat-${s.pattern})`} /></svg>;
};

/** Theme frame around the card. */
export function Frame({ className = '', inset = 3.4 }: { className?: string; inset?: number }) {
  const s = useSpec();
  if (s.frame === 'none') return null;
  if (s.frame === 'kasavu') return (
    <A className={className} style={{ inset: 0, zIndex: 7, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', inset: `${inset}cqw`, border: '1.6cqw solid transparent', borderImage: 'linear-gradient(90deg,var(--gold3),var(--gold1),var(--gold2),var(--gold1),var(--gold3)) 1', boxShadow: 'inset 0 0 0 .8cqw var(--paper), inset 0 0 0 1.1cqw var(--feature)' }} />
    </A>
  );
  if (s.frame === 'deco') return (
    <A className={className} style={{ inset: 0, zIndex: 7, pointerEvents: 'none' }}>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: 'absolute', width: '30cqw', height: '30cqw', [i % 2 ? 'right' : 'left']: `${inset}cqw`, [i < 2 ? 'top' : 'bottom']: `${inset}cqw`, transform: `scale(${i % 2 ? -1 : 1},${i < 2 ? 1 : -1})` }}><Corner kind="deco" className="iv-fit" /></div>)}
      <div style={{ position: 'absolute', inset: `${inset + 1}cqw`, border: '1px solid var(--gold2)', opacity: 0.6 }} />
    </A>
  );
  return <A className={className} style={{ inset: 0, zIndex: 7 }}><GoldFrame inset={s.frame === 'double' ? inset + 1 : inset} /></A>;
}

/** Four corner decorations; top pair larger. */
export function Corners({ top = 58, bottom = 46, className = '', only }: { top?: number; bottom?: number; className?: string; only?: 'top' | 'bottom' }) {
  const s = useSpec();
  if (s.corner === 'none') return null;
  const items = [
    { left: '-3cqw', top: '-2cqw', t: '', w: top }, { right: '-3cqw', top: '-2cqw', t: 'scaleX(-1)', w: top },
    { left: '-3cqw', bottom: '-2cqw', t: 'scaleY(-1)', w: bottom }, { right: '-3cqw', bottom: '-2cqw', t: 'scale(-1,-1)', w: bottom },
  ].filter((_, i) => (only === 'top' ? i < 2 : only === 'bottom' ? i >= 2 : true));
  return <>{items.map(({ t, w, ...pos }, i) => <A key={i} className={className} style={{ ...pos, width: `${w}cqw`, height: `${w}cqw`, zIndex: 4 }}><Corner kind={s.corner} seed={4 + i * 3} className="iv-fit" style={{ transform: t }} /></A>)}</>;
}

const SETS: Record<string, LanternSpec[]> = {
  pair: [{ x: 13, len: 80, w: 9, depth: 0.8 }, { x: 87, len: 52, w: 9, depth: 0.8 }],
  four: [{ x: 14, len: 46, w: 9, depth: 0.8 }, { x: 23, len: 22, w: 6.5, depth: 0.35 }, { x: 77, len: 22, w: 6.5, depth: 0.35 }, { x: 86, len: 46, w: 9, depth: 0.8 }],
  side: [{ x: 84, len: 34, w: 7, depth: 0.4 }, { x: 91, len: 58, w: 9, depth: 0.8 }],
  row: [{ x: 7, len: 6, w: 8, depth: 0.4 }, { x: 16, len: 16, w: 8, depth: 0.7 }, { x: 25, len: 4, w: 8, depth: 0.5 }, { x: 75, len: 4, w: 8, depth: 0.5 }, { x: 84, len: 16, w: 8, depth: 0.7 }, { x: 93, len: 6, w: 8, depth: 0.4 }],
};
/** Hanging elements in the theme's chosen kind (lanterns, bells, marigolds, crystals, stars, diyas …). */
export function Hangings({ set = 'four', className = '' }: { set?: keyof typeof SETS; className?: string }) {
  const s = useSpec();
  if (s.hanging === 'none') return null;
  const scale = s.hanging === 'marigold' ? 0.7 : s.hanging === 'stars' ? 0.7 : 1;
  return <A className={className} style={{ inset: 0, zIndex: 6 }}><LanternRow items={SETS[set].map((l) => ({ ...l, w: l.w * scale, lamp: s.hanging === 'pendant' ? 'pendant' : s.hanging as LanternSpec['lamp'] }))} /></A>;
}

/** Signature artwork: sky motifs hang from the top, ground motifs stand on the bottom edge. */
export function SignatureArt({ which, className = '', opacity = 1, style }: { which?: Signature; className?: string; opacity?: number; style?: CSSProperties }) {
  const s = useSpec();
  const sig = which ?? s.signature;
  if (sig === 'drapes') return null;
  const Comp = SIGNATURE[sig];
  const sky = SKY_SIGNATURES.includes(sig);
  if (sig === 'jaali' || sig === 'kalash') return <A className={className} style={{ left: '22cqw', right: '22cqw', bottom: '3cqw', opacity, zIndex: 3, ...style }}><Comp className="iv-fit-w" /></A>;
  return <A className={className} style={{ left: 0, right: 0, [sky ? 'top' : 'bottom']: 0, opacity, zIndex: sky ? 2 : 3, ...style }}><Comp className="iv-fit-w" /></A>;
}
export const isSky = (sig: Signature) => SKY_SIGNATURES.includes(sig);

/** Hero emblem in the theme's style. */
export function Emblem({ className = '', size = 58 }: { className?: string; size?: number }) {
  const s = useSpec();
  const c = couple();
  const box: CSSProperties = { width: `${size}cqw`, margin: '0 auto' };
  if (s.emblem === 'ganesha') return <div className={className} style={box}><GaneshaLine className="iv-fit-w" stroke="url(#ivGold)" /></div>;
  if (s.emblem === 'ganeshaMark') return <div className={className} style={{ ...box, width: `${size * 0.62}cqw` }}><GaneshaMark className="iv-fit-w" stroke="url(#ivGold)" /></div>;
  if (s.emblem === 'kalash') return <div className={className} style={{ ...box, width: `${size * 0.6}cqw` }}><Kalash className="iv-fit-w" /></div>;
  if (s.emblem === 'om') return <div className={className} style={{ ...box, display: 'grid', placeItems: 'center', position: 'relative', aspectRatio: '1' }}><div style={{ position: 'absolute', inset: 0, color: 'var(--gold2)', opacity: 0.55 }}><LotusMandala className="iv-fit" speed={0.4} /></div><Om size={`${size * 0.42}cqw`} className="iv-foil" color="var(--gold2)" /></div>;
  if (s.emblem === 'lotus') return <div className={className} style={{ ...box, aspectRatio: '1', color: 'var(--gold2)' }}><GoldenMandala kind="lotus" speed={0.5} className="iv-fit" /></div>;
  // monogram
  return (
    <div className={className} style={{ ...box, aspectRatio: '1', position: 'relative', display: 'grid', placeItems: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, color: 'var(--gold2)' }}><GoldenMandala kind="medallion" speed={0.4} className="iv-fit" /></div>
      <div style={{ position: 'absolute', inset: '22%', borderRadius: '50%', background: 'var(--paper)' }} />
      <p className="iv-display" style={{ position: 'relative', fontSize: `${size * 0.22}cqw`, color: 'var(--accent)', letterSpacing: '.04em' }}>{c.bride.charAt(0)}<span className="iv-names" style={{ color: 'var(--gold2)', margin: '0 .12em', fontSize: '.55em', textTransform: 'none' }}>&amp;</span>{c.groom.charAt(0)}</p>
    </div>
  );
}

/** MONTH / WEEKDAY | DD | TIME / YEAR, as on printed cards. Uses the wedding date, or an event's ISO date. */
export function DateBlock({ color = 'var(--accent)', line = 'var(--gold2)', iso }: { color?: string; line?: string; iso?: string }) {
  const d = iso ? (() => { const x = new Date(`${iso}T12:00:00+05:30`); const f = (o: Intl.DateTimeFormatOptions) => x.toLocaleDateString('en-IN', { ...o, timeZone: 'Asia/Kolkata' }).toUpperCase(); return { month: f({ month: 'long' }), weekday: f({ weekday: 'long' }), day: f({ day: '2-digit' }), year: f({ year: 'numeric' }) }; })() : weddingDate();
  const t = iso ? '' : timeOf();
  if (!d) return <p className="iv-display" style={{ fontSize: '4cqw', color }}>Date to be announced</p>;
  const side = (txt: string) => <span className="iv-display" style={{ fontSize: '3.6cqw', letterSpacing: '.14em', padding: '1.6cqw 0', borderTop: `1px solid ${line}`, borderBottom: `1px solid ${line}`, width: '25cqw', textAlign: 'center' }}>{txt}</span>;
  return (
    <div style={{ color, display: 'grid', justifyItems: 'center', gap: '1cqw' }}>
      <span className="iv-display" style={{ fontSize: '3.6cqw', letterSpacing: '.24em' }}>{d.month}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '3cqw' }}>{side(d.weekday)}<span className="iv-display" style={{ fontSize: '13cqw', lineHeight: 1, letterSpacing: 0 }}>{d.day}</span>{side(t ? `AT ${t}` : 'TIME TBA')}</div>
      <span className="iv-display" style={{ fontSize: '3.8cqw', letterSpacing: '.2em' }}>{d.year}</span>
    </div>
  );
}

export type { MandalaKind };
