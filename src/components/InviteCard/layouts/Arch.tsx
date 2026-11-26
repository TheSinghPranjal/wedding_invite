import { DateLine, Names, Rise, VenueLine, type LayoutProps } from './parts';

/** Text framed inside a jharokha-style arched window. */
export default function Arch({ details }: LayoutProps) {
  return (
    <div className="ic-body ic-body--center">
      <div className="ic-archwin">
        {details.blessing && <Rise step={0} className="ic-blessing">{details.blessing}</Rise>}
        <Rise step={1} className="ic-eyebrow">The wedding of</Rise>
        <Names details={details} step={2} />
        <DateLine details={details} step={3} />
        <VenueLine details={details} step={4} />
      </div>
    </div>
  );
}
