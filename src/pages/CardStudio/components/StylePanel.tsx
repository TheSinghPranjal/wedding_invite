import { fontPresets } from '../../../cards/fonts';
import { palettes } from '../../../cards/palettes';
import type { CardParticles, CardPalette, CardStyleOverrides, FontPreset } from '../../../cards/types';

interface Props {
  palette: CardPalette;
  fonts: FontPreset;
  particles: CardParticles;
  onChange: (patch: CardStyleOverrides) => void;
}

const EFFECTS: { value: CardParticles; label: string }[] = [
  { value: 'none', label: 'None' }, { value: 'petals', label: 'Petals' }, { value: 'sparkles', label: 'Sparkles' },
  { value: 'stars', label: 'Stars' }, { value: 'marigold', label: 'Marigold' }, { value: 'hearts', label: 'Hearts' },
  { value: 'confetti', label: 'Confetti' }, { value: 'lanterns', label: 'Lanterns' },
];

const paletteEntries = Object.entries(palettes);

/** Colour, typography and animation choices for the current design. */
export default function StylePanel({ palette, fonts, particles, onChange }: Props) {
  return (
    <div className="sform">
      <fieldset>
        <legend>Colours</legend>
        <div className="sswatches">
          {paletteEntries.map(([name, p]) => (
            <button
              key={name}
              type="button"
              className="sswatch"
              aria-label={name}
              aria-pressed={p.bg1 === palette.bg1 && p.accent === palette.accent}
              style={{ background: `linear-gradient(135deg, ${p.bg1} 50%, ${p.accent} 50%)` }}
              onClick={() => onChange({ palette: p })}
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Typography</legend>
        <div className="schips">
          {(Object.keys(fontPresets) as FontPreset[]).map((key) => (
            <button key={key} type="button" aria-pressed={key === fonts} style={{ fontFamily: fontPresets[key].script }} onClick={() => onChange({ fonts: key })}>
              {fontPresets[key].label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Animation</legend>
        <div className="schips">
          {EFFECTS.map((e) => (
            <button key={e.value} type="button" aria-pressed={e.value === particles} onClick={() => onChange({ particles: e.value })}>{e.label}</button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
