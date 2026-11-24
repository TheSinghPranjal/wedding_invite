import { LotusMandala, GoldenMandala } from '../art/Mandala';
import { GaneshaMark } from '../art/Ganesha';
import { MarigoldSwag, HennaMotif, RoseArch, FlowerWreath } from '../art/Flora';
import { Corner } from '../art/Corners';
import { Drape, HaldiThali, ChampagneGlasses } from '../art/Venue';
import { Couple } from '../art/People';
import { Petals, GoldDust } from '../art/Particles';
import { A } from './common';
import { PatternBg } from './kit';
import { Hangings, SignatureArt, useSpec } from './parts';

/** Corner in the theme's style (leaves when a theme has none). */
const TC = ({ className, seed, style }: { className?: string; seed?: number; style?: React.CSSProperties }) => {
  const s = useSpec();
  return <Corner kind={s.corner === 'none' ? 'leaves' : s.corner} className={className} seed={seed} style={style} />;
};

/* Each event has a full-card Decor layer and a Hero drawn inside the scene's hero box (between title and details). */

const Halo = ({ color, kind = 'lotus' as const, op = 0.5 }: { color: string; kind?: 'lotus' | 'sunburst' | 'medallion' | 'paisley' | 'temple'; op?: number }) => (
  <A className="ev-halo" style={{ left: '8cqw', right: '8cqw', top: '22%', height: '84cqw', color, opacity: op }}><div data-mandala="70" className="iv-fit"><GoldenMandala kind={kind} speed={0.5} className="iv-fit" /></div></A>
);
export const CoupleHero = ({ palette, children }: { palette: string; children?: React.ReactNode }) => (
  <div style={{ position: 'relative', height: '100%', aspectRatio: '300 / 460', margin: '0 auto' }}><Couple palette={palette} className="iv-fit" />{children}</div>
);

export function HaldiDecor() {
  return (
    <>
      <A style={{ inset: 0, background: 'radial-gradient(circle at 50% 45%, rgba(255,247,214,.9), transparent 60%)' }}><span /></A>
      <Halo color="var(--gold2)" kind="sunburst" op={0.4} />
      <A className="ev-top" style={{ left: '-4cqw', right: '-4cqw', top: 0, zIndex: 3 }}><div className="iv-sway"><MarigoldSwag className="iv-fit-w" /></div></A>
      <A className="ev-top" style={{ left: '-4cqw', right: '-4cqw', top: '5cqw', zIndex: 3, opacity: 0.85 }}><div className="iv-sway" style={{ animationDelay: '-2s' }}><MarigoldSwag className="iv-fit-w" style={{ transform: 'scaleX(-1)' }} /></div></A>
      <Petals count={14} seed={31} colors={['#F59A1E', '#FFD84F', '#E2552B', '#FFF2B8']} />
    </>
  );
}
export const HaldiHero = () => <CoupleHero palette="haldi"><div style={{ position: 'absolute', left: '-30%', right: '-30%', bottom: '-6%' }}><HaldiThali className="iv-fit-w" /></div></CoupleHero>;

export function MehendiDecor() {
  return (
    <>
      <A className="ev-henna" style={{ left: '6cqw', right: '6cqw', top: '22%', height: '88cqw', opacity: 0.55 }}><HennaMotif className="iv-fit" stroke="var(--leaf)" /></A>
      <A className="ev-top" style={{ left: '-6cqw', top: '-6cqw', width: '44cqw', height: '44cqw', zIndex: 3 }}><TC className="iv-fit" seed={51} /></A>
      <A className="ev-top" style={{ right: '-6cqw', top: '-6cqw', width: '44cqw', height: '44cqw', zIndex: 3 }}><TC className="iv-fit" seed={54} style={{ transform: 'scaleX(-1)' }} /></A>
    </>
  );
}
export const MehendiHero = () => <CoupleHero palette="mehendi" />;

export function SangeetDecor() {
  return (
    <>
      <PatternBg id="gmScaleW" opacity={0.6} />
      <A className="ev-top" style={{ left: '15cqw', top: '-40cqw', width: '70cqw', height: '70cqw', color: 'var(--gold1)', ['--paper' as string]: 'var(--feature)' } as React.CSSProperties}><div data-mandala="50" className="iv-fit"><LotusMandala className="iv-fit" speed={0.5} /></div></A>
      <Hangings set="four" />
      <A style={{ inset: 0, zIndex: 1 }}><GoldDust count={18} seed={33} /></A>
    </>
  );
}
export const SangeetHero = () => <CoupleHero palette="sangeet" />;

export function WeddingDecor() {
  return (
    <>
      <Halo color="var(--gold2)" kind="temple" op={0.35} />
      <SignatureArt opacity={0.55} style={{ zIndex: 1 }} />
      <Hangings set="four" />
      <A style={{ left: '43cqw', top: '4%', width: '14cqw', zIndex: 4 }}><GaneshaMark className="iv-fit-w" stroke="url(#ivGold)" /></A>
    </>
  );
}
export const WeddingHero = () => <CoupleHero palette="wedding" />;

export function ReceptionDecor() {
  return (
    <>
      <A className="ev-top" style={{ left: 0, top: '4%', bottom: '28%', width: '30cqw', zIndex: 3 }}><Drape className="iv-fit" /></A>
      <A className="ev-top" style={{ right: 0, top: '4%', bottom: '28%', width: '30cqw', zIndex: 3 }}><Drape className="iv-fit" style={{ transform: 'scaleX(-1)' }} /></A>
      <A className="ev-top" style={{ left: '-6cqw', right: '-6cqw', top: '-3cqw', zIndex: 4 }}><RoseArch className="iv-fit-w" seed={71} /></A>
      <Halo color="var(--gold2)" kind="medallion" op={0.4} />
    </>
  );
}
export const ReceptionHero = () => <CoupleHero palette="reception" />;

export function EngagementDecor() {
  return (
    <>
      <Halo color="var(--bloom)" kind="lotus" op={0.55} />
      <A className="ev-top" style={{ left: '-6cqw', top: '-6cqw', width: '40cqw', height: '40cqw', zIndex: 3 }}><TC className="iv-fit" seed={81} /></A>
      <A className="ev-top" style={{ right: '-6cqw', top: '-6cqw', width: '40cqw', height: '40cqw', zIndex: 3 }}><TC className="iv-fit" seed={84} style={{ transform: 'scaleX(-1)' }} /></A>
    </>
  );
}
export const EngagementHero = () => (
  <div style={{ position: 'relative', height: '100%', aspectRatio: '1', margin: '0 auto' }}>
    <FlowerWreath className="iv-fit" />
    <div style={{ position: 'absolute', left: '19%', right: '19%', bottom: 0, top: '4%' }}><Couple palette="engagement" className="iv-fit" /></div>
    <div style={{ position: 'absolute', right: '-6%', bottom: '2%', width: '24%' }}><ChampagneGlasses className="iv-fit-w" /></div>
  </div>
);

export function CustomDecor() {
  return (
    <>
      <Halo color="var(--gold2)" kind="paisley" op={0.45} />
      <Hangings set="four" />
    </>
  );
}
export const CustomHero = () => <CoupleHero palette="champagne" />;
