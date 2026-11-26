import { dateParts, formatTime } from '../../../cards/format';
import { Names, Rise, type LayoutProps } from './parts';

/** Names plus the list of wedding functions. */
export default function Itinerary({ details }: LayoutProps) {
  return (
    <div className="ic-body ic-body--center">
      {details.blessing && <Rise step={0} className="ic-blessing">{details.blessing}</Rise>}
      <Rise step={1} className="ic-small">{details.hosts}</Rise>
      <Names details={details} step={2} stacked={false} />
      <ul className="ic-events">
        {details.events.map((e, i) => {
          const d = dateParts(e.date);
          const when = [d && `${d.day} ${d.monthShort}`, formatTime(e.time)].filter(Boolean).join(' · ');
          return (
            <Rise as="li" key={`${e.name}-${i}`} step={3 + i} className="ic-event">
              <b>{e.name}</b><span>{when || 'Date to follow'}</span>
            </Rise>
          );
        })}
      </ul>
    </div>
  );
}
