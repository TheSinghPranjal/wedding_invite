import type { CardDetails, CardEvent } from '../../../cards/types';

interface Props {
  details: CardDetails;
  onChange: (patch: Partial<CardDetails>) => void;
}

const MAX_EVENTS = 5;

function Field({ label, value, onChange, type = 'text', wide = false }: { label: string; value: string; onChange: (v: string) => void; type?: string; wide?: boolean }) {
  return (
    <label className={`sfield${wide ? ' sfield--wide' : ''}`}>
      <span>{label}</span>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

/** Every word on the card. Changes save automatically. */
export default function DetailsForm({ details, onChange }: Props) {
  const setEvent = (i: number, patch: Partial<CardEvent>) =>
    onChange({ events: details.events.map((e, j) => (j === i ? { ...e, ...patch } : e)) });
  const addEvent = () => onChange({ events: [...details.events, { name: 'New function', date: details.date, time: '' }] });
  const removeEvent = (i: number) => onChange({ events: details.events.filter((_, j) => j !== i) });

  return (
    <div className="sform">
      <fieldset>
        <legend>The couple</legend>
        <Field label="Bride" value={details.bride} onChange={(bride) => onChange({ bride })} />
        <Field label="Groom" value={details.groom} onChange={(groom) => onChange({ groom })} />
      </fieldset>

      <fieldset>
        <legend>When &amp; where</legend>
        <Field label="Wedding date" type="date" value={details.date} onChange={(date) => onChange({ date })} />
        <Field label="Time" type="time" value={details.time} onChange={(time) => onChange({ time })} />
        <Field label="Venue" value={details.venue} onChange={(venue) => onChange({ venue })} />
        <Field label="City" value={details.city} onChange={(city) => onChange({ city })} />
      </fieldset>

      <fieldset>
        <legend>Wording</legend>
        <Field wide label="Blessing" value={details.blessing} onChange={(blessing) => onChange({ blessing })} />
        <Field wide label="Hosted by" value={details.hosts} onChange={(hosts) => onChange({ hosts })} />
        <Field wide label="Invitation line" value={details.message} onChange={(message) => onChange({ message })} />
      </fieldset>

      <fieldset>
        <legend>Functions <small>(shown on itinerary cards)</small></legend>
        {details.events.map((e, i) => (
          <div className="sevent" key={i}>
            <input aria-label={`Function ${i + 1} name`} value={e.name} onChange={(ev) => setEvent(i, { name: ev.target.value })} />
            <input aria-label={`${e.name} date`} type="date" value={e.date} onChange={(ev) => setEvent(i, { date: ev.target.value })} />
            <input aria-label={`${e.name} time`} type="time" value={e.time} onChange={(ev) => setEvent(i, { time: ev.target.value })} />
            <button type="button" className="sicon" aria-label={`Remove ${e.name}`} onClick={() => removeEvent(i)}>×</button>
          </div>
        ))}
        {details.events.length < MAX_EVENTS && <button type="button" className="slink" onClick={addEvent}>+ Add function</button>}
      </fieldset>
    </div>
  );
}
