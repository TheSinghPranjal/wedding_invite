import { dateParts } from '../../../cards/format';
import { Photo, Rise, type LayoutProps } from './parts';

/** Newspaper front page announcing the wedding. */
export default function Editorial({ details, photo }: LayoutProps) {
  const d = dateParts(details.date);
  const place = [details.venue, details.city].filter(Boolean).join(', ') || 'Venue to be announced';
  return (
    <div className="ic-body ic-body--paper">
      <Rise as="div" step={0} className="ic-masthead">
        <small>Vol. I · Special Edition</small>
        <strong>The Shaadi Times</strong>
        <small>{d ? d.long : 'Date to be announced'}</small>
      </Rise>
      <Rise as="h3" step={1} className="ic-headline">{details.bride || 'Bride'} &amp; {details.groom || 'Groom'} to tie the knot!</Rise>
      <Photo src={photo} className="ic-photo--news" />
      <Rise as="div" step={2} className="ic-columns">
        <p><b>Breaking:</b> {details.hosts} {details.message}.</p>
        <p><b>Where:</b> {place}<br /><b>When:</b> {d ? `${d.day} ${d.month}` : 'Soon'}</p>
      </Rise>
    </div>
  );
}
