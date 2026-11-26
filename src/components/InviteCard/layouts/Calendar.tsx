import { dateParts, monthGrid, parseDay } from '../../../cards/format';
import { Names, Rise, type LayoutProps } from './parts';

const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** Save-the-date with a month calendar and the day circled. */
export default function Calendar({ details }: LayoutProps) {
  const d = dateParts(details.date);
  const day = parseDay(details.date)?.getDate();
  return (
    <div className="ic-body ic-body--center">
      <Rise step={0} className="ic-eyebrow">Save the date</Rise>
      <Names details={details} step={1} stacked={false} />
      {d && (
        <Rise as="div" step={2} className="ic-calendar">
          <header>{d.month} {d.year}</header>
          <div className="ic-calendar__grid">
            {WEEK.map((w, i) => <b key={i}>{w}</b>)}
            {monthGrid(details.date).flat().map((n, i) => (
              <span key={i} className={n === day ? 'is-day' : undefined}>{n ?? ''}</span>
            ))}
          </div>
        </Rise>
      )}
      <Rise step={3} className="ic-small">Formal invitation to follow</Rise>
    </div>
  );
}
