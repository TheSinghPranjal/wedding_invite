import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Lenis from 'lenis';
import weddingData from '../../data/weddingData';
import { gsap, ScrollTrigger } from './lib/gsap';
import { music } from './lib/music';
import { useReducedMotion } from './hooks/useReducedMotion';
import { styleFor } from './config/eventThemes';
import Defs from './art/Defs';
import { IntroOverlay, MusicToggle, ScrollProgress, RadialGoldTransition } from './ui/ui';
import { SceneGaneshaOpening, SceneFunctions, SceneFamily, SceneMandalaInvite, SceneGaneshaCard, SceneSangeet, SceneEventList } from './scenes/SceneCards';
import { SceneSaveDate, SceneTraditional, SceneWelcome, SceneFinalInvite, SceneCountdown, SceneRsvp } from './scenes/SceneStory';
import EventScene from './scenes/EventScene';
import './styles/mandala.css';

/**
 * Theme 06 - Golden Mandala & Ivory Floral Heritage.
 * Journey: Ganesha opening -> saffron functions -> family invitation -> grand mandala invitation -> sacred Ganesha card ->
 * burgundy Sangeet -> functions list -> one scene per weddingData.events -> Save the Date -> traditional illustrated wedding ->
 * floral draped welcome -> final invitation -> countdown -> RSVP. Expanding gold mandala transitions bridge the chapters.
 */
export default function GoldenMandalaHeritage() {
  const reduce = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);
  const [opened, setOpened] = useState(false);
  const events = weddingData.events;

  useEffect(() => {
    const root = document.documentElement;
    const prev = document.title;
    root.classList.add('gm-active');
    document.title = `${weddingData.bride.firstName} & ${weddingData.groom.firstName} | Wedding Invitation`;
    return () => { root.classList.remove('gm-active', 'intro-open'); document.title = prev; music.pause(); };
  }, []);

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

  const ivory = '#FBF1DE';
  return (
    <main className="gm">
      <Defs />
      <Link to="/#themes" className="gm-back">← All themes</Link>
      <IntroOverlay onOpen={() => setOpened(true)} />
      <ScrollProgress />
      <SceneGaneshaOpening opened={opened} />
      <RadialGoldTransition from="#FBF6EA" to="#FFFDF7" origin="right" kind="sunburst" ring="#E99B24" />
      <SceneFunctions />
      <RadialGoldTransition from="#FFFDF7" to="#FFFFFF" origin="left" kind="medallion" />
      <SceneFamily />
      <RadialGoldTransition from="#FBF7EE" to={ivory} origin="top" kind="lotus" />
      <SceneMandalaInvite />
      <SceneGaneshaCard />
      <RadialGoldTransition from="#FCF2E1" to="#790B32" origin="top" kind="lotus" ring="#DEA52F" />
      <SceneSangeet />
      <RadialGoldTransition from="#790B32" to={ivory} origin="bottom" kind="temple" />
      <SceneEventList />
      {events.map((ev, i) => (
        <div key={ev.id}>
          <RadialGoldTransition from={i === 0 ? ivory : styleFor(events[i - 1]).edgeBottom} to={styleFor(ev).edgeTop} kind={styleFor(ev).wipe} ring={styleFor(ev).ring} origin={i % 2 ? 'left' : 'right'} />
          <EventScene event={ev} index={i} />
        </div>
      ))}
      <RadialGoldTransition from={events.length ? styleFor(events[events.length - 1]).edgeBottom : ivory} to="#FCF2E2" origin="right" kind="lotus" />
      <SceneSaveDate />
      <RadialGoldTransition from="#FCF2E2" to="#FFFBF0" origin="bottom" kind="medallion" ring="#D9A08F" />
      <SceneTraditional />
      <RadialGoldTransition from="#FFFBF0" to="#FDF4D8" origin="left" kind="medallion" />
      <SceneWelcome />
      <RadialGoldTransition from="#D9B086" to="#F7F6F1" origin="top" kind="paisley" />
      <SceneFinalInvite />
      <RadialGoldTransition from="#F7F6F1" to="#FCF3E3" origin="right" kind="lotus" />
      <SceneCountdown />
      <SceneRsvp />
      <MusicToggle />
    </main>
  );
}
