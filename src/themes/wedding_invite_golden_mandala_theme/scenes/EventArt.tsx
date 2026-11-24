import { LotusMandala, GoldenMandala } from '../art/Mandala';
import { LanternRow, lanternSets } from '../art/Lantern';
import { GaneshaMark } from '../art/Ganesha';
import { CornerBouquet, MarigoldSwag, HennaMotif, RoseArch, FlowerWreath, FlowerString, FloralBank } from '../art/Flora';
import { PalaceArchFrame, Drape, HaldiThali, ChampagneGlasses } from '../art/Venue';
import { Couple } from '../art/People';
import { Petals, GoldDust } from '../art/Particles';
import { A } from './common';
import { PatternBg } from './kit';

/* Each event has a full-card Decor layer and a Hero drawn inside the scene's hero box (between title and details). */

const Halo = ({ color, kind = 'lotus' as const, op = 0.5 }: { color: string; kind?: 'lotus' | 'sunburst' | 'medallion' | 'paisley' | 'temple'; op?: number }) => (
  <A className="ev-halo" style={{ left: '8cqw', right: '8cqw', top: '22%', height: '84cqw', color, opacity: op }}><div data-mandala="70" className="gm-fit"><GoldenMandala kind={kind} speed={0.5} className="gm-fit" /></div></A>
);
export const CoupleHero = ({ palette, children }: { palette: string; children?: React.ReactNode }) => (
  <div style={{ position: 'relative', height: '100%', aspectRatio: '300 / 460', margin: '0 auto' }}><Couple palette={palette} className="gm-fit" />{children}</div>
);

export function HaldiDecor() {
  return (
    <>
      <A style={{ inset: 0, background: 'radial-gradient(circle at 50% 45%, rgba(255,247,214,.9), transparent 60%)' }}><span /></A>
      <Halo color="#E3A21E" kind="sunburst" op={0.45} />
      <A className="ev-top" style={{ left: '-4cqw', right: '-4cqw', top: 0, zIndex: 3 }}><div className="gm-sway"><MarigoldSwag className="gm-fit-w" /></div></A>
      <A className="ev-top" style={{ left: '-4cqw', right: '-4cqw', top: '5cqw', zIndex: 3, opacity: 0.85 }}><div className="gm-sway" style={{ animationDelay: '-2s' }}><MarigoldSwag className="gm-fit-w" style={{ transform: 'scaleX(-1)' }} /></div></A>
      <Petals count={14} seed={31} colors={['#F59A1E', '#FFD84F', '#E2552B', '#FFF2B8']} />
    </>
  );
}
export const HaldiHero = () => <CoupleHero palette="haldi"><div style={{ position: 'absolute', left: '-30%', right: '-30%', bottom: '-6%' }}><HaldiThali className="gm-fit-w" /></div></CoupleHero>;

export function MehendiDecor() {
  return (
    <>
      <A className="ev-henna" style={{ left: '6cqw', right: '6cqw', top: '22%', height: '88cqw', opacity: 0.55 }}><HennaMotif className="gm-fit" stroke="#8C9876" /></A>
      <A className="ev-top" style={{ left: '-6cqw', top: '-6cqw', width: '44cqw', height: '44cqw', zIndex: 3 }}><CornerBouquet className="gm-fit" seed={51} plumes={false} /></A>
      <A className="ev-top" style={{ right: '-6cqw', top: '-6cqw', width: '44cqw', height: '44cqw', zIndex: 3 }}><CornerBouquet className="gm-fit" seed={54} plumes={false} style={{ transform: 'scaleX(-1)' }} /></A>
    </>
  );
}
export const MehendiHero = () => <CoupleHero palette="mehendi" />;

export function SangeetDecor() {
  return (
    <>
      <PatternBg id="gmScaleW" opacity={0.6} />
      <A className="ev-top" style={{ left: '15cqw', top: '-40cqw', width: '70cqw', height: '70cqw', color: '#D3A64C', ['--paper' as string]: '#790B32' } as React.CSSProperties}><div data-mandala="50" className="gm-fit"><LotusMandala className="gm-fit" speed={0.5} /></div></A>
      <A style={{ inset: 0, zIndex: 6 }}><LanternRow items={lanternSets.four} /></A>
      <A style={{ inset: 0, zIndex: 1 }}><GoldDust count={18} seed={33} /></A>
    </>
  );
}
export const SangeetHero = () => <CoupleHero palette="sangeet" />;

export function WeddingDecor() {
  return (
    <>
      <A className="ev-top" style={{ inset: 0, opacity: 0.9 }}><PalaceArchFrame className="gm-fit" /></A>
      {[16, 84].map((x) => <A key={x} className="ev-top" style={{ left: `${x - 2.2}cqw`, top: '13%', width: '4.4cqw', zIndex: 3 }}><div className="gm-sway"><FlowerString className="gm-fit-w" style={{ height: '60cqw', width: '4.4cqw' }} /></div></A>)}
      <A style={{ left: '43cqw', top: '5%', width: '14cqw', zIndex: 4 }}><GaneshaMark className="gm-fit-w" stroke="#790B32" /></A>
      <A style={{ left: '-4cqw', right: '-4cqw', bottom: '30%', zIndex: 2, opacity: 0.9 }}><FloralBank className="gm-fit-w" seed={61} /></A>
    </>
  );
}
export const WeddingHero = () => <CoupleHero palette="wedding" />;

export function ReceptionDecor() {
  return (
    <>
      <A className="ev-top" style={{ left: 0, top: '4%', bottom: '28%', width: '30cqw', zIndex: 3 }}><Drape className="gm-fit" /></A>
      <A className="ev-top" style={{ right: 0, top: '4%', bottom: '28%', width: '30cqw', zIndex: 3 }}><Drape className="gm-fit" style={{ transform: 'scaleX(-1)' }} /></A>
      <A className="ev-top" style={{ left: '-6cqw', right: '-6cqw', top: '-3cqw', zIndex: 4 }}><RoseArch className="gm-fit-w" seed={71} /></A>
      <Halo color="#E3CF9E" kind="medallion" op={0.6} />
    </>
  );
}
export const ReceptionHero = () => <CoupleHero palette="reception" />;

export function EngagementDecor() {
  return (
    <>
      <Halo color="#E6C3C3" kind="lotus" op={0.45} />
      <A className="ev-top" style={{ left: '-6cqw', top: '-6cqw', width: '40cqw', height: '40cqw', zIndex: 3 }}><CornerBouquet className="gm-fit" seed={81} /></A>
      <A className="ev-top" style={{ right: '-6cqw', top: '-6cqw', width: '40cqw', height: '40cqw', zIndex: 3 }}><CornerBouquet className="gm-fit" seed={84} style={{ transform: 'scaleX(-1)' }} /></A>
    </>
  );
}
export const EngagementHero = () => (
  <div style={{ position: 'relative', height: '100%', aspectRatio: '1', margin: '0 auto' }}>
    <FlowerWreath className="gm-fit" />
    <div style={{ position: 'absolute', left: '19%', right: '19%', bottom: 0, top: '4%' }}><Couple palette="engagement" className="gm-fit" /></div>
    <div style={{ position: 'absolute', right: '-6%', bottom: '2%', width: '24%' }}><ChampagneGlasses className="gm-fit-w" /></div>
  </div>
);

export function CustomDecor() {
  return (
    <>
      <Halo color="#D7B46A" kind="paisley" op={0.5} />
      <A style={{ inset: 0, zIndex: 6 }}><LanternRow items={lanternSets.four} /></A>
    </>
  );
}
export const CustomHero = () => <CoupleHero palette="champagne" />;
