import { DateLine, Divider, Names, Rise, VenueLine, type LayoutProps } from './parts';

/** Centred, traditional stack: blessing, hosts, names, date, venue. */
export default function Classic({ details }: LayoutProps) {
  return (
    <div className="ic-body ic-body--center">
      {details.blessing && <Rise step={0} className="ic-blessing">{details.blessing}</Rise>}
      <Rise step={1} className="ic-small">{details.hosts}</Rise>
      <Rise step={2} className="ic-small">{details.message}</Rise>
      <Names details={details} step={3} />
      <Divider step={4} />
      <DateLine details={details} step={5} />
      <VenueLine details={details} step={6} />
    </div>
  );
}
