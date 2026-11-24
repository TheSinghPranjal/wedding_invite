import { useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/gsap';
import weddingData from '../../../data/weddingData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { dateParts, isValidUrl } from '../lib/dates';
import { music, useMusic } from '../lib/music';
import { GoldenMandala, LotusMandala, type MandalaKind } from '../art/Mandala';

/** In-view reveal (Framer Motion owns opacity/transform of its own wrapper only). */
export function Reveal({ children, delay = 0, y = 26, className, style }: { children: ReactNode; delay?: number; y?: number; className?: string; style?: CSSProperties }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} style={style} initial={reduce ? false : { opacity: 0, y, filter: 'blur(6px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function LinkButton({ href, onClick, children, light = false, disabledLabel }: { href?: string; onClick?: () => void; children: ReactNode; light?: boolean; disabledLabel?: string }) {
  const cls = `iv-btn${light ? ' iv-btn--light' : ''}`;
  if (onClick) return <button type="button" onClick={onClick} className={cls}>{children}</button>;
  if (!href || !isValidUrl(href)) return <span className={cls} aria-disabled="true">{disabledLabel ?? children}</span>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>;
}

/** Curly white/gold divider. */
export function Flourish({ className = '', color = 'currentColor' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 260 26" className={`iv-divider ${className}`} fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M8 14H88c10 0 14-8 22-8 9 0 10 9 3 10-6 1-8-6-3-7M252 14H172c-10 0-14-8-22-8-9 0-10 9-3 10 6 1 8-6 3-7" /><path d="M110 12c8 6 12 8 20 8s12-2 20-8M118 9c4-5 8-5 12 0 4-5 8-5 12 0" />
    </svg>
  );
}

export function DateLine({ iso }: { iso: string }) {
  const p = dateParts(iso);
  return <>{p ? `${p.day} ${p.month} ${p.year}` : 'Date to be announced'}</>;
}

export function PhotoSlot({ src, alt, label, initial }: { src: string; alt: string; label: string; initial: string }) {
  return <div className="iv-photo">{src ? <img src={src} alt={alt} loading="lazy" decoding="async" /> : <div className="iv-photo__ph"><b aria-hidden="true">{initial}</b>{label}<span style={{ opacity: .7 }}>photo to be added</span></div>}</div>;
}

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => { gsap.to(bar.current, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } }); });
  return <div ref={bar} className="iv-progress" aria-hidden="true" />;
}

export function MusicToggle() {
  const { playing, failed } = useMusic();
  return (
    <button className="iv-music" onClick={() => music.toggle()} aria-label={playing ? 'Pause music' : 'Play music'} aria-pressed={playing} title={failed ? `Add a music file at ${weddingData.music.src}` : playing ? 'Pause music' : 'Play music'}>
      <svg viewBox="0 0 24 24" style={{ opacity: failed ? 0.4 : 1 }}>{playing ? <path d="M6 4h4v16H6zm8 0h4v16h-4z" /> : <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z" />}</svg>
    </button>
  );
}

/** Opening card; the tap is the user gesture that lets music start. */
export function IntroOverlay({ onOpen }: { onOpen: () => void }) {
  const [gone, setGone] = useState(false);
  const { bride, groom } = weddingData;
  const go = (withMusic: boolean) => { if (withMusic) void music.play(); setGone(true); onOpen(); };
  if (gone) return null;
  return (
    <div className="iv-intro iv-paper">
      <LotusMandala className="iv-intro__m" speed={0.6} />
      <div className="iv-intro__card">
        <p className="iv-hi" lang="sa" style={{ fontSize: '1.15rem', color: 'var(--gold2)' }}>॥ श्री गणेशाय नमः ॥</p>
        <p className="iv-display" style={{ fontSize: '.66rem', letterSpacing: '.32em', marginTop: '1.1rem', color: 'var(--ink)' }}>You are cordially invited</p>
        <h1 className="iv-names iv-foil" style={{ fontSize: '3.7rem', marginTop: '.5rem' }}>{bride.firstName} &amp; {groom.firstName}</h1>
        <button id="open-invite" className="iv-btn iv-btn--gold" style={{ marginTop: '1.6rem', width: '100%' }} onClick={() => go(true)}>Open invitation</button>
        <button className="iv-btn" style={{ marginTop: '.6rem', width: '100%', border: 0, fontSize: '.62rem', opacity: 0.8 }} onClick={() => go(false)}>Open without music</button>
      </div>
    </div>
  );
}

type Status = 'idle' | 'sending' | 'done' | 'error';
export function RsvpForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { endpoint } = weddingData.rsvp;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') ?? '').trim();
    const attending = String(f.get('attending') ?? '');
    const guests = Number(f.get('guests') ?? 1);
    const message = String(f.get('message') ?? '').trim();
    const errs: Record<string, string> = {};
    if (name.length < 2) errs.name = 'Please enter your name';
    if (!['yes', 'no'].includes(attending)) errs.attending = 'Please let us know if you can attend';
    if (attending === 'yes' && (!Number.isInteger(guests) || guests < 1 || guests > 10)) errs.guests = 'Guests must be between 1 and 10';
    if (message.length > 500) errs.message = 'Message is too long (500 max)';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (!endpoint) { setStatus('done'); return; }
    setStatus('sending');
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, attending: attending === 'yes', guests: attending === 'yes' ? guests : 0, message }) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('done');
    } catch { setStatus('error'); }
  }
  if (status === 'done') return <p className="iv-names" style={{ fontSize: '2.8rem', padding: '1.5rem 0', textAlign: 'center', color: 'var(--ink)' }}>Thank you — your response has been noted.</p>;
  return (
    <form onSubmit={submit} noValidate style={{ width: '100%', textAlign: 'left', display: 'grid', gap: '1.2rem', color: 'var(--ink)' }}>
      <div><label className="iv-label" htmlFor="iv-name">Your name</label><input id="iv-name" name="name" autoComplete="name" className="iv-field" aria-invalid={!!errors.name} />{errors.name && <p role="alert" className="iv-err">{errors.name}</p>}</div>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="iv-label" style={{ marginBottom: '.5rem' }}>Will you attend?</legend>
        <div style={{ display: 'flex', gap: '.6rem' }}>{[['yes', 'Joyfully accept'], ['no', 'Regretfully decline']].map(([v, l]) => <label key={v} className="iv-choice"><input type="radio" name="attending" value={v} style={{ position: 'absolute', opacity: 0 }} />{l}</label>)}</div>
        {errors.attending && <p role="alert" className="iv-err">{errors.attending}</p>}
      </fieldset>
      <div><label className="iv-label" htmlFor="iv-guests">Number of guests</label><input id="iv-guests" name="guests" type="number" min={1} max={10} defaultValue={1} inputMode="numeric" className="iv-field" />{errors.guests && <p role="alert" className="iv-err">{errors.guests}</p>}</div>
      <div><label className="iv-label" htmlFor="iv-msg">Message (optional)</label><textarea id="iv-msg" name="message" rows={3} className="iv-field" />{errors.message && <p role="alert" className="iv-err">{errors.message}</p>}</div>
      <button disabled={status === 'sending'} className="iv-btn iv-btn--dark" style={{ width: '100%' }}>{status === 'sending' ? 'Sending…' : 'Send RSVP'}</button>
      {status === 'error' && <p role="alert" className="iv-err">Something went wrong. Please try again, or contact us directly.</p>}
    </form>
  );
}

/**
 * RadialGoldTransition — the next scene's paper grows out of an expanding, rotating gold mandala that enters from one edge,
 * covering the previous scene. Scrubbed with scroll; static under reduced motion.
 */
export function RadialGoldTransition({ from, to, origin = 'right', kind = 'lotus', ring = 'var(--gold2)', height = '70svh' }: { from: string; to: string; origin?: 'left' | 'right' | 'top' | 'bottom'; kind?: MandalaKind; ring?: string; height?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const st = { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true };
      gsap.fromTo('.iv-wipe__c', { scale: 0.04 }, { scale: 1, ease: 'none', scrollTrigger: st });
      gsap.fromTo('.iv-wipe__r', { scale: 0.05, rotation: 0, opacity: 0.4 }, { scale: 1, opacity: 1, rotation: origin === 'right' || origin === 'top' ? -120 : 120, ease: 'none', scrollTrigger: st });
    });
    return () => mm.revert();
  }, { scope: ref });
  const D = '140vmax';
  const horiz = origin === 'left' || origin === 'right';
  const pos: CSSProperties = horiz
    ? { position: 'absolute', top: '50%', [origin]: '0', width: D, height: D, margin: `calc(${D} / -2) 0 0 0`, transform: `translateX(${origin === 'right' ? '50%' : '-50%'})` }
    : { position: 'absolute', left: '50%', [origin]: '0', width: D, height: D, margin: `0 0 0 calc(${D} / -2)`, transform: `translateY(${origin === 'bottom' ? '50%' : '-50%'})` };
  return (
    <div ref={ref} aria-hidden="true" style={{ position: 'relative', height, overflow: 'hidden', background: from }}>
      <div style={{ ...pos, display: 'grid', placeItems: 'center' }}><div className="iv-wipe__c" style={{ width: '100%', height: '100%', borderRadius: '50%', background: to }} /></div>
      <div style={{ ...pos, display: 'grid', placeItems: 'center', color: ring, ['--paper' as string]: to }}><div className="iv-wipe__r" style={{ width: '116%', height: '116%' }}><GoldenMandala kind={kind} speed={0.5} className="iv-fit" /></div></div>
    </div>
  );
}
