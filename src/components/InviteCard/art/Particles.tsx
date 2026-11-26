import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import type { CardParticles } from '../../../cards/types';

const COUNT: Record<CardParticles, number> = { none: 0, petals: 12, sparkles: 16, stars: 22, confetti: 18, hearts: 10, marigold: 12, lanterns: 7 };
const CONFETTI = ['#f28c1b', '#e2456d', '#3c9b7a', '#4f7fc0', '#f6c445'];

/** Deterministic pseudo-random so every render of a card looks the same. */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/** Ambient animated layer: falling petals, twinkling stars, rising lanterns... */
export default function Particles({ kind }: { kind: CardParticles }) {
  const items = useMemo(
    () => Array.from({ length: COUNT[kind] }, (_, i) => ({
      left: `${rand(i + 1) * 100}%`,
      top: `${rand(i + 50) * 100}%`,
      size: 0.6 + rand(i + 99) * 0.8,
      delay: `${-rand(i + 7) * 12}s`,
      duration: `${8 + rand(i + 13) * 8}s`,
      color: CONFETTI[i % CONFETTI.length],
    })),
    [kind],
  );
  if (!items.length) return null;
  return (
    <div className={`ic-particles ic-particles--${kind}`} aria-hidden="true">
      {items.map((p, i) => (
        <i
          key={i}
          style={{ left: p.left, top: p.top, animationDelay: p.delay, animationDuration: p.duration, '--s': p.size, '--pc': p.color } as CSSProperties}
        />
      ))}
    </div>
  );
}
