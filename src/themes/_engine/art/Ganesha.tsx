import type { CSSProperties } from 'react';

type P = { className?: string; style?: CSSProperties; stroke?: string };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const EAR = [
  'M76 82C50 68 20 80 20 108C20 134 40 152 63 147C71 145 77 137 80 128',
  'M72 92C54 85 34 93 34 110C34 127 49 137 64 134',
  'M44 108c0-9 12-11 15-3c2 7-6 11-9 6',
  'M30 122c6 4 10 4 14 0M38 132c5 3 9 2 12-2',
  'M52 92c-6 2-10 6-10 12',
];
const EYE = 'M84 105q6-5 12 0q-6 4-12 0';

/** Detailed Lord Ganesha in fine antique-gold line art: tiered crown, patterned ears, blessing hand, curled trunk, sunburst halo.
 *  Every stroke has class iv-draw so scenes can reveal it with DrawSVG. viewBox 200x225. */
export function GaneshaLine({ className, style, stroke = 'url(#ivGold)' }: P) {
  return (
    <svg viewBox="0 0 200 225" className={className} style={style} fill="none" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <g className="iv-halo">
        <circle className="iv-draw" cx="100" cy="112" r="90" strokeDasharray="1 5" />
        {range(60).map((i) => { const a = (i / 60) * Math.PI * 2; const r0 = i % 2 ? 94 : 96, r1 = i % 2 ? 99 : 106; return <path key={i} d={`M${100 + Math.cos(a) * r0} ${112 + Math.sin(a) * r0}L${100 + Math.cos(a) * r1} ${112 + Math.sin(a) * r1}`} strokeWidth=".8" opacity=".75" />; })}
      </g>
      {/* crown */}
      <path className="iv-draw" d="M100 10l-4 8h8z" /><circle className="iv-draw" cx="100" cy="22" r="3" />
      <path className="iv-draw" d="M87 40C87 29 113 29 113 40Z" /><path className="iv-draw" d="M94 36c2-4 10-4 12 0" />
      <path className="iv-draw" d="M80 54C82 42 118 42 120 54" /><path className="iv-draw" d="M78 54H122V60H78Z" />
      <path className="iv-draw" d="M92 60C92 52 100 47 100 47C100 47 108 52 108 60M84 60C84 55 90 52 92 54M116 60C116 55 110 52 108 54" />
      <path className="iv-draw" d="M74 70C80 64 120 64 126 70V76H74Z" />{range(9).map((i) => <circle key={i} cx={78 + i * 5.5} cy="73" r="1" />)}
      {/* forehead + cheeks */}
      <path className="iv-draw" d="M76 78C72 92 74 106 81 116C84 124 89 129 93 130" /><path className="iv-draw" d="M124 78C128 92 126 106 119 116C116 124 111 129 107 130" />
      {/* tilak, eyes */}
      <path className="iv-draw" d="M95 84q5 9 10 0M100 90v7" /><circle cx="100" cy="100" r="1.4" />
      <path className="iv-draw" d={EYE} /><path className="iv-draw" d={EYE} transform="translate(200 0) scale(-1 1)" />
      {/* ears */}
      {EAR.map((d, i) => <path key={i} className="iv-draw" d={d} />)}
      <g transform="translate(200 0) scale(-1 1)">{EAR.map((d, i) => <path key={i} className="iv-draw" d={d} />)}</g>
      {/* trunk */}
      <path className="iv-draw" d="M93 117C90 140 94 160 104 172C112 182 128 181 131 169C133 159 122 154 116 160C112 165 116 171 121 168" />
      <path className="iv-draw" d="M108 117C108 136 110 150 117 158" />
      <path className="iv-draw" d="M93 130q8 3 15 0M95 142q7 3 14-1M99 154q6 3 12-2" strokeWidth="1.1" />
      <path className="iv-draw" d="M114 124q9 3 11 13" />
      {/* blessing hand */}
      <path className="iv-draw" d="M47 188V152Q47 146 52 146Q56 146 56 152V148Q56 142 61 142Q66 142 66 148V150Q66 145 71 146Q75 147 75 153V178C75 188 69 193 61 193C53 193 47 191 47 188Z" />
      <path className="iv-draw" d="M56 152V166M66 150V166M47 172C41 167 36 169 38 174C42 180 47 183 47 186" />
      <circle className="iv-draw" cx="61" cy="174" r="3.4" /><path className="iv-draw" d="M58 174h6M61 171v6" strokeWidth=".9" />
      {/* necklace & lower ornament */}
      <path className="iv-draw" d="M80 136C86 150 96 156 100 157M120 136C118 144 116 148 113 150" />
      <path className="iv-draw" d="M66 200Q100 218 134 200M76 208Q100 222 124 208" />
      {range(7).map((i) => <circle key={i} cx={82 + i * 6} cy={212 + Math.sin((i / 6) * Math.PI) * 5} r="1.3" fill="currentColor" />)}
      <path className="iv-draw" d="M100 196l-5 8 5 8 5-8z" />
    </svg>
  );
}

/** Compact stylised Ganesha (filled crown + swirl trunk), as in the sacred card. viewBox 120x130. */
export function GaneshaMark({ className, style, stroke = 'url(#ivGold)' }: P) {
  return (
    <svg viewBox="0 0 120 130" className={className} style={style} fill="none" stroke={stroke} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path className="iv-draw" d="M60 4l-5 9h10z" strokeWidth="2.6" />
      <path className="iv-draw" d="M42 34C42 20 52 14 60 13C68 14 78 20 78 34" strokeWidth="3" />
      <path className="iv-draw" d="M46 28c4 3 6 2 6-3M74 28c-4 3-6 2-6-3M54 22c3 4 9 4 12 0" strokeWidth="2" />
      <path className="iv-draw" d="M38 36H82" strokeWidth="4" />
      <path className="iv-draw" d="M78 38C88 50 88 70 76 80" strokeWidth="4" />
      <path className="iv-draw" d="M44 40C24 36 10 48 14 62C18 72 30 72 36 64" strokeWidth="4.4" />
      <path className="iv-draw" d="M62 46q5 4 10 0" strokeWidth="2.4" />
      <path className="iv-draw" d="M48 42C44 62 46 80 56 92C66 104 84 102 86 90C88 80 76 76 70 84C66 90 72 96 76 92" strokeWidth="5" />
      <path className="iv-draw" d="M22 84C30 100 46 112 64 116C82 118 100 110 108 96C112 88 104 84 100 90" strokeWidth="3" />
      <path className="iv-draw" d="M30 98c-8 2-12 10-6 14M96 104c6 6 4 14-2 16M44 112c-2 6 2 10 8 10" strokeWidth="2.2" />
    </svg>
  );
}

/** Om glyph in gold foil text (keeps the real Devanagari character). */
export const Om = ({ size = '7cqw', color = 'var(--gold2)', className = '' }: { size?: string; color?: string; className?: string }) => (
  <span className={`iv-om ${className}`} lang="sa" style={{ fontSize: size, color }} aria-label="Om">ॐ</span>
);
