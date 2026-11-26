import { initial } from '../../../cards/format';
import { DateLine, Names, Rise, VenueLine, type LayoutProps } from './parts';

/** Initials in a crest, names and date beneath. */
export default function Monogram({ details }: LayoutProps) {
  return (
    <div className="ic-body ic-body--center">
      <Rise as="div" step={0} className="ic-crest">
        <span>{initial(details.bride)}</span><i /><span>{initial(details.groom)}</span>
      </Rise>
      <Rise step={1} className="ic-small">{details.message}</Rise>
      <Names details={details} step={2} stacked={false} />
      <DateLine details={details} step={3} />
      <VenueLine details={details} step={4} />
    </div>
  );
}
