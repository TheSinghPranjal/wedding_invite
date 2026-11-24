import { useRef } from 'react';
import type { WeddingEvent } from '../../../data/weddingData';
import weddingData from '../../../data/weddingData';
import { gsap } from '../lib/gsap';
import { useStage } from '../hooks/useStage';
import { styleFor } from '../config/eventThemes';
import { MandalaScrollController, ornaments } from '../art/Mandala';
import { LinkButton } from '../ui/ui';
import { SceneOrnaments } from './kit';
import { couple, eventDate, eventPlace, eventTime, weddingDate } from './data';

/**
 * One reusable, data-driven scene for every event type. Decor, hero art and palette come from config/eventThemes;
 * title → hero → details are stacked in a flex column so any title length or detail count stays aligned.
 */
export default function EventScene({ event: ev, index }: { event: WeddingEvent; index: number }) {
  const root = useRef<HTMLElement>(null);
  const st = styleFor(ev);
  const isWedding = ev.theme === 'wedding';
  const c = couple(), d = weddingDate();
  const maps = ev.mapsUrl || weddingData.venue.mapsUrl;

  useStage(root, (tl) => {
    tl.fromTo('.ev-title', { opacity: 0, y: 30, filter: 'blur(5px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.2 }, 0.04)
      .fromTo('.ev-tag', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.16 }, 0.16)
      .fromTo('.ev-henna .gm-draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.6 }, 0)
      .fromTo('.ev-hero-in', { opacity: 0, y: 40, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.3 }, 0.22)
      .fromTo('.ev-info > *', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.05 }, 0.4)
      .to('.ev-hero-in', { y: -8, duration: 0.3 }, 0.7);
  }, {
    end: '+=150%',
    entrance: (a) => {
      gsap.fromTo('.ev-top', { opacity: 0, y: -40 }, { opacity: 1, y: 0, ease: 'power2.out', stagger: 0.04, scrollTrigger: a });
      gsap.fromTo('.ev-halo', { opacity: 0, scale: 0.6 }, { opacity: (_i, el: HTMLElement) => Number(el.style.opacity) || 0.5, scale: 1, ease: 'power2.out', scrollTrigger: a });
      gsap.fromTo('.ev-panel', { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: 'power2.out', scrollTrigger: a });
    },
  });

  const { Decor, Hero } = st;
  const label = (t: string) => <b className="gm-sans" style={{ display: 'block', fontSize: '2.5cqw', color: st.accent, letterSpacing: '.24em', fontWeight: 500, marginBottom: '.4cqw' }}>{t}</b>;
  const long = st.title.length > 14;
  return (
    <section id={`gm-event-${ev.id}`} ref={root} className="gm-scene" data-event={ev.id} data-index={index} style={{ color: st.ink }}>
      <MandalaScrollController />
      <div className="gm-stage" style={{ background: st.stage }}>
        <SceneOrnaments specs={ornaments(st.wipe, 'lotus', 0.4)} color={st.ring} />
        <div className="gm-board gm-paper" style={{ background: st.bg }}>
          {ev.image && <img src={ev.image} alt="" loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.22 }} />}
          <Decor />
          <div style={{ position: 'absolute', left: 0, right: 0, top: st.titleTop, bottom: '4cqw', zIndex: 7, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 10cqw' }}>
            <div className="ev-title">
              <h2 className={long ? 'gm-display' : 'gm-names'} style={{ fontSize: long ? '7.4cqw' : '15cqw', color: st.heading, lineHeight: long ? 1.25 : 1, letterSpacing: long ? '.06em' : 0 }}>{st.title}</h2>
              {isWedding && <p className="gm-names" style={{ fontSize: '9.5cqw', color: st.heading, marginTop: '1cqw' }}>{c.bride} &amp; {c.groom}</p>}
              {isWedding && d && <p className="gm-bodoni" style={{ fontSize: '3.8cqw', letterSpacing: '.2em' }}>{d.caps}</p>}
            </div>
            {st.tagline && <p className="ev-tag gm-display" style={{ fontSize: '3cqw', marginTop: '2cqw', letterSpacing: '.16em', lineHeight: 1.5, maxWidth: '70cqw' }}>{st.tagline}</p>}
            <div className="ev-hero" style={{ flex: 1, minHeight: 0, width: '100%', padding: '3cqw 0 2cqw' }}>
              <div className="ev-hero-in" style={{ height: '100%' }}>{ev.illustration ? <img src={ev.illustration} alt="" style={{ height: '100%', margin: '0 auto', display: 'block', objectFit: 'contain' }} /> : <Hero />}</div>
            </div>
            <div className="ev-panel ev-info" style={{ width: '100%', display: 'grid', gap: '2cqw', justifyItems: 'center', padding: '3.4cqw 4cqw', background: st.panel, border: `1px solid ${st.accent}55`, outline: `1px solid ${st.accent}22`, outlineOffset: '-1.2cqw', borderRadius: '2cqw' }}>
              <div className="gm-serif" style={{ fontSize: '4cqw', lineHeight: 1.3 }}>{label('DATE')}{eventDate(ev)}</div>
              <div className="gm-serif" style={{ fontSize: '4cqw', lineHeight: 1.3 }}>{label('TIME')}{eventTime(ev)}</div>
              <div className="gm-serif" style={{ fontSize: '4cqw', lineHeight: 1.3 }}>{label('VENUE')}{eventPlace(ev)}</div>
              {ev.dressCode && <div className="gm-serif" style={{ fontSize: '4cqw' }}>{label('DRESS CODE')}{ev.dressCode}</div>}
              <LinkButton href={maps} light={st.dark} disabledLabel="Directions soon">Get Directions</LinkButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
