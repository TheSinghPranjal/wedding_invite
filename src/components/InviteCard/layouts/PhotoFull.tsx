import { dateParts } from '../../../cards/format';
import { Names, Photo, Rise, VenueLine, type LayoutProps } from './parts';

/** Full-bleed photograph with the text set over a soft gradient. */
export default function PhotoFull({ details, photo }: LayoutProps) {
  const d = dateParts(details.date);
  return (
    <>
      <Photo src={photo} className="ic-photo--bleed ic-kenburns" />
      <div className="ic-body ic-body--bottom">
        <Rise step={0} className="ic-eyebrow">Save our date</Rise>
        <Names details={details} step={1} stacked={false} />
        {d && <Rise step={2} className="ic-dotted">{d.dotted}</Rise>}
        <VenueLine details={details} step={3} />
      </div>
    </>
  );
}
