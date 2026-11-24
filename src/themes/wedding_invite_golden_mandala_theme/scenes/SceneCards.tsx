import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import weddingData from '../../../data/weddingData';
import { gsap } from '../lib/gsap';
import { useStage } from '../hooks/useStage';
import { MandalaScrollController, ornaments } from '../art/Mandala';
import { LanternRow, lanternSets } from '../art/Lantern';
import { GaneshaLine, GaneshaMark, Om } from '../art/Ganesha';
import { CornerBouquet, PinkFringe, FloralBank, FoilBotanical, tropLeaf, bloom, mimosa } from '../art/Flora';
import { ScallopPanel, GoldFrame, StarRule } from '../art/Venue';
import { GoldDust } from '../art/Particles';
import { A, L } from './common';
import { PatternBg, CropMandala, SceneOrnaments } from './kit';
import { couple, parentsOf, timeOf, venueOf, weddingDate, eventDateShort, eventPlace, findEvent, eventTime } from './data';

const champBg = 'radial-gradient(ellipse at 50% 20%, #FFFBF1, #FBF1DE 60%, #F5E6C8)';

/** Scrolls an over-long list upward inside its window at the end of the pin (never shrinks the type). */
const overflowY = (_list: string, win: string) => (_i: number, el: HTMLElement) => {
  const box = el.closest(win) as HTMLElement | null;
  return box ? -Math.max(0, el.scrollHeight - box.clientHeight) : 0;
};

/** Scene 01 — sacred Ganesha opening: gold frame draws, white florals bloom in, lanterns descend, Ganesha draws itself, halo expands. */
export function SceneGaneshaOpening({ opened }: { opened: boolean }) {
  const root = useRef<HTMLElement>(null);
  const { bride, groom } = couple();
  const d = weddingDate();
  useGSAP(() => {
    if (!opened) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power2.out' } })
        .fromTo('.o-paper', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0)
        .fromTo('.o-frame .gm-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 2, ease: 'power1.inOut' }, 0.2)
        .fromTo('.o-corner', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 1.8, stagger: 0.15 }, 0.6)
        .fromTo('.o-fringe', { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 1.4, stagger: 0.2 }, 1)
        .fromTo('.o-lan .gm-lan', { yPercent: -110 }, { yPercent: 0, duration: 2.2, ease: 'power3.out', stagger: 0.25 }, 1.1)
        .fromTo('.o-gan .gm-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 2.6, stagger: 0.03, ease: 'power1.inOut' }, 1.5)
        .fromTo('.o-gan .gm-halo', { scale: 0.6, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 2 }, 2.6)
        .fromTo('.o-dust', { opacity: 0 }, { opacity: 1, duration: 1.5 }, 3)
        .fromTo('.o-line', { opacity: 0, y: 16, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.3, stagger: 0.3 }, 3.4);
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [opened] });
  useStage(root, (tl) => {
    tl.to('.o-gan-s', { scale: 1.06, y: '-2cqw', duration: 1 }, 0)
      .to('.o-corner-s', { scale: 1.08, duration: 1 }, 0)
      .to('.o-text-s', { y: '-3cqw', duration: 1 }, 0);
  }, { end: '+=110%', lead: 0 });
  return (
    <section id="gm-scene-01" ref={root} className={`gm-scene${opened ? '' : ' is-pre'}`}>
      <div className="gm-stage" style={{ background: champBg }}>
        <SceneOrnaments specs={ornaments('lotus', 'sunburst', 0.42)} />
        <div className="gm-board gm-paper" style={{ ['--paper' as string]: '#FFFDF7' }}>
          <A className="o-paper g-anim" style={{ inset: 0, background: 'radial-gradient(ellipse at 50% 40%, #FFFFFF, #FBF6EA 70%, #F5EDDA)' }}><div className="gm-wash" style={{ opacity: 0.5 }} /></A>
          <SceneOrnaments specs={ornaments('lotus', 'sunburst', 0.42)} inBoard />
          <A className="o-dust g-anim" style={{ inset: 0 }}><GoldDust count={22} seed={61} /></A>
          <A className="o-fringe g-anim" style={{ left: '18cqw', right: '18cqw', top: '3cqw', height: '24cqw', zIndex: 3 }}><PinkFringe className="gm-fit" seed={8} style={{ transform: 'scaleY(-1)' }} /></A>
          <A className="o-fringe g-anim" style={{ left: '20cqw', right: '20cqw', bottom: '3.5cqw', height: '22cqw', zIndex: 3 }}><PinkFringe className="gm-fit" seed={13} /></A>
          {[
            { left: '-3cqw', top: '-2cqw', t: '' }, { right: '-3cqw', top: '-2cqw', t: 'scaleX(-1)' },
            { left: '-3cqw', bottom: '-2cqw', t: 'scaleY(-1)' }, { right: '-3cqw', bottom: '-2cqw', t: 'scale(-1,-1)' },
          ].map(({ t, ...pos }, i) => (
            <A key={i} className="o-corner g-anim" style={{ ...pos, width: i < 2 ? '70cqw' : '54cqw', height: i < 2 ? '70cqw' : '54cqw', zIndex: 4 }}>
              <div className="o-corner-s gm-fit" style={{ transformOrigin: `${pos.left ? 0 : 100}% ${pos.top ? 0 : 100}%` }}><CornerBouquet className="gm-fit" seed={4 + i * 3} style={{ transform: t }} /></div>
            </A>
          ))}
          <A className="o-lan" style={{ inset: 0, zIndex: 6 }}><LanternRow items={[{ x: 14, len: 88, w: 9, depth: 0.8 }, { x: 86, len: 58, w: 9, depth: 0.8 }]} /></A>
          <A className="o-frame" style={{ inset: 0, zIndex: 7 }}><GoldFrame inset={3.2} /></A>
          <A className="o-gan g-anim" style={{ left: '50%', top: '16%', width: '58cqw', marginLeft: '-29cqw', zIndex: 5 }}><div className="o-gan-s"><GaneshaLine className="gm-fit-w" /></div></A>
          <div className="gm-text" style={{ top: '54.5%', zIndex: 6, padding: '0 14cqw' }}>
            <div className="o-text-s">
              <h1 className="o-line g-anim gm-display gm-foil" style={{ fontSize: '7.2cqw', letterSpacing: '.06em', lineHeight: 1.35 }}>Om Shree Ganeshay Namah</h1>
              <p className="o-line g-anim gm-hi" lang="sa" style={{ fontSize: '4.2cqw', marginTop: '2.4cqw', color: '#B2862F' }}>{weddingData.blessings.line1}</p>
              <p className="o-line g-anim gm-names gm-foil" style={{ fontSize: '10cqw', marginTop: '3cqw' }}>{bride} &amp; {groom}</p>
              {d && <p className="o-line g-anim gm-display" style={{ fontSize: '3cqw', letterSpacing: '.3em', color: '#A27E36', marginTop: '1cqw' }}>{d.caps}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Scene 02 — functions & ceremonies on ivory between saffron gold-foil panels. Rows come from weddingData.events. */
export function SceneFunctions() {
  const root = useRef<HTMLElement>(null);
  const events = weddingData.events;
  useStage(root, (tl) => {
    tl.fromTo('.f-panel-l', { xPercent: -100 }, { xPercent: 0, duration: 0.3, ease: 'power2.out' }, 0)
      .fromTo('.f-panel-r', { xPercent: 100 }, { xPercent: 0, duration: 0.3, ease: 'power2.out' }, 0)
      .fromTo('.f-panel-l .gm-draw, .f-panel-r .gm-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.5 }, 0.12)
      .fromTo('.f-rule', { scaleY: 0 }, { scaleY: 1, duration: 0.3, transformOrigin: '50% 0' }, 0.1)
      .fromTo('.f-head > *', { opacity: 0, y: 24, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.14, stagger: 0.06 }, 0.2)
      .fromTo('.f-row', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.07 }, 0.36)
      .to('.f-list', { y: overflowY('.f-list', '.f-win'), duration: 0.2 }, 0.8)
      .to('.f-panel-l', { yPercent: -4, duration: 0.3 }, 0.7).to('.f-panel-r', { yPercent: 4, duration: 0.3 }, 0.7);
  }, { end: `+=${150 + Math.max(0, events.length - 5) * 20}%` });
  return (
    <section id="gm-functions" ref={root} className="gm-scene">
      <div className="gm-stage" style={{ background: 'linear-gradient(180deg,#F8C978,#EE9B2A)' }}>
        <SceneOrnaments specs={ornaments('sunburst', 'paisley', 0.5)} color="#FBE7B0" />
        <div className="gm-board gm-paper" style={{ background: '#FFFDF7' }}>
          <A className="f-panel-l" style={{ left: 0, top: '-3%', bottom: '-3%', width: '17cqw', zIndex: 2 }}><FoilBotanical className="gm-fit" seed={5} /></A>
          <A className="f-panel-r" style={{ right: 0, top: '-3%', bottom: '-3%', width: '17cqw', zIndex: 2 }}><FoilBotanical className="gm-fit" seed={9} style={{ transform: 'scaleX(-1)' }} /></A>
          {[17, 18.6, 81.4, 83].map((x, i) => <A key={i} className="f-rule" style={{ left: `${x - (i % 2 ? 0 : 0.6)}cqw`, top: 0, bottom: 0, width: i === 0 || i === 3 ? '1.2cqw' : '.35cqw', background: 'linear-gradient(180deg,#E2B95A,#F7E2A6,#B3842F,#F7E2A6,#C6A052)', zIndex: 3 }}><span /></A>)}
          <div className="gm-text" style={{ top: '9%', bottom: '5%', padding: '0 22cqw', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="f-head" style={{ color: '#C08E2E' }}>
              <h2 className="gm-display gm-foil" style={{ fontSize: '9.4cqw', letterSpacing: '.02em' }}>Functions</h2>
              <p className="gm-display" style={{ fontSize: '4.6cqw', margin: '-.5cqw 0', color: '#C69A3E' }}>&amp;</p>
              <h2 className="gm-display gm-foil" style={{ fontSize: '9.4cqw', letterSpacing: '.02em' }}>Ceremonies</h2>
              <StarRule style={{ width: '40cqw', margin: '3cqw auto 0' }} />
            </div>
            <div className="f-win" style={{ flex: 1, overflow: 'hidden', width: '100%', marginTop: '4cqw' }}>
              <div className="f-list" style={{ display: 'grid', gap: '5.4cqw' }}>
                {events.map((ev) => (
                  <div key={ev.id} className="f-row gm-fn">
                    <p className="gm-display gm-foil" style={{ fontSize: '7cqw' }}>{ev.title ?? ev.name}</p>
                    <p className="gm-serif" style={{ fontSize: '3.7cqw', letterSpacing: '.06em', color: '#B88A34' }}>{eventDateShort(ev)}</p>
                    <p className="gm-serif" style={{ fontSize: '3.5cqw', letterSpacing: '.04em', color: '#B88A34', textTransform: 'uppercase', lineHeight: 1.3 }}>{eventPlace(ev)}</p>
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

/** Scene 03 — formal family invitation: gold Om, lanterns on long chains, calligraphic names, florals blooming at the foot. */
export function SceneFamily() {
  const root = useRef<HTMLElement>(null);
  const c = couple();
  const bp = parentsOf('bride'), gp = parentsOf('groom');
  const d = weddingDate(), t = timeOf(), v = venueOf();
  useStage(root, (tl) => {
    tl.fromTo('.fa-lan .gm-lan', { yPercent: -100 }, { yPercent: 0, duration: 0.4, ease: 'power2.out', stagger: 0.08 }, 0)
      .fromTo('.fa-om', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.15 }, 0.05)
      .fromTo('.fa-l', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.045 }, 0.14)
      .fromTo('.fa-name', { clipPath: 'inset(-40% 100% -40% -10%)' }, { clipPath: 'inset(-40% -10% -40% -10%)', duration: 0.18, stagger: 0.12 }, 0.24)
      .fromTo('.fa-leaf-l', { xPercent: -60, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo('.fa-leaf-r', { xPercent: 60, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo('.fa-bank', { yPercent: 40, opacity: 0, scale: 0.9, transformOrigin: '50% 100%' }, { yPercent: 0, opacity: 1, scale: 1, duration: 0.4 }, 0.3);
  }, { end: '+=150%' });
  const line = (txt: string, size = 4.1, cls = 'gm-ital') => <p className={`fa-l ${cls}`} style={{ fontSize: `${size}cqw` }}>{txt}</p>;
  return (
    <section id="gm-family" ref={root} className="gm-scene">
      <div className="gm-stage" style={{ background: champBg }}>
        <SceneOrnaments specs={ornaments('medallion', 'lotus', 0.4)} />
        <div className="gm-board gm-paper" style={{ background: 'linear-gradient(180deg,#FFFFFF,#FBF7EE)' }}>
          <SceneOrnaments specs={ornaments('medallion', 'lotus', 0.4)} inBoard />
          <GoldDust count={14} seed={71} />
          <A className="fa-lan" style={{ inset: 0, zIndex: 5 }}><LanternRow items={[{ x: 21, len: 94, w: 9, depth: 0.7 }, { x: 83, len: 64, w: 9, depth: 0.7 }]} /></A>
          <L d={0.3} z={3}>
            <A className="fa-leaf-l" style={{ left: '-6cqw', top: '52%', width: '46cqw', height: '60cqw' }}><svg viewBox="0 0 150 200" className="gm-fit">{tropLeaf(20, 200, 170, 22, 'a')}{tropLeaf(10, 200, 130, 50, 'b')}{bloom(30, 150, 22, 'c')}{mimosa(40, 160, 70, 30, 'm', 3)}</svg></A>
            <A className="fa-leaf-r" style={{ right: '-6cqw', top: '50%', width: '46cqw', height: '60cqw' }}><svg viewBox="0 0 150 200" className="gm-fit" style={{ transform: 'scaleX(-1)' }}>{tropLeaf(20, 200, 170, 22, 'a')}{tropLeaf(10, 200, 130, 50, 'b')}{bloom(30, 150, 22, 'c')}{mimosa(40, 160, 70, 30, 'm', 5)}</svg></A>
          </L>
          <A className="fa-bank" style={{ left: '-2cqw', right: '-2cqw', bottom: '-2cqw', zIndex: 4 }}><FloralBank className="gm-fit-w" seed={17} /></A>
          <div className="gm-text" style={{ top: '8.5%', color: '#C08E2E', display: 'grid', gap: '1.5cqw', justifyItems: 'center', padding: '0 20cqw' }}>
            <span className="fa-om"><Om size="11cqw" color="#D39A2C" /></span>
            {line(bp || 'Together with their families', 4.5, 'gm-ital')}
            {line(bp ? 'cordially invite you to the wedding of their daughter' : 'cordially invite you to the wedding of')}
            <p className="fa-name gm-names gm-foil" style={{ fontSize: '11.5cqw', marginTop: '1cqw' }}>{c.brideFull}</p>
            {line('&', 5.5, 'gm-display')}
            <p className="fa-name gm-names gm-foil" style={{ fontSize: '11.5cqw' }}>{c.groomFull}</p>
            {gp && line('son of', 4)}{gp && line(gp, 4.2)}
            {line('which will be conducted on', 4)}
            {line(d ? `${d.weekdayCap}, ${Number(d.day)} ${d.month.charAt(0)}${d.month.slice(1).toLowerCase()} ${d.year}` : 'Date to be announced', 4.4)}
            {t && line(t, 4.2)}
            {line('at', 4)}
            {line(v.name ? [v.name, v.addr].filter(Boolean).join(', ') : 'Venue to be announced', 4.1)}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Date block: MONTH / WEEKDAY | DD | AT TIME / YEAR, as on the printed cards. */
export function DateBlock({ color = '#B88A34', line = '#C6A052', iso }: { color?: string; line?: string; iso?: string }) {
  const d = iso ? (() => { const x = new Date(`${iso}T12:00:00+05:30`); const f = (o: Intl.DateTimeFormatOptions) => x.toLocaleDateString('en-IN', { ...o, timeZone: 'Asia/Kolkata' }).toUpperCase(); return { month: f({ month: 'long' }), weekday: f({ weekday: 'long' }), day: f({ day: '2-digit' }), year: f({ year: 'numeric' }) }; })() : weddingDate();
  const t = iso ? '' : timeOf();
  if (!d) return <p className="gm-display" style={{ fontSize: '4cqw', color }}>Date to be announced</p>;
  const side = (txt: string) => <span className="gm-bodoni" style={{ fontSize: '4cqw', letterSpacing: '.16em', padding: '1.6cqw 0', borderTop: `1px solid ${line}`, borderBottom: `1px solid ${line}`, width: '25cqw', textAlign: 'center', fontWeight: 500 }}>{txt}</span>;
  return (
    <div className="gm-date" style={{ color, display: 'grid', justifyItems: 'center', gap: '1cqw' }}>
      <span className="gm-bodoni" style={{ fontSize: '3.8cqw', letterSpacing: '.24em' }}>{d.month}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '3cqw' }}>{side(d.weekday)}<span className="gm-bodoni" style={{ fontSize: '14cqw', fontWeight: 500, lineHeight: 1 }}>{d.day}</span>{side(t ? `AT ${t}` : 'TIME TBA')}</div>
      <span className="gm-bodoni" style={{ fontSize: '4cqw', letterSpacing: '.2em' }}>{d.year}</span>
    </div>
  );
}

/** Scene 04 — the grand golden mandala invitation: huge cropped lotus mandala, four lanterns, scalloped ivory arch panel. */
export function SceneMandalaInvite() {
  const root = useRef<HTMLElement>(null);
  const c = couple(), v = venueOf();
  const { rsvp, contact } = weddingData;
  useStage(root, (tl) => {
    tl.fromTo('.m-top', { yPercent: -45, opacity: 0.3 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }, 0)
      .fromTo('.m-corner', { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, stagger: 0.05 }, 0.05)
      .fromTo('.m-side', { xPercent: (i: number) => (i % 2 ? 50 : -50), opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo('.m-lan .gm-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.35, stagger: 0.06, ease: 'power2.out' }, 0.1)
      .fromTo('.m-panel', { scale: 0.86, opacity: 0, transformOrigin: '50% 100%' }, { scale: 1, opacity: 1, duration: 0.3 }, 0.12)
      .fromTo('.m-l', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.3)
      .fromTo('.m-name', { clipPath: 'inset(-40% 100% -40% -10%)' }, { clipPath: 'inset(-40% -10% -40% -10%)', duration: 0.16, stagger: 0.1 }, 0.36)
      .fromTo('.m-date', { opacity: 0, scale: 0.9, filter: 'blur(5px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.16 }, 0.58);
  }, { end: '+=160%' });
  return (
    <section id="gm-mandala-invite" ref={root} className="gm-scene">
      <MandalaScrollController />
      <div className="gm-stage" style={{ background: champBg }}>
        <SceneOrnaments specs={ornaments('temple', 'lotus', 0.42)} />
        <div className="gm-board gm-paper" style={{ background: '#FBF1DE', ['--paper' as string]: '#FBF1DE' }}>
          <PatternBg />
          <SceneOrnaments specs={ornaments('temple', 'lotus', 0.42)} inBoard />
          <A className="m-panel" style={{ left: '9cqw', right: '9cqw', top: '22%', bottom: 0, borderRadius: '41cqw 41cqw 0 0', background: '#FCF3E3', zIndex: 2, boxShadow: '0 0 0 1px rgba(198,160,82,.12)' }}><span /></A>
          <CropMandala className="m-top" w={104} style={{ left: '-2cqw', top: '-62cqw', zIndex: 3 }} deg={50} />
          <CropMandala className="m-corner" w={46} style={{ left: '-26cqw', top: '-24cqw', zIndex: 3 }} deg={-70} kind="sunburst" />
          <CropMandala className="m-corner" w={46} style={{ right: '-26cqw', top: '-24cqw', zIndex: 3 }} deg={70} kind="sunburst" />
          <CropMandala className="m-side" w={64} style={{ left: '-55cqw', bottom: '-20cqw', zIndex: 3 }} deg={60} kind="temple" />
          <CropMandala className="m-side" w={64} style={{ right: '-55cqw', bottom: '-20cqw', zIndex: 3 }} deg={-60} kind="temple" />
          <A className="m-lan" style={{ inset: 0, zIndex: 6 }}><LanternRow items={lanternSets.four} /></A>
          <div className="gm-text" style={{ top: '27%', color: '#B88A34', display: 'grid', gap: '1.8cqw', justifyItems: 'center', padding: '0 14cqw' }}>
            <span className="m-l"><Om size="8cqw" color="#B88A34" /></span>
            <p className="m-l gm-serif" style={{ fontSize: '3.9cqw' }}>Together with their families</p>
            <p className="m-name gm-names" style={{ fontSize: '12cqw', color: '#B8892E' }}>{c.brideFull}</p>
            <p className="m-l gm-names" style={{ fontSize: '7cqw', marginTop: '-2cqw' }}>&amp;</p>
            <p className="m-name gm-names" style={{ fontSize: '12cqw', color: '#B8892E', marginTop: '-2cqw' }}>{c.groomFull}</p>
            <p className="m-l gm-ital" style={{ fontSize: '4cqw', fontWeight: 500 }}>cordially invite you to join the occasion<br />of their joyous commitment on</p>
            <div className="m-date"><DateBlock /></div>
            <p className="m-l gm-ital" style={{ fontSize: '4cqw' }}>at</p>
            <p className="m-l gm-bodoni" style={{ fontSize: '4.4cqw', letterSpacing: '.04em', textTransform: 'uppercase', lineHeight: 1.35 }}>{v.name ? [v.name, v.addr].filter(Boolean).join(', ') : 'Venue to be announced'}</p>
            {(rsvp.deadline || contact.phone) && <p className="m-l gm-ital" style={{ fontSize: '3.6cqw', fontWeight: 500 }}>Kindly RSVP{rsvp.deadline ? ` before ${rsvp.deadline}` : ''}{contact.phone ? ` on ${contact.phone}` : ''}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Scene 05 — sacred gold Ganesha card: mandalas above and below, four lanterns, Ganesha drawn stroke by stroke. */
export function SceneGaneshaCard() {
  const root = useRef<HTMLElement>(null);
  useStage(root, (tl) => {
    tl.fromTo('.g5-pat', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0)
      .fromTo('.g5-top', { yPercent: -40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3 }, 0.02)
      .fromTo('.g5-lan .gm-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.3, stagger: 0.06 }, 0.1)
      .fromTo('.g5-side', { xPercent: (i: number) => (i ? 60 : -60), opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.3 }, 0.14)
      .fromTo('.g5-gan .gm-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.4, stagger: 0.02 }, 0.2)
      .fromTo('.g5-halo', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35 }, 0.3)
      .fromTo('.g5-txt', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.15, stagger: 0.08 }, 0.55)
      .fromTo('.g5-bot', { yPercent: 50, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35 }, 0.5);
  }, { end: '+=150%' });
  return (
    <section id="gm-ganesha-card" ref={root} className="gm-scene">
      <MandalaScrollController />
      <div className="gm-stage" style={{ background: champBg }}>
        <SceneOrnaments specs={ornaments('paisley', 'medallion', 0.4)} />
        <div className="gm-board gm-paper" style={{ background: '#FCF2E1', ['--paper' as string]: '#FCF2E1' }}>
          <div className="g5-pat gm-fill"><PatternBg /></div>
          <CropMandala className="g5-top" w={100} style={{ left: 0, top: '-50cqw', zIndex: 3 }} deg={40} />
          <CropMandala className="g5-bot" w={100} style={{ left: 0, bottom: '-64cqw', zIndex: 3 }} deg={-40} />
          <CropMandala className="g5-side" w={44} style={{ left: '-26cqw', top: '38%', zIndex: 3 }} kind="lotus" deg={60} />
          <CropMandala className="g5-side" w={44} style={{ right: '-26cqw', top: '38%', zIndex: 3 }} kind="lotus" deg={-60} />
          <A className="g5-lan" style={{ inset: 0, zIndex: 6 }}><LanternRow items={lanternSets.four} /></A>
          <A className="g5-halo" style={{ left: '22cqw', top: '27%', width: '56cqw', height: '56cqw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,226,150,.55), rgba(255,226,150,0) 68%)', zIndex: 2 }}><span /></A>
          <A className="g5-gan" style={{ left: '30cqw', top: '30%', width: '40cqw', zIndex: 4 }}><GaneshaMark className="gm-fit-w" /></A>
          <div className="gm-text" style={{ top: '57%', color: '#B8892E' }}>
            <p className="g5-txt gm-names" style={{ fontSize: '10cqw', lineHeight: 1.15 }}>Om Shree<br />Ganeshay Namah</p>
            <p className="g5-txt gm-hi" lang="sa" style={{ fontSize: '4cqw', marginTop: '2cqw', color: '#C69A3E' }}>{weddingData.blessings.line2}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Scene 06 — dramatic burgundy Sangeet invitation in a scalloped panel crowned by a turning mandala. Details from the sangeet event. */
export function SceneSangeet() {
  const root = useRef<HTMLElement>(null);
  const c = couple();
  const ev = findEvent('sangeet');
  useStage(root, (tl) => {
    tl.fromTo('.s-panel', { scale: 0.8, opacity: 0, transformOrigin: '50% 100%' }, { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' }, 0)
      .fromTo('.s-top', { yPercent: -40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3 }, 0.05)
      .fromTo('.s-corner', { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3 }, 0.05)
      .fromTo('.s-lan .gm-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.3, stagger: 0.06 }, 0.12)
      .fromTo('.s-l', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.28)
      .fromTo('.s-name', { clipPath: 'inset(-30% 50% -30% 50%)' }, { clipPath: 'inset(-30% -5% -30% -5%)', duration: 0.2 }, 0.4)
      .fromTo('.s-glow', { opacity: 0.2 }, { opacity: 1, duration: 0.3 }, 0.6);
  }, { end: '+=160%' });
  const champ = '#F6DFC2';
  return (
    <section id="gm-sangeet" ref={root} className="gm-scene">
      <MandalaScrollController />
      <div className="gm-stage" style={{ background: 'radial-gradient(ellipse at 50% 30%, #FBEFDF, #F1D9BE)' }}>
        <SceneOrnaments specs={ornaments('lotus', 'temple', 0.45)} />
        <div className="gm-board gm-paper" style={{ background: '#FCEFE2', ['--paper' as string]: '#FCEFE2' }}>
          <PatternBg />
          <CropMandala className="s-corner" w={50} style={{ left: '-26cqw', top: '-26cqw', zIndex: 2 }} deg={-60} />
          <CropMandala className="s-corner" w={50} style={{ right: '-26cqw', top: '-26cqw', zIndex: 2 }} deg={60} />
          <CropMandala className="s-corner" w={64} style={{ left: '-54cqw', bottom: '-18cqw', zIndex: 2 }} deg={40} kind="temple" />
          <CropMandala className="s-corner" w={64} style={{ right: '-54cqw', bottom: '-18cqw', zIndex: 2 }} deg={-40} kind="temple" />
          <A className="s-panel" style={{ left: '7cqw', right: '7cqw', top: '10%', bottom: 0, zIndex: 3 }}><ScallopPanel className="gm-fit" /></A>
          <CropMandala className="s-top" w={62} style={{ left: '19cqw', top: '-36cqw', zIndex: 4 }} deg={50} color="#D3A64C" />
          <A className="s-lan" style={{ inset: 0, zIndex: 6 }}><LanternRow items={lanternSets.four} /></A>
          <div className="gm-text" style={{ top: '27.5%', color: champ, display: 'grid', gap: '1.8cqw', justifyItems: 'center', padding: '0 18cqw' }}>
            <span className="s-l"><Om size="8cqw" color={champ} /></span>
            <p className="s-l gm-serif" style={{ fontSize: '4.2cqw' }}>Join us to celebrate our</p>
            <p className="s-l gm-names" style={{ fontSize: '12cqw', color: '#F7E2B8' }}><span className="s-glow gm-glowtext">Sangeet Ceremony</span></p>
            <p className="s-l gm-serif" style={{ fontSize: '4.2cqw' }}>Honouring our Bride &amp; Groom</p>
            <p className="s-name gm-bodoni" style={{ fontSize: '8.6cqw', letterSpacing: '.04em', textTransform: 'uppercase' }}>{c.bride} &amp; {c.groom}</p>
            <StarRule className="s-l" style={{ width: '46cqw' }} color={champ} />
            <div className="s-l">{ev?.date ? <DateBlock iso={ev.date} color={champ} line={champ} /> : <p className="gm-display" style={{ fontSize: '4cqw', letterSpacing: '.18em' }}>Date to be announced</p>}</div>
            {ev?.time && <p className="s-l gm-bodoni" style={{ fontSize: '4cqw', letterSpacing: '.12em' }}>{eventTime(ev)}</p>}
            <p className="s-l gm-ital" style={{ fontSize: '4cqw' }}>at</p>
            <p className="s-l gm-bodoni" style={{ fontSize: '4.2cqw', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.04em', lineHeight: 1.35 }}>{ev ? eventPlace(ev) : 'Venue to be announced'}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Scene 07 — functions & ceremonies list in a tall ivory arch; calligraphic titles reveal one by one. */
export function SceneEventList() {
  const root = useRef<HTMLElement>(null);
  const events = weddingData.events;
  useStage(root, (tl) => {
    tl.fromTo('.el-arch', { scaleY: 0.85, opacity: 0, transformOrigin: '50% 100%' }, { scaleY: 1, opacity: 1, duration: 0.25 }, 0)
      .fromTo('.el-top', { yPercent: -40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3 }, 0)
      .fromTo('.el-corner', { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3 }, 0.05)
      .fromTo('.el-lan .gm-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.3, stagger: 0.06 }, 0.1)
      .fromTo('.el-head > *', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.05 }, 0.2)
      .fromTo('.el-row', { opacity: 0, y: 26, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.12, stagger: 0.08 }, 0.34)
      .to('.el-list', { y: overflowY('.el-list', '.el-win'), duration: 0.2 }, 0.8);
  }, { end: `+=${160 + Math.max(0, events.length - 5) * 20}%` });
  return (
    <section id="gm-event-list" ref={root} className="gm-scene">
      <MandalaScrollController />
      <div className="gm-stage" style={{ background: champBg }}>
        <SceneOrnaments specs={ornaments('sunburst', 'medallion', 0.4)} />
        <div className="gm-board gm-paper" style={{ background: '#FBF1DE', ['--paper' as string]: '#FBF1DE' }}>
          <PatternBg />
          <A className="el-arch" style={{ left: '9cqw', right: '9cqw', top: '13%', bottom: 0, borderRadius: '41cqw 41cqw 0 0', background: '#FCF3E3', zIndex: 2 }}><span /></A>
          <CropMandala className="el-top" w={86} style={{ left: '7cqw', top: '-50cqw', zIndex: 3 }} deg={50} />
          <CropMandala className="el-corner" w={44} style={{ left: '-25cqw', top: '-22cqw', zIndex: 3 }} deg={-60} kind="sunburst" />
          <CropMandala className="el-corner" w={44} style={{ right: '-25cqw', top: '-22cqw', zIndex: 3 }} deg={60} kind="sunburst" />
          <CropMandala className="el-corner" w={60} style={{ left: '-52cqw', bottom: '-18cqw', zIndex: 3 }} deg={40} kind="temple" />
          <CropMandala className="el-corner" w={60} style={{ right: '-52cqw', bottom: '-18cqw', zIndex: 3 }} deg={-40} kind="temple" />
          <A className="el-lan" style={{ inset: 0, zIndex: 6 }}><LanternRow items={lanternSets.four} /></A>
          <div className="gm-text" style={{ top: '22%', bottom: '4%', color: '#C69A3E', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 16cqw' }}>
            <div className="el-head">
              <p className="gm-names" style={{ fontSize: '10cqw', lineHeight: 1 }}>Functions</p>
              <p className="gm-names" style={{ fontSize: '6cqw', lineHeight: 1 }}>&amp;</p>
              <p className="gm-names" style={{ fontSize: '10cqw', lineHeight: 1 }}>Ceremonies</p>
              <StarRule style={{ width: '40cqw', margin: '2.6cqw auto 0' }} />
            </div>
            <div className="el-win" style={{ flex: 1, overflow: 'hidden', width: '100%', marginTop: '3cqw' }}>
              <div className="el-list" style={{ display: 'grid', gap: '4.6cqw' }}>
                {events.map((ev) => (
                  <div key={ev.id} className="el-row gm-fn">
                    <p className="gm-names" style={{ fontSize: '9cqw', color: '#C69A3E', lineHeight: 1 }}>{ev.title ?? ev.name}</p>
                    <p className="gm-bodoni" style={{ fontSize: '4cqw', fontWeight: 500, color: '#C08E2E' }}>{eventDateShort(ev)}</p>
                    <p className="gm-bodoni" style={{ fontSize: '3.7cqw', color: '#C69A3E', textTransform: 'uppercase', lineHeight: 1.3 }}>{eventPlace(ev)}</p>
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
