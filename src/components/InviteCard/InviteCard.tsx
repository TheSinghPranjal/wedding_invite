import type { CSSProperties } from 'react';
import { fontPresets } from '../../cards/fonts';
import { photoUrl } from '../../cards/photos';
import { useInView } from '../../cards/useInView';
import type { CardDesign, CardDetails, CardStyleOverrides } from '../../cards/types';
import Frame from './art/Frame';
import Motif from './art/Motif';
import Particles from './art/Particles';
import { cardLayouts } from './layouts';
import './InviteCard.css';

interface Props {
  design: CardDesign;
  details: CardDetails;
  overrides?: CardStyleOverrides;
  /** Photo width requested from the CDN */
  photoWidth?: number;
  className?: string;
}

/**
 * A single animated wedding card. Pure presentation: the design decides the
 * look, `details` the words. Scales fluidly with its container width.
 */
export default function InviteCard({ design, details, overrides = {}, photoWidth = 600, className = '' }: Props) {
  const { ref, inView, seen } = useInView<HTMLElement>();

  const palette = overrides.palette ?? design.palette;
  const fonts = fontPresets[overrides.fonts ?? design.fonts];
  const particles = overrides.particles ?? design.particles;
  const Layout = cardLayouts[design.layout];

  const style = {
    '--c-bg1': palette.bg1,
    '--c-bg2': palette.bg2,
    '--c-ink': palette.ink,
    '--c-accent': palette.accent,
    '--c-muted': palette.muted,
    '--f-display': fonts.display,
    '--f-script': fonts.script,
    '--f-body': fonts.body,
  } as CSSProperties;

  const classes = [
    'ic', `ic--${design.layout}`, `ic-pat--${design.pattern}`,
    seen && 'is-revealed', !inView && 'is-paused', className,
  ].filter(Boolean).join(' ');

  return (
    <article ref={ref} className={classes} style={style} aria-label={`${design.name} wedding card for ${details.bride} and ${details.groom}`}>
      <div className="ic-bg" aria-hidden="true" />
      <Motif kind={design.motif} />
      <Particles kind={particles} />
      <Layout details={details} photo={design.photo && photoUrl(design.photo, photoWidth)} />
      <Frame kind={design.frame} />
      {design.shimmer && <div className="ic-shimmer" aria-hidden="true" />}
    </article>
  );
}
