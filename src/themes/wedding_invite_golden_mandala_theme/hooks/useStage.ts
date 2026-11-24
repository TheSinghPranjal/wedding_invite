import { type RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '../lib/gsap';

export interface Approach { trigger: Element | null; start: string; end: string; scrub: number }
interface Opts {
  /** pin length, '+=N%' of the viewport */
  end?: string;
  pin?: boolean;
  scrub?: number;
  /** fraction of a viewport BEFORE the pin during which the timeline already plays, so a card never arrives empty */
  lead?: number;
  /** runs before the pin: scroll vars covering the approach (section top 85% -> top) */
  entrance?: (approach: Approach) => void;
}

/**
 * Scroll-driven stage: a pin (on `.gm-stage`) plus one scrubbed timeline that starts `lead` viewports early and ends
 * with the pin, and a depth-parallax pass for every `[data-depth]` layer. Skipped under prefers-reduced-motion
 * (content stays visible, static). Reverts on unmount.
 */
export function useStage(root: RefObject<HTMLElement | null>, build: (tl: gsap.core.Timeline) => void, { end = '+=170%', pin = true, scrub = 0.7, lead = 0.5, entrance }: Opts = {}) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const el = root.current;
        if (!el) return;
        const len = parseFloat(end.replace('+=', '')) || 170;
        if (pin) ScrollTrigger.create({ trigger: el, start: 'top top', end, pin: el.querySelector<HTMLElement>('.gm-stage'), anticipatePin: 1 });
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: el, start: lead ? `top ${Math.round(lead * 100)}%` : 'top top', end: `+=${len + lead * 100}%`, scrub },
        });
        build(tl);
        // hold: every reveal finishes by ~2/3 of the scroll, so the finished card rests on screen before moving on
        tl.to({}, { duration: tl.duration() * 0.45 });
        entrance?.({ trigger: el, start: 'top 85%', end: 'top top', scrub: 0.7 });
        gsap.utils.toArray<HTMLElement>('[data-depth]', el).forEach((layer) => {
          const d = Number(layer.dataset.depth);
          gsap.fromTo(layer, { yPercent: d * 5 }, { yPercent: -d * 5, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );
}
