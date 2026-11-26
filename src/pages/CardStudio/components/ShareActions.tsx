import { useState } from 'react';
import { dateParts } from '../../../cards/format';
import type { CardDetails } from '../../../cards/types';

/** Print / save as PDF, share the link, or copy a WhatsApp message. */
export default function ShareActions({ details }: { details: CardDetails }) {
  const [note, setNote] = useState('');

  const flash = (text: string) => { setNote(text); setTimeout(() => setNote(''), 2500); };

  const message = () => {
    const d = dateParts(details.date);
    const place = [details.venue, details.city].filter(Boolean).join(', ');
    return [
      `${details.bride} & ${details.groom} are getting married!`,
      d && `📅 ${d.long}`,
      place && `📍 ${place}`,
      `💌 ${window.location.href}`,
    ].filter(Boolean).join('\n');
  };

  const share = async () => {
    const text = message();
    if (navigator.share) {
      try { await navigator.share({ title: `${details.bride} & ${details.groom}`, text }); } catch { /* dismissed */ }
      return;
    }
    await navigator.clipboard?.writeText(text);
    flash('Invitation text copied');
  };

  const whatsapp = () => window.open(`https://wa.me/?text=${encodeURIComponent(message())}`, '_blank', 'noopener');

  return (
    <div className="sactions">
      <button type="button" className="btn btn--maroon" onClick={() => window.print()}>Download / Print</button>
      <button type="button" className="btn btn--ghost" onClick={whatsapp}>WhatsApp</button>
      <button type="button" className="btn btn--ghost" onClick={share}>Share</button>
      <p className="sactions__note" role="status">{note}</p>
    </div>
  );
}
