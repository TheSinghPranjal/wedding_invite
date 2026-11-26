import { dateParts, formatTime, initial } from '../../../cards/format';
import { Rise, type LayoutProps } from './parts';

/** Boarding-pass style ticket with a tear-off stub and barcode. */
export default function Ticket({ details }: LayoutProps) {
  const d = dateParts(details.date);
  return (
    <div className="ic-body ic-body--ticket">
      <Rise as="div" step={0} className="ic-ticket">
        <header><span>✈ Flight to Forever</span><span>Class: Family</span></header>
        <div className="ic-route">
          <div><small>From</small><b>{initial(details.bride)}</b><span>{details.bride}</span></div>
          <i className="ic-plane">✈</i>
          <div><small>To</small><b>{initial(details.groom)}</b><span>{details.groom}</span></div>
        </div>
        <dl>
          <div><dt>Date</dt><dd>{d ? `${d.day} ${d.monthShort}` : 'TBA'}</dd></div>
          <div><dt>Boarding</dt><dd>{formatTime(details.time) || 'TBA'}</dd></div>
          <div><dt>Gate</dt><dd>{details.city || 'TBA'}</dd></div>
        </dl>
        <footer className="ic-barcode" />
      </Rise>
      <Rise step={1} className="ic-small">{details.message}</Rise>
    </div>
  );
}
