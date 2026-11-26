import { dateParts } from '../../../cards/format';
import { Photo, Rise, VenueLine, type LayoutProps } from './parts';

/** Taped polaroid snapshot with a handwritten caption. */
export default function Polaroid({ details, photo }: LayoutProps) {
  const d = dateParts(details.date);
  return (
    <div className="ic-body ic-body--center">
      <Rise as="div" step={0} className="ic-polaroid">
        <span className="ic-tape" />
        <Photo src={photo} />
        <p>{details.bride} &amp; {details.groom}</p>
      </Rise>
      <Rise step={1} className="ic-eyebrow">are getting married!</Rise>
      {d && <Rise step={2} className="ic-dotted">{d.dotted}</Rise>}
      <VenueLine details={details} step={3} />
    </div>
  );
}
