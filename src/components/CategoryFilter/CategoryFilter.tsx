import './CategoryFilter.css';

interface Props<T extends string> {
  options: { value: T; label: string; count: number }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}

/** Horizontal chip filter (scrolls on small screens). */
export default function CategoryFilter<T extends string>({ options, value, onChange, label }: Props<T>) {
  return (
    <div className="cfilter" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label} <span>{o.count}</span>
        </button>
      ))}
    </div>
  );
}
