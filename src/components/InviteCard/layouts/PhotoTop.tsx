import { dateParts } from '../../../cards/format';
import { Names, Photo, Rise, VenueLine, type LayoutProps } from './parts';

/** Photograph in an arched window above the invitation text. */
export default function PhotoTop({ details, photo }: LayoutProps) {
  const d = dateParts(details.date);
  return (
    <div className="ic-body ic-body--photo-top">
      <Photo src={photo} className="ic-photo--arch ic-kenburns" />
      <Rise step={1} className="ic-eyebrow">Together with their families</Rise>
      <Names details={details} step={2} stacked={false} />
      {d && <Rise step={3} className="ic-dotted">{d.dotted}</Rise>}
      <VenueLine details={details} step={4} />
    </div>
  );
}
