import type { CSSProperties, ReactNode } from 'react';
import { dateParts, formatTime } from '../../../cards/format';
import type { CardDetails } from '../../../cards/types';

export interface LayoutProps {
  details: CardDetails;
  photo?: string;
}

/** Text line that rises in on reveal; `step` orders the stagger. */
export function Rise({ step, className = '', children, as: Tag = 'p' }: { step: number; className?: string; children: ReactNode; as?: 'p' | 'div' | 'h2' | 'h3' | 'li' }) {
  return <Tag className={`ic-rise ${className}`} style={{ '--i': step } as CSSProperties}>{children}</Tag>;
}

export function Names({ details, step, stacked = true }: { details: CardDetails; step: number; stacked?: boolean }) {
  return (
    <Rise as="h2" step={step} className={`ic-names${stacked ? ' ic-names--stacked' : ''}`}>
      <span>{details.bride || 'Bride'}</span>
      <em className="ic-amp">&amp;</em>
      <span>{details.groom || 'Groom'}</span>
    </Rise>
  );
}

export function DateLine({ details, step }: { details: CardDetails; step: number }) {
  const d = dateParts(details.date);
  if (!d) return null;
  return (
    <Rise as="div" step={step} className="ic-dateline">
      <span>{d.weekday}</span>
      <b>{d.day}</b>
      <span>{d.month} {d.year}</span>
    </Rise>
  );
}

export function VenueLine({ details, step }: { details: CardDetails; step: number }) {
  const time = formatTime(details.time);
  const place = [details.venue, details.city].filter(Boolean).join(', ');
  return (
    <Rise step={step} className="ic-venue">
      {time && <>{time}<br /></>}
      {place || 'Venue details to follow'}
    </Rise>
  );
}

export function Divider({ step }: { step: number }) {
  return <Rise as="div" step={step} className="ic-divider"><span /><i>❖</i><span /></Rise>;
}

export function Photo({ src, className = '' }: { src?: string; className?: string }) {
  if (!src) return null;
  return (
    <div className={`ic-photo ${className}`}>
      <img src={src} alt="" loading="lazy" decoding="async" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
    </div>
  );
}
