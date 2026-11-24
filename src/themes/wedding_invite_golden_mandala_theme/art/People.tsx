import type { CSSProperties } from 'react';

type P = { className?: string; style?: CSSProperties };
const SKIN = '#E4B28E', SKIN_D = '#C98F6C', HAIR = '#2A1A14';
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export interface CouplePalette { coat: string; coatTrim: string; pants: string; turban?: string; stole?: string; skirt: string; blouse: string; dupatta: string; trim: string }

/** Consistent outfits per scene / event. Faces stay unpainted (faceless illustration style). */
export const couplePalettes: Record<string, CouplePalette> = {
  wedding: { coat: '#F5EEDF', coatTrim: '#C6A052', pants: '#F5EEDF', turban: '#7A1430', stole: '#6E0F2A', skirt: '#C3303A', blouse: '#C3303A', dupatta: '#B1232F', trim: '#E8B84A' },
  welcome: { coat: '#6E1430', coatTrim: '#C6A052', pants: '#EADBC0', skirt: '#7E1A30', blouse: '#7E1A30', dupatta: '#94263C', trim: '#E2BC74' },
  champagne: { coat: '#F1E2C4', coatTrim: '#C8A15A', pants: '#F1E2C4', skirt: '#EFD7AE', blouse: '#EFD7AE', dupatta: '#F7EAD0', trim: '#C8A15A' },
  haldi: { coat: '#F7D54A', coatTrim: '#E39A12', pants: '#FFF2C4', turban: '#EE9B24', skirt: '#F2B82C', blouse: '#F2B82C', dupatta: '#FBE48A', trim: '#D46A1A' },
  mehendi: { coat: '#EEEBDA', coatTrim: '#8C9876', pants: '#EEEBDA', turban: '#8C9876', stole: '#A7B28F', skirt: '#7F8E68', blouse: '#7F8E68', dupatta: '#C9D2B4', trim: '#DEA52F' },
  sangeet: { coat: '#790B32', coatTrim: '#DEA52F', pants: '#F3E4C4', turban: '#C6A052', skirt: '#DDA9AE', blouse: '#DDA9AE', dupatta: '#F0D5D5', trim: '#C6A052' },
  engagement: { coat: '#F5EEDF', coatTrim: '#C6A052', pants: '#F5EEDF', turban: '#DDA9AE', stole: '#F0D5D5', skirt: '#F0D5D5', blouse: '#E6B9BD', dupatta: '#F9E8E6', trim: '#C6A052' },
  reception: { coat: '#4A1024', coatTrim: '#DEA52F', pants: '#F3E4C4', skirt: '#EAD2A8', blouse: '#EAD2A8', dupatta: '#F6E7C8', trim: '#C6A052' },
};

/** Faceless Indian bride (right) and groom (left) standing together, arms linked. viewBox 300x460. */
export function Couple({ className, style, palette = 'wedding' }: P & { palette?: keyof typeof couplePalettes | string }) {
  const c = couplePalettes[palette] ?? couplePalettes.wedding;
  return (
    <svg viewBox="0 0 300 460" className={className} style={style} aria-hidden="true" focusable="false">
      <ellipse cx="160" cy="452" rx="130" ry="7" fill="#000" opacity=".08" />
      {/* ---- groom ---- */}
      <path d="M80 330L76 452H94L102 356L110 452H128L124 330Z" fill={c.pants} stroke="#00000014" />
      <path d="M70 450h26v6H68ZM106 450h26v6h-28Z" fill="#7A3B22" />
      <path d="M58 152C58 130 142 130 142 152L152 364H48Z" fill={c.coat} />
      <path d="M48 364H152" stroke={c.coatTrim} strokeWidth="3" />
      <path d="M100 136V364" stroke={c.coatTrim} strokeWidth="1.4" />
      {range(7).map((i) => <circle key={i} cx="100" cy={150 + i * 16} r="2.3" fill={c.coatTrim} />)}
      <path d="M86 136h28v10H86Z" fill={c.coat} stroke={c.coatTrim} strokeWidth="1.4" />
      <path d="M120 176h12v8h-12Z" fill={c.stole ?? c.coatTrim} />
      {c.stole && (
        <g>
          <path d="M62 146L52 382H74L80 158Z" fill={c.stole} /><path d="M138 146L148 382H126L120 158Z" fill={c.stole} />
          <path d="M52 382H74M126 382H148M58 146L50 380M142 146L150 380" stroke={c.trim} strokeWidth="2" />
          {range(4).map((i) => <path key={i} d={`M${55 + i * 5} 382v14M${129 + i * 5} 382v14`} stroke={c.stole} strokeWidth="2.6" />)}
        </g>
      )}
      {/* sleeves + clasped hands */}
      <path d="M60 154C50 200 54 236 72 252L88 242C76 226 74 196 80 166Z" fill={c.coat} stroke="#00000010" />
      <path d="M140 154C150 200 150 236 132 252L116 242C126 226 128 196 120 166Z" fill={c.coat} stroke="#00000010" />
      <ellipse cx="100" cy="248" rx="16" ry="10" fill={SKIN} />
      {/* head */}
      <rect x="91" y="112" width="18" height="24" fill={SKIN_D} />
      <ellipse cx="100" cy="98" rx="21" ry="26" fill={SKIN} />
      {c.turban ? (
        <g>
          <path d="M76 96C70 60 130 58 124 96C114 84 86 84 76 96Z" fill={c.turban} />
          <path d="M78 88C90 78 112 76 122 86M80 80C92 70 110 70 120 78" stroke="#00000022" strokeWidth="1.6" fill="none" />
          <circle cx="112" cy="76" r="4" fill={c.trim} /><path d="M112 72C116 58 124 52 128 50C124 58 120 66 114 74Z" fill={c.trim} />
          <path d="M84 96C86 112 92 118 100 118" stroke={HAIR} strokeWidth="3" fill="none" />
        </g>
      ) : (
        <path d="M78 96C72 66 128 62 122 92C118 80 92 76 80 98Z" fill={HAIR} />
      )}
      {/* ---- bride ---- */}
      <path d="M170 268C152 340 136 410 126 456H288C278 410 260 340 242 268Z" fill={c.skirt} />
      <path d="M128 446H286L288 456H126Z" fill={c.trim} opacity=".9" />
      {range(26).map((i) => <circle key={i} cx={150 + ((i * 37) % 120)} cy={300 + ((i * 53) % 140)} r="1.8" fill={c.trim} opacity=".65" />)}
      <path d="M178 172C178 158 228 158 228 172L224 274H182Z" fill={c.blouse} />
      <path d="M180 264H226V276H180Z" fill={c.trim} opacity=".8" />
      <rect x="194" y="128" width="16" height="22" fill={SKIN_D} />
      <ellipse cx="202" cy="114" rx="19" ry="24" fill={SKIN} />
      <path d="M184 112C180 88 224 84 222 112C218 98 190 98 184 112Z" fill={HAIR} />
      <path d="M186 160C192 172 212 172 218 160" stroke={c.trim} strokeWidth="3" fill="none" /><circle cx="202" cy="172" r="3.4" fill={c.trim} />
      <circle cx="186" cy="124" r="2.2" fill={c.trim} />
      {/* dupatta: over the head and down the back, plus front drape */}
      <path d="M180 100C178 70 226 66 228 100L242 180C254 260 260 360 266 450L244 452C238 360 228 270 216 200Z" fill={c.dupatta} opacity=".92" />
      <path d="M180 100C178 70 226 66 228 100M242 180C254 260 260 360 266 450" stroke={c.trim} strokeWidth="2" fill="none" />
      <path d="M178 182C198 198 216 216 232 252L224 264C206 232 190 216 172 202Z" fill={c.dupatta} opacity=".9" />
      {/* linked arms */}
      <path d="M182 178C168 200 156 214 140 226L146 238C164 228 180 214 190 196Z" fill={c.blouse} />
      <circle cx="140" cy="234" r="7" fill={SKIN} />
      {range(4).map((i) => <path key={i} d={`M${148 + i * 2.6} ${226 - i * 2}v10`} stroke={c.trim === '#E8B84A' ? '#C3303A' : c.trim} strokeWidth="1.6" />)}
    </svg>
  );
}
