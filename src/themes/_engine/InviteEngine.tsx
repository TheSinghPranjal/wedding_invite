import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Lenis from 'lenis';
import weddingData from '../../data/weddingData';
import { gsap, ScrollTrigger } from './lib/gsap';
import { music } from './lib/music';
import { useReducedMotion } from './hooks/useReducedMotion';
import { cssVars, type SceneId, type ThemeSpec } from './spec';
import type { MandalaKind } from './art/Mandala';
import { styleFor, surfaceVar } from './config/eventStyles';
import Defs from './art/Defs';
import { IntroOverlay, MusicToggle, ScrollProgress, RadialGoldTransition } from './ui/ui';
import { SpecCtx } from './scenes/parts';
import { SceneHero, SceneFunctions, SceneFamily, SceneInvite, SceneBlessing, SceneFeature, SceneList } from './scenes/Cards';
import { SceneSaveDate, SceneCouple, SceneMonogram, SceneWelcome, SceneFinale, SceneCountdown, SceneRsvp } from './scenes/Story';
import EventScene from './scenes/EventScene';
import './engine.css';

/** Card colour of each scene, so every gold transition blends the right two surfaces. */
const SURFACE: Record<Exclude<SceneId, 'events'>, string> = {
  hero: 'var(--paper)', functions: 'var(--paper)', family: 'var(--paper2)', invite: 'var(--paper)', blessing: 'var(--paper)', feature: 'var(--paper)',
  list: 'var(--paper)', saveDate: 'var(--paper)', couple: 'var(--paper2)', monogram: 'var(--paper)', welcome: 'var(--paper2)', finale: 'var(--paper)',
  countdown: 'var(--paper)', rsvp: 'var(--paper)',
};
const ORIGINS = ['right', 'left', 'top', 'bottom'] as const;

/**
 * InviteEngine — the shared scroll-story runtime used by themes 07+.
 * A theme supplies only a ThemeSpec (palette, fonts, ornament families, hanging style, corners, pattern, frame, signature art,
 * emblem, couple outfit and scene order). The engine provides Lenis + GSAP ScrollTrigger pinned scenes, side-entering mandalas,
 * expanding gold transitions, data-driven event scenes, live countdown (Asia/Kolkata), RSVP, music and calendar export.
 */
export default function InviteEngine({ spec }: { spec: ThemeSpec }) {
  const reduce = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);
  const [opened, setOpened] = useState(false);
  const events = weddingData.events;

  // theme variables live on <html> while mounted, so fixed UI (intro, music, back link) and the page background share them
  useLayoutEffect(() => {
    const root = document.documentElement;
    const vars = cssVars(spec);
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
    root.classList.add('iv-active');
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?${spec.fonts.google}&display=swap`;
    document.head.appendChild(link);
    const prev = document.title;
    document.title = `${weddingData.bride.firstName} & ${weddingData.groom.firstName} | ${spec.name}`;
    return () => {
      Object.keys(vars).forEach((k) => root.style.removeProperty(k));
      root.classList.remove('iv-active', 'intro-open');
      link.remove();
      document.title = prev;
      music.pause();
    };
  }, [spec]);

  useEffect(() => {
    if (reduce) return;
    const l = new Lenis({ lerp: 0.1 });
    lenis.current = l;
    l.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, [reduce]);

  useEffect(() => {
    document.documentElement.classList.toggle('intro-open', !opened);
    if (opened) { lenis.current?.start(); ScrollTrigger.refresh(); } else lenis.current?.stop();
  }, [opened]);

  // Build the story: each scene plus a gold transition from the previous scene's surface.
  const kinds: MandalaKind[] = spec.mandalas.filter(Boolean) as MandalaKind[];
  let prev = '';
  let n = 0;
  const wipe = (to: string, kind?: MandalaKind) => {
    const from = prev;
    prev = to;
    if (!from) return null;
    const i = n++;
    return <RadialGoldTransition from={from} to={to} origin={ORIGINS[i % 4]} kind={kind ?? kinds[i % kinds.length]} ring="var(--gold2)" />;
  };
  const scene = (id: SceneId): ReactNode => {
    switch (id) {
      case 'hero': return <SceneHero opened={opened} />;
      case 'functions': return <SceneFunctions />;
      case 'family': return <SceneFamily />;
      case 'invite': return <SceneInvite />;
      case 'blessing': return <SceneBlessing />;
      case 'feature': return <SceneFeature />;
      case 'list': return <SceneList />;
      case 'saveDate': return <SceneSaveDate />;
      case 'couple': return <SceneCouple />;
      case 'monogram': return <SceneMonogram />;
      case 'welcome': return <SceneWelcome />;
      case 'finale': return <SceneFinale />;
      case 'countdown': return <SceneCountdown />;
      case 'rsvp': return <SceneRsvp />;
      default: return null;
    }
  };

  return (
    <SpecCtx.Provider value={spec}>
      <main className={`iv iv--${spec.key}`}>
        <Defs />
        <Link to="/#themes" className="iv-back">← All themes</Link>
        <IntroOverlay onOpen={() => setOpened(true)} />
        <ScrollProgress />
        {spec.scenes.map((id, k) => {
          if (id === 'events') return (
            <Fragment key={`events-${k}`}>
              {events.map((ev, i) => <Fragment key={ev.id}>{wipe(surfaceVar(ev), styleFor(ev).wipe)}<EventScene event={ev} index={i} /></Fragment>)}
            </Fragment>
          );
          const to = SURFACE[id];
          const w = id === 'rsvp' ? ((prev = to), null) : wipe(to);
          return <Fragment key={`${id}-${k}`}>{w}{scene(id)}</Fragment>;
        })}
        <MusicToggle />
      </main>
    </SpecCtx.Provider>
  );
}
