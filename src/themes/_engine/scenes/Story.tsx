import { useRef } from 'react';
import weddingData from '../../../data/weddingData';
import { useStage } from '../hooks/useStage';
import { useCountdown } from '../hooks/useCountdown';
import { MandalaScrollController, LotusMandala, GoldenMandala } from '../art/Mandala';
import { GaneshaMark } from '../art/Ganesha';
import { RoseArch, FlowerWreath, BranchArch } from '../art/Flora';
import { Drape, StarRule, GoldFrame } from '../art/Venue';
import { Couple } from '../art/People';
import { GoldDust, Petals } from '../art/Particles';
import { getWeddingInstant, downloadIcs, formatLongDate } from '../lib/dates';
import { LinkButton, Reveal, RsvpForm } from '../ui/ui';
import { A } from './common';
import { CropMandala } from './kit';
import { couple, timeOf, venueOf, weddingDate } from './data';
import { useSpec, Ornaments, BoardOrnaments, Pattern, Frame, Corners, Hangings, SignatureArt, isSky } from './parts';

const venueText = () => { const v = venueOf(); return v.name ? [v.name, v.addr].filter(Boolean).join(', ') : 'Venue to be announced'; };
const prettyDate = () => { const d = weddingDate(); return d ? `${Number(d.day)} ${d.month.charAt(0)}${d.month.slice(1).toLowerCase()} ${d.year}` : 'Date to be announced'; };
const clipIn = { clipPath: 'inset(-40% 100% -40% -10%)' }, clipOut = { clipPath: 'inset(-40% -10% -40% -10%)' };

/** SAVE THE DATE — handwritten reveal, mandalas turning at different speeds in three corners. */
export function SceneSaveDate() {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  const c = couple(), d = weddingDate();
  useStage(root, (tl) => {
    tl.fromTo('.sd-tl', { xPercent: -30, yPercent: -30, opacity: 0 }, { xPercent: 0, yPercent: 0, opacity: 1, duration: 0.3 }, 0)
      .fromTo('.sd-mid', { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3 }, 0.05)
      .fromTo('.sd-hang .iv-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.3, stagger: 0.08 }, 0.1)
      .fromTo('.sd-hand', clipIn, { ...clipOut, duration: 0.24, stagger: 0.14, ease: 'power1.inOut' }, 0.18)
      .fromTo('.sd-l', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.4)
      .fromTo('.sd-bot', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3, stagger: 0.08 }, 0.4);
  }, { end: '+=150%' });
  const [a, b, c3] = s.mandalas;
  return (
    <section id="iv-save-date" ref={root} className="iv-scene">
      <MandalaScrollController />
      <div className="iv-stage">
        <Ornaments alt />
        <div className="iv-board iv-paper">
          <Pattern />
          <CropMandala className="sd-tl" kind={a} w={78} style={{ left: '-34cqw', top: '-34cqw', zIndex: 3 }} deg={80} color="var(--gold2)" />
          <CropMandala className="sd-mid" kind={c3 ?? 'medallion'} w={30} style={{ left: '46cqw', top: '2cqw', zIndex: 3 }} deg={-90} speed={1} color="var(--gold2)" />
          <Hangings set="side" className="sd-hang" />
          <CropMandala className="sd-bot" kind={b} w={66} style={{ left: '4cqw', bottom: '-34cqw', zIndex: 3 }} deg={-50} speed={0.8} color="var(--gold2)" />
          <CropMandala className="sd-bot" kind={a} w={92} style={{ right: '-40cqw', bottom: '-36cqw', zIndex: 3 }} deg={36} speed={0.4} color="var(--gold2)" />
          <div className="iv-text" style={{ top: '19%', color: 'var(--accent)', padding: '0 10cqw' }}>
            <p className="sd-hand iv-names" style={{ fontSize: '28cqw', lineHeight: 0.95 }}>Save</p>
            <p className="sd-hand iv-names" style={{ fontSize: '20cqw', lineHeight: 1 }}><span style={{ fontSize: '.5em' }}>the</span> Date</p>
            <p className="sd-l iv-display" style={{ fontSize: '7.4cqw', marginTop: '6cqw', letterSpacing: '.04em' }}>{c.bride} &amp; {c.groom}</p>
            <StarRule className="sd-l" style={{ width: '48cqw', margin: '4cqw auto' }} />
            <p className="sd-l iv-display" style={{ fontSize: '5.4cqw', letterSpacing: '.04em', color: 'var(--ink)' }}>{d ? d.caps : 'Date to be announced'}</p>
            <p className="sd-l iv-display" style={{ fontSize: '3.6cqw', marginTop: '2cqw', lineHeight: 1.4, padding: '0 6cqw', color: 'var(--ink)' }}>{venueText()}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** COUPLE — the illustrated couple framed by the theme's signature artwork (palms, elephants, gopuram, jaali, moon …). */
export function SceneCouple() {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  const c = couple();
  const sky = isSky(s.signature);
  const sig2 = s.signature2 && s.signature2 !== s.signature ? s.signature2 : undefined;
  useStage(root, (tl) => {
    tl.fromTo('.cp-sig', { opacity: 0, y: sky ? -40 : 40 }, { opacity: 1, y: 0, duration: 0.3 }, 0)
      .fromTo('.cp-sig2', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.3 }, 0.08)
      .fromTo('.cp-l', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.18)
      .fromTo('.cp-name', clipIn, { ...clipOut, duration: 0.2 }, 0.26)
      .fromTo('.cp-couple', { opacity: 0, y: '12cqw' }, { opacity: 1, y: 0, duration: 0.3 }, 0.34)
      .fromTo('.cp-halo', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 0.5, duration: 0.3 }, 0.3);
  }, { end: '+=150%' });
  return (
    <section id="iv-couple" ref={root} className="iv-scene">
      <MandalaScrollController />
      <div className="iv-stage">
        <Ornaments />
        <div className="iv-board iv-paper" style={{ background: 'var(--paper2)' }}>
          <Pattern opacity={0.6} />
          <BoardOrnaments />
          <GoldDust count={14} seed={41} />
          <A className="cp-halo" style={{ left: '10cqw', right: '10cqw', bottom: '14%', height: '80cqw', color: 'var(--gold2)' }}><div data-mandala="60" className="iv-fit"><GoldenMandala kind={s.mandalas[0]} speed={0.4} className="iv-fit" /></div></A>
          <SignatureArt className="cp-sig" />
          {sig2 && <SignatureArt which={sig2} className="cp-sig2" opacity={0.75} style={isSky(sig2) ? {} : { bottom: 0, zIndex: 2 }} />}
          <div className="iv-text" style={{ top: sky || (sig2 && isSky(sig2)) ? 'max(26%, 46cqw)' : '9%', color: 'var(--ink)', display: 'grid', gap: '1.4cqw', justifyItems: 'center', padding: '0 14cqw' }}>
            <p className="cp-l iv-display" style={{ fontSize: '3.4cqw', letterSpacing: '.3em' }}>The wedding of</p>
            <p className="cp-name iv-names" style={{ fontSize: '13cqw' }}>{c.bride} &amp; {c.groom}</p>
            <p className="cp-l iv-display" style={{ fontSize: '3.8cqw', letterSpacing: '.2em', color: 'var(--gold2)' }}>{prettyDate()}</p>
            <p className="cp-l iv-ital" style={{ fontSize: '3.8cqw' }}>{venueText()}</p>
          </div>
          <A className="cp-couple" style={{ left: '50%', bottom: sky ? '3cqw' : '12cqw', width: '50cqw', marginLeft: '-25cqw', zIndex: 5 }}><Couple className="iv-fit-w" palette={s.couple} /></A>
        </div>
      </div>
    </section>
  );
}

/** MONOGRAM — initials inside a slowly turning medallion; the names unfurl beneath. */
export function SceneMonogram() {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  const c = couple();
  useStage(root, (tl) => {
    tl.fromTo('.mo-ring', { scale: 0.5, opacity: 0, rotation: -90 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.4, ease: 'power2.out' }, 0)
      .fromTo('.mo-a', { xPercent: -60, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.25 }, 0.2)
      .fromTo('.mo-b', { xPercent: 60, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.25 }, 0.2)
      .fromTo('.mo-l', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.06 }, 0.42);
  }, { end: '+=130%' });
  return (
    <section id="iv-monogram" ref={root} className="iv-scene">
      <div className="iv-stage">
        <Ornaments alt />
        <div className="iv-board iv-paper">
          <Pattern opacity={0.6} />
          <Corners top={40} bottom={40} />
          <Frame />
          <A className="mo-ring" style={{ left: '12cqw', top: '30%', width: '76cqw', height: '76cqw', color: 'var(--gold2)' }}><GoldenMandala kind={s.mandalas[2] ?? 'medallion'} speed={0.5} className="iv-fit" /></A>
          <A style={{ left: '27cqw', top: 'calc(30% + 15cqw)', width: '46cqw', height: '46cqw', borderRadius: '50%', background: 'var(--paper)', boxShadow: '0 0 0 1px var(--gold2)' }}><span /></A>
          <div className="iv-text" style={{ top: 'calc(30% + 24cqw)', display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: '1cqw', color: 'var(--accent)' }}>
            <span className="mo-a iv-display" style={{ fontSize: '19cqw', lineHeight: 1 }}>{c.bride.charAt(0)}</span>
            <span className="iv-names" style={{ fontSize: '9cqw', color: 'var(--gold2)' }}>&amp;</span>
            <span className="mo-b iv-display" style={{ fontSize: '19cqw', lineHeight: 1 }}>{c.groom.charAt(0)}</span>
          </div>
          <div className="iv-text" style={{ top: 'calc(30% + 84cqw)', color: 'var(--ink)' }}>
            <p className="mo-l iv-names" style={{ fontSize: '10cqw' }}>{c.bride} &amp; {c.groom}</p>
            <p className="mo-l iv-display" style={{ fontSize: '3.6cqw', letterSpacing: '.26em', marginTop: '1cqw' }}>{prettyDate()}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** WELCOME — drapes part, a rose arch grows and a wreath forms around the couple on a warm floor. */
export function SceneWelcome() {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  const c = couple(), t = timeOf();
  useStage(root, (tl) => {
    tl.fromTo('.w-drape-l', { x: '26cqw' }, { x: 0, duration: 0.35, ease: 'power2.inOut' }, 0)
      .fromTo('.w-drape-r', { x: '-26cqw' }, { x: 0, duration: 0.35, ease: 'power2.inOut' }, 0)
      .fromTo('.w-arch', { clipPath: 'circle(0% at 50% 100%)' }, { clipPath: 'circle(120% at 50% 100%)', duration: 0.35 }, 0.1)
      .fromTo('.w-l', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.3)
      .fromTo('.w-wreath', { scale: 0.2, opacity: 0, rotation: -60 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.3 }, 0.45)
      .fromTo('.w-couple', { y: '10cqw', opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.55);
  }, { end: '+=160%' });
  return (
    <section id="iv-welcome" ref={root} className="iv-scene">
      <div className="iv-stage">
        <Ornaments />
        <div className="iv-board iv-paper" style={{ background: 'var(--paper2)' }}>
          <Pattern opacity={0.4} />
          <A style={{ left: 0, right: 0, bottom: 0, height: '24%', background: 'linear-gradient(180deg, color-mix(in srgb, var(--paper2), var(--gold2) 25%), color-mix(in srgb, var(--paper2), var(--gold3) 40%))', zIndex: 1 }}><div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(255,255,255,.35),transparent 40%)' }} /></A>
          <A className="w-drape-l" style={{ left: 0, top: '5%', bottom: '8%', width: '32cqw', zIndex: 3 }}><Drape className="iv-fit" /></A>
          <A className="w-drape-r" style={{ right: 0, top: '5%', bottom: '8%', width: '32cqw', zIndex: 3 }}><Drape className="iv-fit" style={{ transform: 'scaleX(-1)' }} /></A>
          <A className="w-arch" style={{ left: '-6cqw', right: '-6cqw', top: '-2cqw', zIndex: 4 }}><RoseArch className="iv-fit-w" /></A>
          <div className="iv-text" style={{ top: 'max(25%, 44cqw)', color: 'var(--accent)', padding: '0 22cqw', display: 'grid', gap: '1.6cqw', justifyItems: 'center' }}>
            <p className="w-l iv-names" style={{ fontSize: '13cqw' }}>{s.copy?.welcome ?? 'Welcome!'}</p>
            <p className="w-l iv-serif" style={{ fontSize: '4.4cqw', lineHeight: 1.2, color: 'var(--ink)' }}>We invite you to<br />the wedding of</p>
            <p className="w-l iv-display" style={{ fontSize: '6cqw', marginTop: '1cqw', letterSpacing: '.03em' }}>{c.bride} &amp; {c.groom}</p>
            <p className="w-l iv-serif" style={{ fontSize: '3.8cqw', color: 'var(--ink)', lineHeight: 1.35 }}>{prettyDate()}{t ? ` · ${t}` : ''}<br />{venueText()}</p>
          </div>
          <A className="w-wreath" style={{ left: '27cqw', bottom: '13%', width: '46cqw', height: '46cqw', zIndex: 4 }}><FlowerWreath className="iv-fit" /></A>
          <A className="w-couple" style={{ left: '50%', bottom: '5%', width: '42cqw', marginLeft: '-21cqw', zIndex: 5 }}><Couple className="iv-fit-w" palette={s.couple} /></A>
        </div>
      </div>
    </section>
  );
}

/** FINALE — warm closing invitation under a branch arch (used when a theme lists 'couple' with branch styling via welcome). */
export function SceneFinale() {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  const c = couple(), t = timeOf();
  useStage(root, (tl) => {
    tl.fromTo('.fi-hang .iv-lan', { yPercent: -110 }, { yPercent: 0, duration: 0.3, stagger: 0.04 }, 0)
      .fromTo('.fi-gan .iv-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.25 }, 0.08)
      .fromTo('.fi-l', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 }, 0.18)
      .fromTo('.fi-arch', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.3 }, 0.4)
      .fromTo('.fi-couple', { opacity: 0, y: '8cqw' }, { opacity: 1, y: 0, duration: 0.3 }, 0.55);
  }, { end: '+=150%' });
  return (
    <section id="iv-finale" ref={root} className="iv-scene">
      <div className="iv-stage">
        <Ornaments alt />
        <div className="iv-board iv-paper">
          <Pattern />
          <GoldDust count={14} seed={83} />
          <Hangings set="row" className="fi-hang" />
          <A className="fi-gan" style={{ left: '43cqw', top: '5%', width: '14cqw', zIndex: 4 }}><GaneshaMark className="iv-fit-w" stroke="url(#ivGold)" /></A>
          <div className="iv-text" style={{ top: '13%', color: 'var(--ink)', padding: '0 16cqw', display: 'grid', gap: '1.4cqw', justifyItems: 'center' }}>
            <p className="fi-l iv-ital" style={{ fontSize: '4.3cqw', lineHeight: 1.3 }}>We warmly invite you to join in the celebration of their love and togetherness</p>
            <p className="fi-l iv-names iv-glowtext" style={{ fontSize: '12cqw' }}>{c.bride} &amp; {c.groom}</p>
            <p className="fi-l iv-serif" style={{ fontSize: '4.8cqw', fontWeight: 600 }}>{t ? `${t}, ` : ''}{prettyDate()}</p>
            <p className="fi-l iv-ital" style={{ fontSize: '5cqw' }}>at</p>
            <p className="fi-l iv-ital" style={{ fontSize: '4cqw', lineHeight: 1.3 }}>{venueText()}</p>
          </div>
          <Corners only="bottom" bottom={40} />
          <A className="fi-arch" style={{ left: '6cqw', right: '6cqw', bottom: 0, zIndex: 4 }}><BranchArch className="iv-fit-w" /></A>
          <A className="fi-couple" style={{ left: '50%', bottom: 0, width: '50cqw', marginLeft: '-25cqw', zIndex: 5 }}><Couple className="iv-fit-w" palette={s.couple} /></A>
        </div>
      </div>
    </section>
  );
}

/** COUNTDOWN — counts to the configured ceremony time (else midnight IST) inside a framed card. */
export function SceneCountdown() {
  const s = useSpec();
  const root = useRef<HTMLElement>(null);
  const cd = useCountdown(getWeddingInstant());
  const c = couple(), d = weddingDate();
  useStage(root, (tl) => {
    tl.fromTo('.k-ring', { scale: 0.6, opacity: 0, rotation: -40 }, { scale: 1, opacity: 0.18, rotation: 40, duration: 1 }, 0)
      .fromTo('.k-in', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.16, stagger: 0.07 }, 0.1);
  }, { end: '+=120%' });
  const cells: [string, number][] = [['Days', cd.days], ['Hours', cd.hours], ['Minutes', cd.minutes], ['Seconds', cd.seconds]];
  return (
    <section id="iv-countdown" ref={root} className="iv-scene">
      <div className="iv-stage">
        <Ornaments />
        <div className="iv-board iv-paper">
          <Pattern opacity={0.6} />
          <A className="k-ring" style={{ left: '50%', top: '50%', width: '130cqw', height: '130cqw', marginLeft: '-65cqw', marginTop: '-65cqw', color: 'var(--gold2)' }}><LotusMandala className="iv-fit" speed={0.3} /></A>
          <A style={{ inset: 0, zIndex: 5 }}><GoldFrame inset={4} /></A>
          <div className="iv-text" style={{ top: '28%', color: 'var(--ink)', display: 'grid', gap: '2.4cqw', justifyItems: 'center' }}>
            <p className="k-in iv-display" style={{ fontSize: '3.4cqw', letterSpacing: '.28em' }}>The auspicious day approaches</p>
            <p className="k-in iv-names" style={{ fontSize: '15cqw' }}>{c.bride} &amp; {c.groom}</p>
            <p className="k-in iv-display" style={{ fontSize: '4cqw', letterSpacing: '.2em', color: 'var(--gold2)' }}>{d ? d.caps : ''}</p>
            <div className="k-in" role="timer" aria-label="Time remaining until the wedding" style={{ display: 'flex', gap: '2.4cqw', marginTop: '3cqw' }}>
              {cells.map(([label, v]) => (
                <div key={label} style={{ width: '18cqw', padding: '2.6cqw 0', background: 'color-mix(in srgb, var(--paper), transparent 8%)', border: '1px solid var(--gold2)', outline: '1px solid color-mix(in srgb, var(--gold2), transparent 60%)', outlineOffset: -4, borderRadius: s.frame === 'deco' ? 0 : '9cqw 9cqw 2cqw 2cqw' }}>
                  <div className="iv-display" style={{ fontSize: '8cqw', fontVariantNumeric: 'tabular-nums', color: 'var(--accent)', letterSpacing: 0 }}>{String(v).padStart(2, '0')}</div>
                  <div className="iv-sans" style={{ fontSize: '2.2cqw', letterSpacing: '.14em', textTransform: 'uppercase' }}>{label}</div>
                </div>
              ))}
            </div>
            {cd.isComplete && <p className="k-in iv-display" style={{ fontSize: '3.2cqw' }}>The celebrations have begun</p>}
            <p className="k-in iv-ital" style={{ maxWidth: '70cqw', fontSize: '4cqw' }}>{weddingData.countdownNote}</p>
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

/** RSVP — natural-flow closing section (form fields need room on phones). */
export function SceneRsvp() {
  const s = useSpec();
  const { events, rsvp, contact, venue } = weddingData;
  const c = couple(), d = weddingDate();
  const wa = contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}` : '';
  return (
    <section id="iv-rsvp" className="iv-scene iv-paper" style={{ background: 'linear-gradient(180deg,var(--paper),var(--stage))', padding: 'clamp(3.5rem,9svh,6rem) 1rem 6rem' }}>
      <Ornaments />
      <BoardOrnaments />
      <Petals count={8} seed={95} colors={['var(--bloom)', '#FFFFFF', 'var(--gold1)']} />
      <div style={{ position: 'relative', zIndex: 5, width: 'min(94vw,520px)', margin: '0 auto', padding: 'clamp(2.6rem,9vw,3.4rem) clamp(1.4rem,6vw,2.6rem)', background: 'color-mix(in srgb, var(--paper), transparent 5%)', border: '1px solid var(--gold2)', outline: '1px solid color-mix(in srgb, var(--gold2), transparent 60%)', outlineOffset: -8, textAlign: 'center', display: 'grid', gap: '.9rem', justifyItems: 'center', color: 'var(--ink)', borderRadius: s.frame === 'deco' ? 0 : 6 }}>
        <Reveal><GaneshaMark style={{ width: 64, margin: '0 auto' }} stroke="url(#ivGold)" /></Reveal>
        <Reveal><p className="iv-names" style={{ fontSize: 'clamp(3rem,13vw,4.6rem)' }}>{c.bride} &amp; {c.groom}</p></Reveal>
        <Reveal delay={0.1}><p className="iv-display" style={{ fontSize: '.95rem', letterSpacing: '.22em' }}>{d ? d.caps : ''}</p></Reveal>
        <StarRule style={{ width: 'min(70%,16rem)' }} />
        <Reveal delay={0.15}><p className="iv-ital" style={{ fontSize: '1.2rem', maxWidth: '24em' }}>The honour of your presence is requested. Kindly let us know if you can join the celebrations.</p></Reveal>
        {events.length > 0 && (
          <ul style={{ listStyle: 'none', padding: 0, margin: '.2rem 0 0', display: 'grid', gap: '.35rem', fontSize: '.95rem' }}>
            {events.map((e) => <li key={e.id} className="iv-sans"><b style={{ color: 'var(--accent)', letterSpacing: '.14em', textTransform: 'uppercase', fontSize: '.72rem', fontWeight: 500 }}>{e.title ?? e.name}</b> · {e.date ? formatLongDate(e.date) : 'Date to be announced'}</li>)}
          </ul>
        )}
        <StarRule style={{ width: 'min(70%,16rem)' }} />
        <Reveal><h3 className="iv-names" style={{ fontSize: '2.8rem' }}>Kindly RSVP</h3></Reveal>
        <div style={{ width: '100%' }}><RsvpForm /></div>
        {rsvp.deadline && <p style={{ fontSize: '.95rem', opacity: 0.8 }}>Kindly reply by {rsvp.deadline}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.7rem', justifyContent: 'center', marginTop: '.4rem' }}><LinkButton onClick={downloadIcs}>Add to Calendar</LinkButton><LinkButton href={venue.mapsUrl} disabledLabel="Directions soon">Venue Directions</LinkButton></div>
        <div className="iv-sans" style={{ display: 'grid', gap: '.3rem', fontSize: '.92rem', marginTop: '.4rem' }}>
          {contact.phone && <p><a className="iv-link" href={`tel:${contact.phone}`}>{contact.phone}</a></p>}
          {contact.email && <p><a className="iv-link" href={`mailto:${contact.email}`}>{contact.email}</a></p>}
          {wa && <p><a className="iv-link" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp us</a></p>}
        </div>
      </div>
    </section>
  );
}

