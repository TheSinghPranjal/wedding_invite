import { useRef } from 'react';
import weddingData from '../../../data/weddingData';
import { useStage } from '../hooks/useStage';
import { useCountdown } from '../hooks/useCountdown';
import { MandalaScrollController, ornaments, LotusMandala, GoldenMandala } from '../art/Mandala';
import { LanternRow, lanternSets } from '../art/Lantern';
import { GaneshaMark } from '../art/Ganesha';
import { CornerBouquet, FloralBank, RoseArch, BranchArch, FlowerWreath, FlowerString } from '../art/Flora';
import { PalaceArchFrame, Drape, StarRule, GoldFrame } from '../art/Venue';
import { Couple } from '../art/People';
import { GoldDust, Petals } from '../art/Particles';
import { getWeddingInstant, downloadIcs, formatLongDate } from '../lib/dates';
import { LinkButton, Reveal, RsvpForm } from '../ui/ui';
import { A, L } from './common';
import { PatternBg, CropMandala, SceneOrnaments } from './kit';
import { couple, parentsOf, timeOf, venueOf, weddingDate } from './data';

const champBg = 'radial-gradient(ellipse at 50% 20%, #FFFBF1, #FBF1DE 60%, #F5E6C8)';
const venueText = () => { const v = venueOf(); return v.name ? [v.name, v.addr].filter(Boolean).join(', ') : 'Venue to be announced'; };

/** Scene 08 — Save the Date: handwritten reveal, mandalas turning at different speeds in three corners. */
export function SceneSaveDate() {
  const root = useRef<HTMLElement>(null);
  const c = couple(), d = weddingDate();
  useStage(root, (tl) => {
    tl.fromTo('.sd-tl', { xPercent: -30, yPercent: -30, opacity: 0 }, { xPercent: 0, yPercent: 0, opacity: 1, duration: 0.3 }, 0)
      .fromTo('.sd-mid', { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3 }, 0.05)
      .fromTo('.sd-lan .gm-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.3, stagger: 0.08 }, 0.1)
      .fromTo('.sd-hand', { clipPath: 'inset(-40% 100% -40% -10%)' }, { clipPath: 'inset(-40% -10% -40% -10%)', duration: 0.24, stagger: 0.14, ease: 'power1.inOut' }, 0.18)
      .fromTo('.sd-l', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.4)
      .fromTo('.sd-bot', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3, stagger: 0.08 }, 0.4);
  }, { end: '+=150%' });
  return (
    <section id="gm-save-date" ref={root} className="gm-scene">
      <MandalaScrollController />
      <div className="gm-stage" style={{ background: champBg }}>
        <SceneOrnaments specs={ornaments('paisley', 'lotus', 0.4)} />
        <div className="gm-board gm-paper" style={{ background: '#FCF2E2', ['--paper' as string]: '#FCF2E2' }}>
          <PatternBg />
          <CropMandala className="sd-tl" w={78} style={{ left: '-34cqw', top: '-34cqw', zIndex: 3 }} deg={80} />
          <CropMandala className="sd-mid" w={34} style={{ left: '44cqw', top: '1cqw', zIndex: 3 }} deg={-90} speed={1} kind="medallion" />
          <A className="sd-lan" style={{ inset: 0, zIndex: 6 }}><LanternRow items={lanternSets.side} /></A>
          <CropMandala className="sd-bot" w={66} style={{ left: '4cqw', bottom: '-34cqw', zIndex: 3 }} deg={-50} speed={0.8} />
          <CropMandala className="sd-bot" w={92} style={{ right: '-40cqw', bottom: '-36cqw', zIndex: 3 }} deg={36} speed={0.4} />
          <div className="gm-text" style={{ top: '19%', color: '#B8892E', padding: '0 10cqw' }}>
            <p className="sd-hand gm-names" style={{ fontSize: '30cqw', lineHeight: 0.95 }}>Save</p>
            <p className="sd-hand gm-names" style={{ fontSize: '21cqw', lineHeight: 1 }}><span style={{ fontSize: '.5em' }}>the</span> Date</p>
            <p className="sd-l gm-bodoni" style={{ fontSize: '8.4cqw', marginTop: '7cqw', letterSpacing: '.03em', textTransform: 'uppercase' }}>{c.bride} &amp; {c.groom}</p>
            <StarRule className="sd-l" style={{ width: '48cqw', margin: '4cqw auto' }} />
            <p className="sd-l gm-bodoni" style={{ fontSize: '6cqw', letterSpacing: '.02em' }}>{d ? d.caps : 'Date to be announced'}</p>
            <p className="sd-l gm-bodoni" style={{ fontSize: '3.9cqw', marginTop: '2cqw', textTransform: 'uppercase', lineHeight: 1.4, padding: '0 6cqw' }}>{venueText()}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Scene 09 — traditional illustrated wedding: palace arch draws itself, pillars rise, flower strings drop, the couple steps in. */
export function SceneTraditional() {
  const root = useRef<HTMLElement>(null);
  const c = couple(), d = weddingDate(), bp = parentsOf('bride');
  useStage(root, (tl) => {
    tl.fromTo('.t-arch .gm-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.3 }, 0)
      .fromTo('.t-arch', { opacity: 0.2 }, { opacity: 1, duration: 0.2 }, 0)
      .fromTo('.t-arch .gm-pillar', { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3 }, 0.08)
      .fromTo('.t-string', { yPercent: -100 }, { yPercent: 0, duration: 0.3, stagger: 0.05, ease: 'power2.out' }, 0.18)
      .fromTo('.t-gan .gm-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.25 }, 0.2)
      .fromTo('.t-l', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.3)
      .fromTo('.t-name', { clipPath: 'inset(-40% 100% -40% -10%)' }, { clipPath: 'inset(-40% -10% -40% -10%)', duration: 0.18, stagger: 0.1 }, 0.36)
      .fromTo('.t-couple', { y: '20cqw', opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.48)
      .fromTo('.t-bank', { scaleY: 0.3, opacity: 0, transformOrigin: '50% 100%' }, { scaleY: 1, opacity: 1, duration: 0.3 }, 0.55);
  }, { end: '+=160%' });
  const maroon = '#790B32';
  return (
    <section id="gm-traditional" ref={root} className="gm-scene">
      <div className="gm-stage" style={{ background: 'radial-gradient(ellipse at 50% 30%, #FFF9EF, #F6E2D6)' }}>
        <SceneOrnaments specs={ornaments('temple', 'medallion', 0.4)} color="#D9A08F" />
        <div className="gm-board gm-paper" style={{ background: '#FFFBF0' }}>
          <A className="t-arch" style={{ inset: 0, zIndex: 2 }}><PalaceArchFrame className="gm-fit" /></A>
          {[15, 85].map((x, i) => <A key={i} className="t-string" style={{ left: `${x - 2.2}cqw`, top: '14%', width: '4.4cqw', zIndex: 3 }}><div className="gm-sway" style={{ transformOrigin: '50% 0' }}><FlowerString className="gm-fit-w" style={{ height: `${i ? 58 : 66}cqw`, width: '4.4cqw' }} /></div></A>)}
          <A className="t-gan" style={{ left: '42cqw', top: '6%', width: '16cqw', zIndex: 4 }}><GaneshaMark className="gm-fit-w" stroke={maroon} /></A>
          <div className="gm-text" style={{ top: '17%', color: maroon, padding: '0 22cqw', display: 'grid', gap: '1.2cqw', justifyItems: 'center' }}>
            {bp && <p className="t-l gm-serif" style={{ fontSize: '3.9cqw' }}>{bp}</p>}
            <p className="t-l gm-ital" style={{ fontSize: '3.8cqw', fontWeight: 500, lineHeight: 1.3 }}>{bp ? 'cordially invite you to the wedding of their daughter' : 'Together with their families, cordially invite you to the wedding of'}</p>
            <p className="t-name gm-names" style={{ fontSize: '11cqw', marginTop: '1cqw' }}>{c.brideFull}</p>
            <p className="t-l gm-names" style={{ fontSize: '8cqw', lineHeight: 0.8 }}>&amp;</p>
            <p className="t-name gm-names" style={{ fontSize: '11cqw' }}>{c.groomFull}</p>
            <p className="t-l gm-serif" style={{ fontSize: '4.6cqw', fontWeight: 600, marginTop: '1cqw' }}>{d ? `${d.weekdayCap} ${Number(d.day)} ${d.month.charAt(0)}${d.month.slice(1).toLowerCase()} ${d.year}` : 'Date to be announced'}</p>
            <p className="t-l gm-serif" style={{ fontSize: '3.7cqw' }}>{venueText()}</p>
          </div>
          <L d={0.4} z={5}><A className="t-bank" style={{ left: '-4cqw', right: '-4cqw', bottom: '-1cqw' }}><FloralBank className="gm-fit-w" seed={23} /></A></L>
          <A className="t-couple" style={{ left: '50%', bottom: '1cqw', width: '64cqw', marginLeft: '-32cqw', zIndex: 6 }}><Couple className="gm-fit-w" palette="wedding" /></A>
        </div>
      </div>
    </section>
  );
}

/** Scene 10 — floral draped welcome: drapes part, the rose arch grows, the wreath forms around the couple on a warm floor. */
export function SceneWelcome() {
  const root = useRef<HTMLElement>(null);
  const c = couple(), d = weddingDate(), t = timeOf();
  useStage(root, (tl) => {
    tl.fromTo('.w-drape-l', { x: '26cqw' }, { x: 0, duration: 0.35, ease: 'power2.inOut' }, 0)
      .fromTo('.w-drape-r', { x: '-26cqw' }, { x: 0, duration: 0.35, ease: 'power2.inOut' }, 0)
      .fromTo('.w-arch', { clipPath: 'circle(0% at 50% 100%)' }, { clipPath: 'circle(120% at 50% 100%)', duration: 0.35 }, 0.1)
      .fromTo('.w-l', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.3)
      .fromTo('.w-wreath', { scale: 0.2, opacity: 0, rotation: -60 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.3 }, 0.48)
      .fromTo('.w-med', { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 0.85, duration: 0.3, stagger: 0.05 }, 0.45)
      .fromTo('.w-couple', { y: '10cqw', opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.6);
  }, { end: '+=160%' });
  const maroon = '#6E1430';
  return (
    <section id="gm-welcome" ref={root} className="gm-scene">
      <div className="gm-stage" style={{ background: 'radial-gradient(ellipse at 50% 30%, #FFF6DA, #F2DDB2)' }}>
        <SceneOrnaments specs={ornaments('medallion', 'lotus', 0.38)} />
        <div className="gm-board gm-paper" style={{ background: 'linear-gradient(180deg,#FDF4D8,#FBEFCF 70%)', ['--paper' as string]: '#FBEFCF' }}>
          <A style={{ left: '-14cqw', top: '-10cqw', width: '50cqw', height: '50cqw', color: '#EED9A6', opacity: 0.6 }}><GoldenMandala kind="sunburst" speed={0.3} className="gm-fit" /></A>
          <A style={{ right: '-14cqw', top: '-10cqw', width: '50cqw', height: '50cqw', color: '#EED9A6', opacity: 0.6 }}><GoldenMandala kind="sunburst" speed={0.3} className="gm-fit" /></A>
          <A style={{ left: 0, right: 0, bottom: 0, height: '24%', background: 'linear-gradient(180deg,#E9C9A2,#D9B086)', zIndex: 1 }}><div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(255,255,255,.35),transparent 40%)' }} /></A>
          <A className="w-drape-l" style={{ left: 0, top: '5%', bottom: '8%', width: '34cqw', zIndex: 3 }}><Drape className="gm-fit" /></A>
          <A className="w-drape-r" style={{ right: 0, top: '5%', bottom: '8%', width: '34cqw', zIndex: 3 }}><Drape className="gm-fit" style={{ transform: 'scaleX(-1)' }} /></A>
          <A className="w-arch" style={{ left: '-6cqw', right: '-6cqw', top: '-2cqw', zIndex: 4 }}><RoseArch className="gm-fit-w" /></A>
          <A style={{ left: '-4cqw', top: '24%', width: '24cqw', height: '60%', zIndex: 4 }}><svg viewBox="0 0 60 300" className="gm-fit" preserveAspectRatio="none"><path d="M10 0C30 60 0 120 20 200" stroke="#7E9A62" strokeWidth="2" fill="none" /></svg></A>
          <div className="gm-text" style={{ top: '25%', color: maroon, padding: '0 22cqw', display: 'grid', gap: '1.6cqw', justifyItems: 'center' }}>
            <p className="w-l gm-brush" style={{ fontSize: '13cqw' }}>Welcome!</p>
            <p className="w-l gm-serif" style={{ fontSize: '4.6cqw', lineHeight: 1.2 }}>We invite you to<br />the wedding of</p>
            <p className="w-l gm-bodoni" style={{ fontSize: '6.6cqw', fontWeight: 500, marginTop: '1cqw' }}>{c.bride} &amp; {c.groom}</p>
            <div className="w-l" style={{ display: 'grid', gridTemplateColumns: '1fr 1px 1fr', gap: '2.6cqw', marginTop: '1.6cqw', alignItems: 'start' }}>
              <div><p className="gm-serif" style={{ fontSize: '4cqw', color: '#3A2418' }}>Date &amp; Time</p><p className="gm-bodoni" style={{ fontSize: '3.6cqw', fontWeight: 500, lineHeight: 1.3 }}>{d ? `${Number(d.day)} ${d.month.charAt(0)}${d.month.slice(1).toLowerCase()} ${d.year}` : 'To be announced'}{t ? <><br />at {t}</> : null}</p></div>
              <span style={{ background: maroon, alignSelf: 'stretch' }} />
              <div><p className="gm-serif" style={{ fontSize: '4cqw', color: '#3A2418' }}>Venue</p><p className="gm-bodoni" style={{ fontSize: '3.6cqw', fontWeight: 500, lineHeight: 1.3 }}>{venueText()}</p></div>
            </div>
          </div>
          <A className="w-med" style={{ left: '24cqw', bottom: '30%', width: '26cqw', height: '26cqw', color: '#E3CF9E', zIndex: 2 }}><LotusMandala className="gm-fit" speed={0.5} /></A>
          <A className="w-med" style={{ right: '24cqw', bottom: '30%', width: '26cqw', height: '26cqw', color: '#E3CF9E', zIndex: 2 }}><LotusMandala className="gm-fit" speed={0.5} /></A>
          <A className="w-wreath" style={{ left: '27cqw', bottom: '13%', width: '46cqw', height: '46cqw', zIndex: 4 }}><FlowerWreath className="gm-fit" /></A>
          <A className="w-couple" style={{ left: '50%', bottom: '5%', width: '42cqw', marginLeft: '-21cqw', zIndex: 5 }}><Couple className="gm-fit-w" palette="welcome" /></A>
        </div>
      </div>
    </section>
  );
}

/** Scene 11 — final ivory invitation: lamps descend, Ganesha draws in gold, branch arch grows, couple in champagne, glow on the names. */
export function SceneFinalInvite() {
  const root = useRef<HTMLElement>(null);
  const c = couple(), d = weddingDate(), t = timeOf();
  useStage(root, (tl) => {
    tl.fromTo('.fi-lan .gm-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.3, stagger: 0.04 }, 0)
      .fromTo('.fi-bg', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0)
      .fromTo('.fi-gan .gm-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.25 }, 0.08)
      .fromTo('.fi-l', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.18)
      .fromTo('.fi-names', { opacity: 0, letterSpacing: '.2em' }, { opacity: 1, letterSpacing: '0em', duration: 0.2 }, 0.26)
      .fromTo('.fi-arch', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.3 }, 0.4)
      .fromTo('.fi-side', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.3 }, 0.42)
      .fromTo('.fi-couple', { opacity: 0, y: '8cqw' }, { opacity: 1, y: 0, duration: 0.3 }, 0.55)
      .fromTo('.fi-glow', { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.7);
  }, { end: '+=160%' });
  const ink = '#4A3A14';
  return (
    <section id="gm-final-invite" ref={root} className="gm-scene">
      <div className="gm-stage" style={{ background: 'radial-gradient(ellipse at 50% 30%, #FFFFFF, #ECE8DE)' }}>
        <SceneOrnaments specs={ornaments('lotus', 'paisley', 0.36)} />
        <div className="gm-board gm-paper" style={{ background: '#F7F6F1' }}>
          <div className="fi-bg gm-fill"><PatternBg id="gmSwirl" /></div>
          <GoldDust count={14} seed={83} />
          <A className="fi-lan" style={{ inset: 0, zIndex: 6 }}><LanternRow items={lanternSets.pendants} /></A>
          <A className="fi-gan" style={{ left: '43cqw', top: '5%', width: '14cqw', zIndex: 4 }}><GaneshaMark className="gm-fit-w" /></A>
          <div className="gm-text" style={{ top: '13%', color: ink, padding: '0 16cqw', display: 'grid', gap: '1.4cqw', justifyItems: 'center' }}>
            <p className="fi-l gm-ital" style={{ fontSize: '4.3cqw', lineHeight: 1.3 }}>We warmly invite you to join in the celebration of their love and togetherness</p>
            <p className="fi-names gm-display" style={{ fontSize: '9.4cqw', textTransform: 'none', letterSpacing: 0, marginTop: '1cqw', position: 'relative' }}>
              <span className="fi-glow" aria-hidden="true" style={{ position: 'absolute', inset: '-20% -10%', background: 'radial-gradient(ellipse, rgba(255,214,120,.55), transparent 65%)', zIndex: -1 }} />
              {c.bride} &amp; {c.groom}
            </p>
            <p className="fi-l gm-serif" style={{ fontSize: '5cqw', fontWeight: 600 }}>{d ? `${t ? `${t}, ` : ''}${Number(d.day)} ${d.month.charAt(0)}${d.month.slice(1).toLowerCase()} ${d.year}` : 'Date to be announced'}</p>
            <p className="fi-l gm-ital" style={{ fontSize: '6cqw' }}>at</p>
            <p className="fi-l gm-ital" style={{ fontSize: '4cqw', lineHeight: 1.3 }}>{venueText()}</p>
          </div>
          <A className="fi-side" style={{ left: '-10cqw', bottom: '-4cqw', width: '40cqw', height: '40cqw', zIndex: 3 }}><CornerBouquet className="gm-fit" seed={30} plumes={false} style={{ transform: 'scaleY(-1)' }} /></A>
          <A className="fi-side" style={{ right: '-10cqw', bottom: '-4cqw', width: '40cqw', height: '40cqw', zIndex: 3 }}><CornerBouquet className="gm-fit" seed={33} plumes={false} style={{ transform: 'scale(-1,-1)' }} /></A>
          <A className="fi-arch" style={{ left: '6cqw', right: '6cqw', bottom: 0, zIndex: 4 }}><BranchArch className="gm-fit-w" /></A>
          <A className="fi-couple" style={{ left: '50%', bottom: 0, width: '50cqw', marginLeft: '-25cqw', zIndex: 5 }}><Couple className="gm-fit-w" palette="champagne" /></A>
        </div>
      </div>
    </section>
  );
}

/** Countdown — ivory card around a slowly turning lotus mandala. Counts to the configured ceremony time (else midnight IST). */
export function SceneCountdown() {
  const root = useRef<HTMLElement>(null);
  const cd = useCountdown(getWeddingInstant());
  const c = couple(), d = weddingDate();
  useStage(root, (tl) => {
    tl.fromTo('.k-ring', { scale: 0.6, opacity: 0, rotation: -40 }, { scale: 1, opacity: 0.16, rotation: 40, duration: 1 }, 0)
      .fromTo('.k-in', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.16, stagger: 0.07 }, 0.1);
  }, { end: '+=120%' });
  const cells: [string, number][] = [['Days', cd.days], ['Hours', cd.hours], ['Minutes', cd.minutes], ['Seconds', cd.seconds]];
  return (
    <section id="gm-countdown" ref={root} className="gm-scene">
      <div className="gm-stage" style={{ background: champBg }}>
        <SceneOrnaments specs={ornaments('sunburst', 'lotus', 0.4)} />
        <div className="gm-board gm-paper" style={{ background: '#FCF3E3', ['--paper' as string]: '#FCF3E3' }}>
          <PatternBg opacity={0.7} />
          <A className="k-ring" style={{ left: '50%', top: '50%', width: '130cqw', height: '130cqw', marginLeft: '-65cqw', marginTop: '-65cqw', color: '#C6A052' }}><LotusMandala className="gm-fit" speed={0.3} /></A>
          <A style={{ inset: 0, zIndex: 5 }}><GoldFrame inset={4} /></A>
          <div className="gm-text" style={{ top: '30%', color: '#8A6A2A', display: 'grid', gap: '2.4cqw', justifyItems: 'center' }}>
            <p className="k-in gm-display" style={{ fontSize: '3.4cqw', letterSpacing: '.28em' }}>The auspicious day approaches</p>
            <p className="k-in gm-names" style={{ fontSize: '16cqw', color: '#A97C2E' }}>{c.bride} &amp; {c.groom}</p>
            <p className="k-in gm-bodoni" style={{ fontSize: '4.2cqw', letterSpacing: '.2em' }}>{d ? d.caps : ''}</p>
            <div className="k-in" role="timer" aria-label="Time remaining until the wedding" style={{ display: 'flex', gap: '2.4cqw', marginTop: '3cqw' }}>
              {cells.map(([label, v]) => (
                <div key={label} style={{ width: '18cqw', padding: '2.6cqw 0', background: 'rgba(255,253,247,.9)', border: '1px solid rgba(198,160,82,.7)', outline: '1px solid rgba(198,160,82,.3)', outlineOffset: -4, borderRadius: '9cqw 9cqw 2cqw 2cqw' }}>
                  <div className="gm-bodoni" style={{ fontSize: '8.4cqw', fontVariantNumeric: 'tabular-nums', color: '#B2862F' }}>{String(v).padStart(2, '0')}</div>
                  <div className="gm-sans" style={{ fontSize: '2.2cqw', letterSpacing: '.14em', textTransform: 'uppercase' }}>{label}</div>
                </div>
              ))}
            </div>
            {cd.isComplete && <p className="k-in gm-display" style={{ fontSize: '3.2cqw' }}>The celebrations have begun</p>}
            <p className="k-in gm-ital" style={{ maxWidth: '70cqw', fontSize: '4cqw', fontWeight: 500 }}>{weddingData.countdownNote}</p>
            <div className="k-in" style={{ display: 'flex', gap: '2cqw', flexWrap: 'wrap', justifyContent: 'center', marginTop: '1cqw' }}>
              <LinkButton onClick={downloadIcs}>Add to calendar</LinkButton>
              <LinkButton href={venueOf().maps} disabledLabel="Directions soon">Directions</LinkButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** RSVP — natural-flow closing section (form fields need room on phones), framed by florals and lanterns. */
export function SceneRsvp() {
  const { events, rsvp, contact, venue } = weddingData;
  const c = couple(), d = weddingDate();
  const wa = contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}` : '';
  return (
    <section id="gm-rsvp" className="gm-scene gm-paper" style={{ background: 'linear-gradient(180deg,#FFFDF7,#FAF6EB 50%,#F3E4C4)', padding: 'clamp(3.5rem,9svh,6rem) 1rem 6rem' }}>
      <SceneOrnaments specs={ornaments('lotus', 'medallion', 0.35)} />
      <SceneOrnaments specs={ornaments('lotus', 'medallion', 0.35)} inBoard />
      <Petals count={8} seed={95} colors={['#F0D5D5', '#FFFFFF', '#F3E4C4']} />
      <div style={{ position: 'relative', zIndex: 5, width: 'min(94vw,520px)', margin: '0 auto', padding: 'clamp(2.6rem,9vw,3.4rem) clamp(1.4rem,6vw,2.6rem)', background: 'rgba(255,253,247,.94)', border: '1px solid rgba(198,160,82,.7)', outline: '1px solid rgba(198,160,82,.3)', outlineOffset: -8, textAlign: 'center', display: 'grid', gap: '.9rem', justifyItems: 'center', color: '#6E5220' }}>
        <Reveal><GaneshaMark style={{ width: 64, margin: '0 auto' }} /></Reveal>
        <Reveal><p className="gm-names gm-foil" style={{ fontSize: 'clamp(3rem,13vw,4.6rem)' }}>{c.bride} &amp; {c.groom}</p></Reveal>
        <Reveal delay={0.1}><p className="gm-bodoni" style={{ fontSize: '.95rem', letterSpacing: '.22em' }}>{d ? d.caps : ''}</p></Reveal>
        <StarRule style={{ width: 'min(70%,16rem)' }} />
        <Reveal delay={0.15}><p className="gm-ital" style={{ fontSize: '1.2rem', fontWeight: 500, maxWidth: '24em' }}>The honour of your presence is requested. Kindly let us know if you can join the celebrations.</p></Reveal>
        {events.length > 0 && (
          <ul style={{ listStyle: 'none', padding: 0, margin: '.2rem 0 0', display: 'grid', gap: '.35rem', fontSize: '.95rem' }}>
            {events.map((e) => <li key={e.id} className="gm-sans"><b style={{ color: '#B2862F', letterSpacing: '.14em', textTransform: 'uppercase', fontSize: '.72rem', fontWeight: 500 }}>{e.title ?? e.name}</b> · {e.date ? formatLongDate(e.date) : 'Date to be announced'}</li>)}
          </ul>
        )}
        <StarRule style={{ width: 'min(70%,16rem)' }} />
        <Reveal><h3 className="gm-names" style={{ fontSize: '2.8rem', color: '#B2862F' }}>Kindly RSVP</h3></Reveal>
        <div style={{ width: '100%' }}><RsvpForm /></div>
        {rsvp.deadline && <p style={{ fontSize: '.95rem', opacity: 0.8 }}>Kindly reply by {rsvp.deadline}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.7rem', justifyContent: 'center', marginTop: '.4rem' }}><LinkButton onClick={downloadIcs}>Add to Calendar</LinkButton><LinkButton href={venue.mapsUrl} disabledLabel="Directions soon">Venue Directions</LinkButton></div>
        <div className="gm-sans" style={{ display: 'grid', gap: '.3rem', fontSize: '.92rem', marginTop: '.4rem' }}>
          {contact.phone && <p><a className="gm-link" href={`tel:${contact.phone}`}>{contact.phone}</a></p>}
          {contact.email && <p><a className="gm-link" href={`mailto:${contact.email}`}>{contact.email}</a></p>}
          {wa && <p><a className="gm-link" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp us</a></p>}
        </div>
      </div>
    </section>
  );
}
