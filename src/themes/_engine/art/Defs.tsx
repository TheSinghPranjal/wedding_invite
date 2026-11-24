/**
 * Shared gradients / patterns for the engine. Colours read the theme's CSS custom properties (set on the theme root),
 * so one set of ids (ivGold, ivPat-scale …) re-skins itself for every theme. Render once per page.
 */
const st = (c: string, o?: number) => ({ stopColor: c, ...(o !== undefined ? { stopOpacity: o } : {}) });
const mix = (v: string, with_: string, pct: number) => `color-mix(in srgb, var(${v}), ${with_} ${pct}%)`;

export default function Defs() {
  const lin = (id: string, stops: [number, string][], v = false) => (
    <linearGradient id={id} x1="0" y1="0" x2={v ? 0 : 1} y2="1">{stops.map(([o, c]) => <stop key={o} offset={o} style={st(c)} />)}</linearGradient>
  );
  const rad = (id: string, stops: [number, string, number?][]) => <radialGradient id={id}>{stops.map(([o, c, op]) => <stop key={o} offset={o} style={st(c, op)} />)}</radialGradient>;
  const line = 'var(--gold2)';
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {lin('ivGold', [[0, 'var(--gold1)'], [0.5, 'var(--gold2)'], [1, 'var(--gold3)']])}
        {lin('ivGoldV', [[0, 'var(--gold1)'], [0.5, 'var(--gold2)'], [1, 'var(--gold3)']], true)}
        {lin('ivFoil', [[0, mix('--gold1', 'white', 30)], [0.5, 'var(--gold2)'], [1, 'var(--gold3)']])}
        {lin('ivMetal', [[0, mix('--gold1', 'white', 45)], [0.5, 'var(--gold2)'], [1, mix('--gold3', 'black', 20)]], true)}
        {lin('ivFeature', [[0, mix('--feature', 'white', 12)], [0.55, 'var(--feature)'], [1, mix('--feature', 'black', 30)]], true)}
        {lin('ivLeaf', [[0, mix('--leaf', 'white', 18)], [1, mix('--leaf', 'black', 30)]])}
        {lin('ivLeafD', [[0, 'var(--leaf)'], [1, mix('--leaf', 'black', 45)]])}
        {lin('ivLeafL', [[0, mix('--leaf', 'white', 45)], [1, mix('--leaf', 'white', 10)]])}
        {lin('ivDrape', [[0, mix('--paper', 'white', 40)], [0.5, 'var(--paper2)'], [1, mix('--paper2', 'black', 10)]])}
        {lin('ivDrapeD', [[0, mix('--paper2', 'black', 8)], [1, mix('--paper2', 'black', 22)]])}
        {lin('ivSaffron', [[0, mix('--feature', 'white', 20)], [0.5, 'var(--feature)'], [1, mix('--feature', 'black', 12)]], true)}
        {lin('ivPink', [[0, mix('--bloom', 'white', 30)], [1, 'var(--bloom)']])}
        {lin('ivFloor', [[0, mix('--paper2', 'black', 10)], [1, mix('--paper2', 'black', 25)]], true)}
        {rad('ivBloom', [[0, '#FFFFFF'], [0.6, '#F4F1E6'], [1, '#D9D6C4']])}
        {rad('ivRose', [[0, mix('--bloom', 'white', 70)], [0.6, mix('--bloom', 'white', 35)], [1, 'var(--bloom)']])}
        {rad('ivMari', [[0, '#FFE08A'], [0.6, '#F4B63C'], [1, '#D98A2A']])}{rad('ivMariO', [[0, '#FFC870'], [0.6, '#EE8E22'], [1, '#C8621A']])}
        {rad('ivGlow', [[0, '#FFF6CF', 1], [0.35, '#FFD76A', 0.75], [1, '#F5B841', 0]])}
        {rad('ivFlame', [[0, '#FFFBEA'], [0.45, '#FFE39A'], [1, '#E7A93C']])}
        {rad('ivMoon', [[0, '#FFFFFF'], [0.7, '#F1EEDF'], [1, '#D9D3BC']])}
        {/* ---- patterns ---- */}
        <pattern id="ivPat-scale" width="36" height="18" patternUnits="userSpaceOnUse">
          <g fill="none" style={{ stroke: line }} strokeWidth="1" opacity=".35">{[0, 1, 2].map((k) => <path key={k} d={`M${-18 + k * 18} 18A18 18 0 0 1 ${k * 18 + 18} 18M${-12 + k * 18} 18A12 12 0 0 1 ${k * 18 + 12} 18M${-6 + k * 18} 18A6 6 0 0 1 ${k * 18 + 6} 18`} />)}</g>
        </pattern>
        <pattern id="ivPat-lattice" width="60" height="60" patternUnits="userSpaceOnUse">
          <g fill="none" style={{ stroke: line }} strokeWidth=".9" opacity=".35"><path d="M0 0L60 60M60 0L0 60" /><circle cx="30" cy="30" r="9" /><circle cx="0" cy="0" r="9" /><circle cx="60" cy="0" r="9" /><circle cx="0" cy="60" r="9" /><circle cx="60" cy="60" r="9" /></g>
        </pattern>
        <pattern id="ivPat-swirl" width="160" height="120" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity=".7"><path d="M10 60C30 20 70 20 80 50C88 74 60 84 52 66C46 52 64 46 68 58" /><path d="M90 110C110 80 150 84 150 110" /><path d="M100 20C120 0 150 10 150 30C150 46 130 48 128 36" /></g>
          <g fill="none" style={{ stroke: line }} strokeWidth="1.1" opacity=".28"><path d="M12 63C32 23 72 23 82 53C90 77 62 87 54 69" /><path d="M92 113C112 83 152 87 152 113" /><path d="M102 23C122 3 152 13 152 33" /></g>
        </pattern>
        <pattern id="ivPat-dots" width="22" height="22" patternUnits="userSpaceOnUse"><g style={{ fill: line }} opacity=".3"><circle cx="5" cy="5" r="1.4" /><circle cx="16" cy="16" r="1.4" /></g></pattern>
        <pattern id="ivPat-paisley" width="70" height="70" patternUnits="userSpaceOnUse">
          <g fill="none" style={{ stroke: line }} strokeWidth="1" opacity=".3"><path d="M20 40C34 40 38 22 26 14C18 9 8 16 12 24C15 30 22 27 20 22M12 24C2 32 6 44 20 40Z" /><path d="M55 10l3 5-3 5-3-5Z" /><path d="M50 60C64 60 68 46 58 40C52 36 44 42 48 48" /></g>
        </pattern>
        <pattern id="ivPat-stripes" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M12 0V24" style={{ stroke: line }} strokeWidth="1" opacity=".28" /><circle cx="12" cy="12" r="2" style={{ fill: line }} opacity=".3" /></pattern>
        <pattern id="ivPat-brocade" width="48" height="56" patternUnits="userSpaceOnUse">
          <g style={{ fill: line }} opacity=".3"><path d="M24 6C30 14 30 22 24 28C18 22 18 14 24 6Z" /><path d="M24 28c6 2 10 8 8 14c-6-2-8-6-8-14ZM24 28c-6 2-10 8-8 14c6-2 8-6 8-14Z" /><circle cx="0" cy="0" r="2.4" /><circle cx="48" cy="0" r="2.4" /><circle cx="0" cy="56" r="2.4" /><circle cx="48" cy="56" r="2.4" /></g>
        </pattern>
        <pattern id="ivPat-deco" width="60" height="30" patternUnits="userSpaceOnUse">
          <g fill="none" style={{ stroke: line }} strokeWidth=".9" opacity=".35">{[0, 1, 2].map((k) => <path key={k} d={`M${-30 + k * 30} 30A30 30 0 0 1 ${k * 30 + 30} 30`} />)}{[0, 1, 2, 3, 4].map((k) => <path key={`r${k}`} d={`M30 30L${30 + Math.cos(Math.PI + (k + 1) * Math.PI / 6) * 30} ${30 + Math.sin(Math.PI + (k + 1) * Math.PI / 6) * 30}`} />)}</g>
        </pattern>
        <pattern id="ivPat-kolam" width="40" height="40" patternUnits="userSpaceOnUse">
          <g fill="none" style={{ stroke: line }} strokeWidth="1" opacity=".32"><path d="M20 4C28 12 28 28 20 36C12 28 12 12 20 4ZM4 20C12 12 28 12 36 20C28 28 12 28 4 20Z" /></g><g style={{ fill: line }} opacity=".35"><circle cx="20" cy="20" r="1.6" /><circle cx="0" cy="0" r="1.6" /><circle cx="40" cy="40" r="1.6" /><circle cx="40" cy="0" r="1.6" /><circle cx="0" cy="40" r="1.6" /></g>
        </pattern>
        <pattern id="ivVine" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" style={{ fill: mix('--bloom', 'white', 30) }} />
          <g fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity=".6"><path d="M4 30C10 20 18 22 20 14C22 8 30 8 34 4" /><path d="M10 6c4 2 4 6 1 8M26 30c4-2 8 0 8 4M2 14c3-1 6 1 6 4" /></g>
        </pattern>
        <pattern id="ivChain" width="6" height="12" patternUnits="userSpaceOnUse">
          <ellipse cx="3" cy="3.5" rx="1.9" ry="3.1" fill="none" style={{ stroke: 'var(--gold2)' }} strokeWidth=".9" /><path d="M3 7.5V12" style={{ stroke: 'var(--gold1)' }} strokeWidth="1" />
        </pattern>
        <filter id="ivSoft"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
    </svg>
  );
}
