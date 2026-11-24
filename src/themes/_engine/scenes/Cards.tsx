import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import weddingData from '../../../data/weddingData';
import { gsap } from '../lib/gsap';
import { useStage } from '../hooks/useStage';
import { MandalaScrollController } from '../art/Mandala';
import { GaneshaMark, Om } from '../art/Ganesha';
import { FoilBotanical, FloralBank, PinkFringe } from '../art/Flora';
import { ScallopPanel, StarRule } from '../art/Venue';
import { GoldDust } from '../art/Particles';
import { A } from './common';
import { CropMandala } from './kit';
import { couple, parentsOf, timeOf, venueOf, weddingDate, eventDateShort, eventPlace } from './data';
import { useSpec, Ornaments, BoardOrnaments, Pattern, Frame, Corners, Hangings, SignatureArt, Emblem, DateBlock, isSky } from './parts';

const venueText = () => { const v = venueOf(); return v.name ? [v.name, v.addr].filter(Boolean).join(', ') : 'Venue to be announced'; };
const longDate = () => { const d = weddingDate(); return d ? `${d.weekdayCap}, ${Number(d.day)} ${d.month.charAt(0)}${d.month.slice(1).toLowerCase()} ${d.year}` : 'Date to be announced'; };
/** Scroll an over-long list upward inside its window at the end of the pin (never shrinks the type). */
const overflowY = (win: string) => (_i: number, el: HTMLElement) => { const box = el.closest(win) as HTMLElement | null; return box ? -Math.max(0, el.scrollHeight - box.clientHeight) : 0; };
const clipIn = { clipPath: 'inset(-40% 100% -40% -10%)' }, clipOut = { clipPath: 'inset(-40% -10% -40% -10%)' };

/** HERO — timed opening after "Open invitation": frame draws, corners bloom, hangings descend, emblem draws, names settle. */
export function SceneHero({ opened }: { opened: boolean }) {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  const c = couple(), d = weddingDate();
  const sky = isSky(s.signature);
  useGSAP(() => {
    if (!opened) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power2.out' } })
        .fromTo('.h-paper', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0)
        .fromTo('.h-frame .iv-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 2, ease: 'power1.inOut' }, 0.2)
        .fromTo('.h-corner', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 1.8, stagger: 0.15 }, 0.5)
        .fromTo('.h-sig', { opacity: 0, y: sky ? -30 : 30 }, { opacity: 1, y: 0, duration: 1.8 }, 0.8)
        .fromTo('.h-hang .iv-lan', { yPercent: -110 }, { yPercent: 0, duration: 2.2, ease: 'power3.out', stagger: 0.25 }, 1)
        .fromTo('.h-emblem .iv-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 2.6, stagger: 0.03, ease: 'power1.inOut' }, 1.4)
        .fromTo('.h-emblem', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 1.6 }, 1.4)
        .fromTo('.h-line', { opacity: 0, y: 16, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.3, stagger: 0.25 }, 2.8);
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [opened] });
  useStage(root, (tl) => { tl.to('.h-emblem-s', { scale: 1.06, duration: 1 }, 0).to('.h-text-s', { y: '-3cqw', duration: 1 }, 0); }, { end: '+=110%', lead: 0 });
  return (
    <section id="iv-hero" ref={root} className={`iv-scene${opened ? '' : ' is-pre'}`}>
      <div className="iv-stage">
        <Ornaments />
        <div className="iv-board iv-paper">
          <A className="h-paper g-anim" style={{ inset: 0 }}><div className="iv-wash" style={{ opacity: 0.7 }} /><Pattern opacity={0.7} /></A>
          <BoardOrnaments />
          <GoldDust count={20} seed={61} />
          {s.signature !== 'drapes' && <SignatureArt className="h-sig g-anim" opacity={0.85} />}
          {s.corner === 'whiteFloral' && <A className="h-corner g-anim" style={{ left: '18cqw', right: '18cqw', top: '3cqw', height: '22cqw', zIndex: 3 }}><PinkFringe className="iv-fit" style={{ transform: 'scaleY(-1)' }} /></A>}
          <Corners className="h-corner g-anim" top={62} bottom={sky ? 52 : 40} />
          <Hangings set="pair" className="h-hang" />
          <Frame className="h-frame" />
          <div className="iv-text" style={{ top: '13%', zIndex: 5, padding: '0 14cqw' }}>
            <div className="h-emblem g-anim"><div className="h-emblem-s"><Emblem size={s.emblem === 'ganesha' ? 54 : 46} /></div></div>
            <div className="h-text-s" style={{ marginTop: '4cqw' }}>
              <p className="h-line g-anim iv-hi" lang="sa" style={{ fontSize: '4.4cqw', color: 'var(--gold2)' }}>{weddingData.blessings.line1}</p>
              <p className="h-line g-anim iv-display" style={{ fontSize: '3.4cqw', letterSpacing: '.3em', marginTop: '3cqw', color: 'var(--ink)' }}>{s.copy?.heroLine ?? 'Together with their families'}</p>
              <h1 className="h-line g-anim iv-names" style={{ fontSize: '13cqw', marginTop: '1.5cqw' }}>{c.bride} &amp; {c.groom}</h1>
              {d && <p className="h-line g-anim iv-display" style={{ fontSize: '3.4cqw', letterSpacing: '.3em', color: 'var(--gold2)', marginTop: '1.5cqw' }}>{d.caps}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** FUNCTIONS — ivory centre between feature-colour panels engraved with gold botanicals. Rows from weddingData.events. */
export function SceneFunctions() {
  const root = useRef<HTMLElement>(null);
  const events = weddingData.events;
  useStage(root, (tl) => {
    tl.fromTo('.f-l', { xPercent: -100 }, { xPercent: 0, duration: 0.3, ease: 'power2.out' }, 0)
      .fromTo('.f-r', { xPercent: 100 }, { xPercent: 0, duration: 0.3, ease: 'power2.out' }, 0)
      .fromTo('.f-l .iv-draw, .f-r .iv-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.5 }, 0.12)
      .fromTo('.f-head > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.14, stagger: 0.06 }, 0.2)
      .fromTo('.f-row', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.07 }, 0.34)
      .to('.f-list', { y: overflowY('.f-win'), duration: 0.2 }, 0.8);
  }, { end: `+=${150 + Math.max(0, events.length - 5) * 20}%` });
  return (
    <section id="iv-functions" ref={root} className="iv-scene">
      <div className="iv-stage">
        <Ornaments alt />
        <div className="iv-board iv-paper">
          <Pattern opacity={0.5} />
          <A className="f-l" style={{ left: 0, top: '-3%', bottom: '-3%', width: '16cqw', zIndex: 2 }}><FoilBotanical className="iv-fit" seed={5} /></A>
          <A className="f-r" style={{ right: 0, top: '-3%', bottom: '-3%', width: '16cqw', zIndex: 2 }}><FoilBotanical className="iv-fit" seed={9} style={{ transform: 'scaleX(-1)' }} /></A>
          {[16, 82.8].map((x) => <A key={x} style={{ left: `${x}cqw`, top: 0, bottom: 0, width: '1.2cqw', background: 'linear-gradient(180deg,var(--gold2),var(--gold1),var(--gold3),var(--gold1))', zIndex: 3 }}><span /></A>)}
          <div className="iv-text" style={{ top: '9%', bottom: '5%', padding: '0 21cqw', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="f-head">
              <h2 className="iv-display iv-foil" style={{ fontSize: '9cqw', letterSpacing: '.02em' }}>Functions</h2>
              <p className="iv-display" style={{ fontSize: '4.6cqw', color: 'var(--gold2)' }}>&amp;</p>
              <h2 className="iv-display iv-foil" style={{ fontSize: '9cqw', letterSpacing: '.02em' }}>Ceremonies</h2>
              <StarRule style={{ width: '40cqw', margin: '3cqw auto 0' }} />
            </div>
            <div className="f-win" style={{ flex: 1, overflow: 'hidden', width: '100%', marginTop: '4cqw' }}>
              <div className="f-list" style={{ display: 'grid', gap: '5cqw' }}>
                {events.map((ev) => (
                  <div key={ev.id} className="f-row iv-fn">
                    <p className="iv-display" style={{ fontSize: '6.6cqw', color: 'var(--accent)' }}>{ev.title ?? ev.name}</p>
                    <p className="iv-serif" style={{ fontSize: '3.7cqw', letterSpacing: '.06em' }}>{eventDateShort(ev)}</p>
                    <p className="iv-serif" style={{ fontSize: '3.4cqw', letterSpacing: '.04em', textTransform: 'uppercase', lineHeight: 1.3, opacity: 0.85 }}>{eventPlace(ev)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** FAMILY — formal invitation in the families' words (only what weddingData holds), florals at the foot. */
export function SceneFamily() {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  const c = couple(), bp = parentsOf('bride'), gp = parentsOf('groom'), t = timeOf();
  useStage(root, (tl) => {
    tl.fromTo('.fa-hang .iv-lan', { yPercent: -100 }, { yPercent: 0, duration: 0.4, ease: 'power2.out', stagger: 0.08 }, 0)
      .fromTo('.fa-om', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.15 }, 0.05)
      .fromTo('.fa-l', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.045 }, 0.14)
      .fromTo('.fa-name', clipIn, { ...clipOut, duration: 0.18, stagger: 0.12 }, 0.24)
      .fromTo('.fa-foot', { yPercent: 40, opacity: 0, transformOrigin: '50% 100%' }, { yPercent: 0, opacity: 1, duration: 0.4 }, 0.3);
  }, { end: '+=150%' });
  const line = (txt: string, size = 4.1, cls = 'iv-ital') => <p className={`fa-l ${cls}`} style={{ fontSize: `${size}cqw` }}>{txt}</p>;
  return (
    <section id="iv-family" ref={root} className="iv-scene">
      <div className="iv-stage">
        <Ornaments />
        <div className="iv-board iv-paper" style={{ background: 'var(--paper2)' }}>
          <BoardOrnaments />
          <Pattern opacity={0.4} />
          <GoldDust count={12} seed={71} />
          <Hangings set="pair" className="fa-hang" />
          {s.corner === 'whiteFloral'
            ? <A className="fa-foot" style={{ left: '-2cqw', right: '-2cqw', bottom: '-2cqw', zIndex: 4 }}><FloralBank className="iv-fit-w" seed={17} /></A>
            : <div className="fa-foot iv-fill" style={{ zIndex: 4 }}><Corners only="bottom" bottom={44} /></div>}
          <div className="iv-text" style={{ top: '8%', bottom: '24cqw', color: 'var(--ink)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1.4cqw', padding: '0 20cqw' }}>
            <span className="fa-om"><Om size="10cqw" color="var(--gold2)" /></span>
            {line(bp || 'Together with their families', 4.4)}
            {line(bp ? 'cordially invite you to the wedding of their daughter' : 'cordially invite you to the wedding of')}
            <p className="fa-name iv-names" style={{ fontSize: '11cqw', marginTop: '1cqw' }}>{c.brideFull}</p>
            {line('&', 5.5, 'iv-display')}
            <p className="fa-name iv-names" style={{ fontSize: '11cqw' }}>{c.groomFull}</p>
            {gp && line('son of', 4)}{gp && line(gp, 4.2)}
            {line('on', 4)}
            {line(longDate(), 4.4)}
            {t && line(t, 4.2)}
            {line('at', 4)}
            {line(venueText(), 4.1)}
          </div>
        </div>
      </div>
    </section>
  );
}

/** INVITE — grand mandala crowning a tall arch panel; date block like the printed cards. */
export function SceneInvite() {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  const c = couple();
  const { rsvp, contact } = weddingData;
  useStage(root, (tl) => {
    tl.fromTo('.m-top', { yPercent: -45, opacity: 0.3 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }, 0)
      .fromTo('.m-corner', { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, stagger: 0.05 }, 0.05)
      .fromTo('.m-hang .iv-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.35, stagger: 0.06, ease: 'power2.out' }, 0.1)
      .fromTo('.m-panel', { scale: 0.86, opacity: 0, transformOrigin: '50% 100%' }, { scale: 1, opacity: 1, duration: 0.3 }, 0.12)
      .fromTo('.m-l', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.3)
      .fromTo('.m-name', clipIn, { ...clipOut, duration: 0.16, stagger: 0.1 }, 0.36);
  }, { end: '+=160%' });
  const [a, b] = s.mandalas;
  return (
    <section id="iv-invite" ref={root} className="iv-scene">
      <MandalaScrollController />
      <div className="iv-stage">
        <Ornaments />
        <div className="iv-board iv-paper">
          <Pattern />
          <BoardOrnaments alt />
          <A className="m-panel" style={{ left: '9cqw', right: '9cqw', top: '22%', bottom: 0, borderRadius: '41cqw 41cqw 0 0', background: 'var(--paper2)', zIndex: 2, boxShadow: '0 0 0 1px color-mix(in srgb, var(--gold2), transparent 75%)' }}><span /></A>
          <CropMandala className="m-top" kind={a} w={104} style={{ left: '-2cqw', top: '-62cqw', zIndex: 3 }} deg={50} color="var(--gold2)" />
          <CropMandala className="m-corner" kind={b} w={46} style={{ left: '-26cqw', top: '-24cqw', zIndex: 3 }} deg={-70} color="var(--gold2)" />
          <CropMandala className="m-corner" kind={b} w={46} style={{ right: '-26cqw', top: '-24cqw', zIndex: 3 }} deg={70} color="var(--gold2)" />
          <CropMandala className="m-corner" kind="temple" w={64} style={{ left: '-55cqw', bottom: '-20cqw', zIndex: 3 }} deg={60} color="var(--gold2)" />
          <CropMandala className="m-corner" kind="temple" w={64} style={{ right: '-55cqw', bottom: '-20cqw', zIndex: 3 }} deg={-60} color="var(--gold2)" />
          <Hangings set="four" className="m-hang" />
          <div className="iv-text" style={{ top: 'max(27%, 50cqw)', color: 'var(--ink)', display: 'grid', gap: '1.8cqw', justifyItems: 'center', padding: '0 14cqw' }}>
            <span className="m-l"><Om size="8cqw" color="var(--gold2)" /></span>
            <p className="m-l iv-serif" style={{ fontSize: '3.9cqw' }}>Together with their families</p>
            <p className="m-name iv-names" style={{ fontSize: '12cqw' }}>{c.brideFull}</p>
            <p className="m-l iv-names" style={{ fontSize: '7cqw', marginTop: '-2cqw' }}>&amp;</p>
            <p className="m-name iv-names" style={{ fontSize: '12cqw', marginTop: '-2cqw' }}>{c.groomFull}</p>
            <p className="m-l iv-ital" style={{ fontSize: '4cqw' }}>cordially invite you to join the occasion<br />of their joyous commitment on</p>
            <div className="m-l"><DateBlock /></div>
            <p className="m-l iv-ital" style={{ fontSize: '4cqw' }}>at</p>
            <p className="m-l iv-display" style={{ fontSize: '4cqw', letterSpacing: '.04em', lineHeight: 1.35 }}>{venueText()}</p>
            {(rsvp.deadline || contact.phone) && <p className="m-l iv-ital" style={{ fontSize: '3.6cqw' }}>Kindly RSVP{rsvp.deadline ? ` before ${rsvp.deadline}` : ''}{contact.phone ? ` on ${contact.phone}` : ''}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** BLESSING — sacred card: mandalas above and below, Ganesha drawn stroke by stroke, the prayer in script. */
export function SceneBlessing() {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  useStage(root, (tl) => {
    tl.fromTo('.b-top', { yPercent: -40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3 }, 0)
      .fromTo('.b-hang .iv-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.3, stagger: 0.06 }, 0.1)
      .fromTo('.b-side', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3 }, 0.14)
      .fromTo('.b-gan .iv-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.4, stagger: 0.02 }, 0.2)
      .fromTo('.b-halo', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35 }, 0.3)
      .fromTo('.b-txt', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.15, stagger: 0.08 }, 0.5)
      .fromTo('.b-bot', { yPercent: 50, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35 }, 0.45);
  }, { end: '+=150%' });
  const [a, , c] = s.mandalas;
  return (
    <section id="iv-blessing" ref={root} className="iv-scene">
      <MandalaScrollController />
      <div className="iv-stage">
        <Ornaments alt />
        <div className="iv-board iv-paper">
          <Pattern />
          <CropMandala className="b-top" kind={a} w={100} style={{ left: 0, top: '-50cqw', zIndex: 3 }} deg={40} color="var(--gold2)" />
          <CropMandala className="b-bot" kind={a} w={100} style={{ left: 0, bottom: '-64cqw', zIndex: 3 }} deg={-40} color="var(--gold2)" />
          <CropMandala className="b-side" kind={c ?? 'medallion'} w={44} style={{ left: '-26cqw', top: '38%', zIndex: 3 }} deg={60} color="var(--gold2)" />
          <CropMandala className="b-side" kind={c ?? 'medallion'} w={44} style={{ right: '-26cqw', top: '38%', zIndex: 3 }} deg={-60} color="var(--gold2)" />
          <Hangings set="four" className="b-hang" />
          <A className="b-halo" style={{ left: '22cqw', top: '27%', width: '56cqw', height: '56cqw', borderRadius: '50%', background: 'radial-gradient(circle, color-mix(in srgb, var(--gold1), transparent 45%), transparent 68%)', zIndex: 2 }}><span /></A>
          <A className="b-gan" style={{ left: '30cqw', top: '30%', width: '40cqw', zIndex: 4 }}><GaneshaMark className="iv-fit-w" stroke="url(#ivGold)" /></A>
          <div className="iv-text" style={{ top: '57%', color: 'var(--accent)' }}>
            <p className="b-txt iv-names" style={{ fontSize: '10cqw', lineHeight: 1.15 }}>Om Shree<br />Ganeshay Namah</p>
            <p className="b-txt iv-hi" lang="sa" style={{ fontSize: '4cqw', marginTop: '2cqw', color: 'var(--gold2)' }}>{weddingData.blessings.line2}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** FEATURE — the boldest card: a scalloped panel in the theme's feature colour under a turning mandala. */
export function SceneFeature() {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  const c = couple();
  useStage(root, (tl) => {
    tl.fromTo('.s-panel', { scale: 0.8, opacity: 0, transformOrigin: '50% 100%' }, { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' }, 0)
      .fromTo('.s-top', { yPercent: -40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3 }, 0.05)
      .fromTo('.s-hang .iv-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.3, stagger: 0.06 }, 0.12)
      .fromTo('.s-l', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.26)
      .fromTo('.s-name', { clipPath: 'inset(-30% 50% -30% 50%)' }, { clipPath: 'inset(-30% -5% -30% -5%)', duration: 0.2 }, 0.4);
  }, { end: '+=160%' });
  const ink = 'var(--feature-ink)';
  return (
    <section id="iv-feature" ref={root} className="iv-scene">
      <MandalaScrollController />
      <div className="iv-stage">
        <Ornaments />
        <div className="iv-board iv-paper">
          <Pattern />
          <CropMandala kind={s.mandalas[1]} w={50} style={{ left: '-26cqw', top: '-26cqw', zIndex: 2 }} deg={-60} color="var(--gold2)" />
          <CropMandala kind={s.mandalas[1]} w={50} style={{ right: '-26cqw', top: '-26cqw', zIndex: 2 }} deg={60} color="var(--gold2)" />
          <A className="s-panel" style={{ left: '7cqw', right: '7cqw', top: '10%', bottom: 0, zIndex: 3 }}><ScallopPanel className="iv-fit" /></A>
          <CropMandala className="s-top" kind={s.mandalas[0]} w={62} style={{ left: '19cqw', top: '-36cqw', zIndex: 4 }} deg={50} color="var(--gold1)" />
          <Hangings set="four" className="s-hang" />
          <div className="iv-text" style={{ top: 'max(27.5%, 48cqw)', color: ink, display: 'grid', gap: '1.8cqw', justifyItems: 'center', padding: '0 18cqw' }}>
            <span className="s-l"><Om size="8cqw" color={ink} /></span>
            <p className="s-l iv-serif" style={{ fontSize: '4.2cqw' }}>{s.copy?.featureLine ?? 'You are invited to celebrate'}</p>
            <p className="s-l iv-names iv-glowtext" style={{ fontSize: '12cqw', color: 'var(--gold1)' }}>{s.copy?.featureTitle ?? 'Shubh Vivah'}</p>
            <p className="s-l iv-serif" style={{ fontSize: '4.2cqw' }}>the wedding of</p>
            <p className="s-name iv-display" style={{ fontSize: '8cqw', letterSpacing: '.04em' }}>{c.bride} &amp; {c.groom}</p>
            <StarRule className="s-l" style={{ width: '46cqw' }} color={ink} />
            <div className="s-l"><DateBlock color={ink} line={ink} /></div>
            <p className="s-l iv-ital" style={{ fontSize: '4cqw' }}>at</p>
            <p className="s-l iv-display" style={{ fontSize: '4cqw', letterSpacing: '.04em', lineHeight: 1.35 }}>{venueText()}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** LIST — events in a tall arch with calligraphic titles revealed one by one. */
export function SceneList() {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  const events = weddingData.events;
  useStage(root, (tl) => {
    tl.fromTo('.el-arch', { scaleY: 0.85, opacity: 0, transformOrigin: '50% 100%' }, { scaleY: 1, opacity: 1, duration: 0.25 }, 0)
      .fromTo('.el-top', { yPercent: -40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3 }, 0)
      .fromTo('.el-hang .iv-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.3, stagger: 0.06 }, 0.1)
      .fromTo('.el-head > *', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.05 }, 0.2)
      .fromTo('.el-row', { opacity: 0, y: 26, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.12, stagger: 0.08 }, 0.34)
      .to('.el-list', { y: overflowY('.el-win'), duration: 0.2 }, 0.8);
  }, { end: `+=${160 + Math.max(0, events.length - 5) * 20}%` });
  return (
    <section id="iv-list" ref={root} className="iv-scene">
      <MandalaScrollController />
      <div className="iv-stage">
        <Ornaments alt />
        <div className="iv-board iv-paper">
          <Pattern />
          <A className="el-arch" style={{ left: '9cqw', right: '9cqw', top: '13%', bottom: 0, borderRadius: '41cqw 41cqw 0 0', background: 'var(--paper2)', zIndex: 2 }}><span /></A>
          <CropMandala className="el-top" kind={s.mandalas[1]} w={86} style={{ left: '7cqw', top: '-50cqw', zIndex: 3 }} deg={50} color="var(--gold2)" />
          <Hangings set="four" className="el-hang" />
          <SignatureArt opacity={0.35} style={{ zIndex: 1 }} />
          <div className="iv-text" style={{ top: 'max(22%, 40cqw)', bottom: '4%', color: 'var(--ink)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 16cqw' }}>
            <div className="el-head" style={{ color: 'var(--accent)' }}>
              <p className="iv-names" style={{ fontSize: '10cqw', lineHeight: 1 }}>Functions</p>
              <p className="iv-names" style={{ fontSize: '6cqw', lineHeight: 1 }}>&amp;</p>
              <p className="iv-names" style={{ fontSize: '10cqw', lineHeight: 1 }}>Ceremonies</p>
              <StarRule style={{ width: '40cqw', margin: '2.6cqw auto 0' }} />
            </div>
            <div className="el-win" style={{ flex: 1, overflow: 'hidden', width: '100%', marginTop: '3cqw' }}>
              <div className="el-list" style={{ display: 'grid', gap: '4.4cqw' }}>
                {events.map((ev) => (
                  <div key={ev.id} className="el-row iv-fn">
                    <p className="iv-names" style={{ fontSize: '8.6cqw', lineHeight: 1 }}>{ev.title ?? ev.name}</p>
                    <p className="iv-display" style={{ fontSize: '3.7cqw' }}>{eventDateShort(ev)}</p>
                    <p className="iv-display" style={{ fontSize: '3.4cqw', lineHeight: 1.3, opacity: 0.85 }}>{eventPlace(ev)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
