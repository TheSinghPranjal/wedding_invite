import type { CSSProperties } from 'react';
import { GoldOrnamentLayer, GoldenMandala, type MandalaKind, type OrnSpec } from '../art/Mandala';
import { useMedia } from '../hooks/useMedia';
import { A } from './common';

/** Fish-scale (or swirl) pattern filling the card. */
export const PatternBg = ({ id = 'gmScale', opacity = 1 }: { id?: string; opacity?: number }) => (
  <svg className="iv-pattern" style={{ opacity }} aria-hidden="true" focusable="false"><rect width="100%" height="100%" fill={`url(#${id})`} /></svg>
);

/**
 * Cropped mandala: outer box is free for the scene timeline (reveal / rise), the inner `data-mandala` wrapper is turned
 * by MandalaScrollController, and the SVG's own rings spin with CSS — three elements, three owners.
 */
export function CropMandala({ kind = 'lotus', w, style, deg = 50, speed = 0.6, className = '', color = 'var(--gold2)' }: { kind?: MandalaKind; w: number; style: CSSProperties; deg?: number; speed?: number; className?: string; color?: string }) {
  return (
    <A className={className} style={{ width: `${w}cqw`, height: `${w}cqw`, color, ...style }}>
      <div data-mandala={deg} className="iv-fit"><GoldenMandala kind={kind} speed={speed} className="iv-fit" /></div>
    </A>
  );
}

/**
 * Side-entering ornaments. Phones: the card fills the screen, so the layer lives inside the card (softer).
 * Wider screens: it lives on the stage around the card.
 */
export function SceneOrnaments({ specs, color = 'var(--gold2)', inBoard = false }: { specs: OrnSpec[]; color?: string; inBoard?: boolean }) {
  const small = useMedia('(max-width: 800px)');
  if (small !== inBoard) return null;
  return <GoldOrnamentLayer specs={inBoard ? specs.map((s) => ({ ...s, opacity: s.opacity * 0.55 })) : specs} color={color} />;
}
