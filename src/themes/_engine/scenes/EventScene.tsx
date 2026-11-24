import { useLayoutEffect, useRef, type CSSProperties } from 'react';
import type { WeddingEvent } from '../../../data/weddingData';
import weddingData from '../../../data/weddingData';
import { gsap } from '../lib/gsap';
import { useStage } from '../hooks/useStage';
import { styleFor } from '../config/eventStyles';
import { MandalaScrollController } from '../art/Mandala';
import { LinkButton } from '../ui/ui';
import { couple, eventDate, eventPlace, eventTime, weddingDate } from './data';
import { Ornaments } from './parts';

/**
 * One reusable, data-driven scene for every event. Decor and hero art come from config/eventStyles; colours from the theme.
 * Title → hero → details stack in a flex column, so any title length or detail count stays aligned on every screen shape.
 */
export default function EventScene({ event: ev, index }: { event: WeddingEvent; index: number }) {
  const root = useRef<HTMLElement>(null);
  const st = styleFor(ev);
  const feature = st.surface === 'feature';
  const isWedding = ev.theme === 'wedding';
  const c = couple(), d = weddingDate();
  const maps = ev.mapsUrl || weddingData.venue.mapsUrl;

  useStage(root, (tl) => {
    tl.fromTo('.ev-title', { opacity: 0, y: 30, filter: 'blur(5px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.2 }, 0.04)
      .fromTo('.ev-tag', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.16 }, 0.16)
      .fromTo('.ev-henna .iv-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.6 }, 0)
      .fromTo('.ev-hero-in', { opacity: 0, y: 40, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.3 }, 0.22)
      .fromTo('.ev-info > *', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.05 }, 0.4);
  }, {
    end: '+=150%',
    entrance: (a) => {
      gsap.fromTo('.ev-top', { opacity: 0, y: -40 }, { opacity: 1, y: 0, ease: 'power2.out', stagger: 0.04, scrollTrigger: a });
      gsap.fromTo('.ev-panel', { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: 'power2.out', scrollTrigger: a });
    },
  });

  // Hero is a flex item between title and details; nothing to measure, but keep the hero from collapsing on very short screens.
  useLayoutEffect(() => {
    const hero = root.current?.querySelector<HTMLElement>('.ev-hero');
    if (hero) hero.style.minHeight = '28cqw';
  }, []);

  const { Decor, Hero } = st;
  const ink = feature ? 'var(--feature-ink)' : 'var(--ink)';
  const vars = (feature ? { ['--paper' as string]: 'var(--feature)' } : {}) as CSSProperties;
  const label = (t: string) => <b className="iv-sans" style={{ display: 'block', fontSize: '2.5cqw', color: feature ? 'var(--gold1)' : 'var(--accent)', letterSpacing: '.24em', fontWeight: 500, marginBottom: '.4cqw' }}>{t}</b>;
  const long = st.title.length > 14;
  return (
    <section id={`iv-event-${ev.id}`} ref={root} className="iv-scene" data-event={ev.id} data-index={index} style={{ color: ink }}>
      <MandalaScrollController />
      <div className="iv-stage">
        <Ornaments alt={index % 2 === 1} />
        <div className="iv-board iv-paper" style={{ background: feature ? 'radial-gradient(ellipse at 50% 30%, color-mix(in srgb, var(--feature), white 12%), var(--feature) 55%, color-mix(in srgb, var(--feature), black 30%))' : `var(--${st.surface})`, ...vars }}>
          {ev.image && <img src={ev.image} alt="" loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.22 }} />}
          <Decor />
          <div style={{ position: 'absolute', left: 0, right: 0, top: st.titleTop, bottom: '4cqw', zIndex: 7, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 12cqw' }}>
            <div className="ev-title">
              <h2 className={long ? 'iv-display' : 'iv-names'} style={{ fontSize: long ? '7cqw' : '12.5cqw', color: feature ? 'var(--gold1)' : 'var(--accent)', lineHeight: long ? 1.25 : 1, letterSpacing: long ? '.06em' : 0 }}>{st.title}</h2>
              {isWedding && <p className="iv-names" style={{ fontSize: '8.5cqw', margin: '1cqw 0 1.6cqw', color: 'var(--accent)', whiteSpace: 'nowrap' }}>{c.bride} &amp; {c.groom}</p>}
              {isWedding && d && <p className="iv-display" style={{ fontSize: '3.6cqw', letterSpacing: '.2em' }}>{d.caps}</p>}
            </div>
            {st.tagline && <p className="ev-tag iv-display" style={{ fontSize: '2.9cqw', marginTop: '2cqw', letterSpacing: '.16em', lineHeight: 1.5, maxWidth: '68cqw' }}>{st.tagline}</p>}
            <div className="ev-hero" style={{ flex: 1, minHeight: 0, width: '100%', padding: '3cqw 0 2cqw' }}>
              <div className="ev-hero-in" style={{ height: '100%' }}>{ev.illustration ? <img src={ev.illustration} alt="" style={{ height: '100%', margin: '0 auto', display: 'block', objectFit: 'contain' }} /> : <Hero />}</div>
            </div>
            <div className="ev-panel ev-info" style={{ width: '100%', display: 'grid', gap: '2cqw', justifyItems: 'center', padding: '3.4cqw 4cqw', background: feature ? 'color-mix(in srgb, var(--feature), black 25%)' : 'color-mix(in srgb, var(--paper), transparent 10%)', border: '1px solid color-mix(in srgb, var(--gold2), transparent 50%)', outline: '1px solid color-mix(in srgb, var(--gold2), transparent 80%)', outlineOffset: '-1.2cqw', borderRadius: '2cqw' }}>
              <div className="iv-serif" style={{ fontSize: '4cqw', lineHeight: 1.3 }}>{label('DATE')}{eventDate(ev)}</div>
              <div className="iv-serif" style={{ fontSize: '4cqw', lineHeight: 1.3 }}>{label('TIME')}{eventTime(ev)}</div>
              <div className="iv-serif" style={{ fontSize: '4cqw', lineHeight: 1.3 }}>{label('VENUE')}{eventPlace(ev)}</div>
              {ev.dressCode && <div className="iv-serif" style={{ fontSize: '4cqw' }}>{label('DRESS CODE')}{ev.dressCode}</div>}
              <LinkButton href={maps} light={feature} disabledLabel="Directions soon">Get Directions</LinkButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
