// Decorative studio illustrations for editorial panels. Geometric and architectural only —
// deities are never drawn as decoration. Each panel is captioned as an artistic composition.

export function ManuscriptArt() {
  return (
    <svg viewBox="0 0 400 330" aria-hidden="true">
      <rect width="400" height="330" fill="#511E2A" />
      <g transform="translate(40 60)">
        {[0, 1, 2].map(i => (
          <g key={i} transform={`translate(${i * 8} ${i * 62})`}>
            <rect width="300" height="48" rx="3" fill="#e5cf9f" stroke="#8a6a2c" />
            <circle cx="75" cy="24" r="4" fill="#8a6a2c" /><circle cx="225" cy="24" r="4" fill="#8a6a2c" />
            {Array.from({ length: 4 }).map((_, j) => <path key={j} d={`M18 ${11 + j * 8.5} h${j % 2 ? 250 : 264}`} stroke="#5a3a1c" strokeOpacity=".55" strokeDasharray="7 3 12 4" />)}
          </g>
        ))}
        <path d="M-10 -20 h340 M-10 230 h340" stroke="#C6A15B" strokeOpacity=".6" />
      </g>
    </svg>
  );
}

export function TerracottaArt() {
  return (
    <svg viewBox="0 0 400 330" aria-hidden="true">
      <rect width="400" height="330" fill="#8c4a33" />
      {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 6 }).map((_, c) => (
        <g key={`${r}-${c}`} transform={`translate(${c * 70 - (r % 2) * 35 + 10} ${r * 68 + 10})`}>
          <rect width="64" height="62" fill="#A95F43" stroke="#6e3424" strokeWidth="2" />
          <circle cx="32" cy="31" r="20" fill="none" stroke="#6e3424" strokeWidth="2" />
          <path d="M32 11 L38 31 L32 51 L26 31Z M12 31 L32 25 L52 31 L32 37Z" fill="#6e3424" opacity=".7" />
        </g>
      )))}
    </svg>
  );
}

export function RiverArt() {
  return (
    <svg viewBox="0 0 400 330" aria-hidden="true">
      <defs><linearGradient id="rv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C6A15B" /><stop offset=".45" stopColor="#A95F43" /><stop offset="1" stopColor="#38151F" /></linearGradient></defs>
      <rect width="400" height="330" fill="url(#rv)" />
      <circle cx="290" cy="110" r="38" fill="#F5EBDD" opacity=".8" />
      <path d="M0 200 Q100 185 200 198 T400 192 V330 H0Z" fill="#38151F" />
      <g stroke="#C6A15B" strokeOpacity=".5">{[220, 240, 262, 288].map((y, i) => <path key={y} d={`M${30 + i * 40} ${y} h${90 - i * 10}`} />)}</g>
      <g transform="translate(150 215)"><path d="M-60 0 Q0 20 60 0 Q40 10 0 12 Q-40 10 -60 0Z" fill="#1e0a10" /><path d="M10 -2 V-70" stroke="#1e0a10" strokeWidth="3" /><path d="M12 -68 Q50 -40 12 -8Z" fill="#EDE0C9" opacity=".6" /></g>
    </svg>
  );
}

export function LampArt() {
  return (
    <svg viewBox="0 0 400 330" aria-hidden="true">
      <rect width="400" height="330" fill="#38151F" />
      <circle cx="200" cy="140" r="120" fill="#C6A15B" opacity=".08" />
      <circle cx="200" cy="140" r="70" fill="#C6A15B" opacity=".12" />
      <g fill="none" stroke="#C6A15B" strokeOpacity=".5">{Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx="200" cy="250" rx="140" ry="22" transform={`rotate(${i * 15} 200 250)`} strokeOpacity=".08" />)}</g>
      <path d="M200 70 Q220 110 200 135 Q180 110 200 70Z" fill="#f5d48a" />
      <path d="M200 92 Q209 112 200 128 Q191 112 200 92Z" fill="#fff4d6" />
      <path d="M140 150 Q200 190 260 150 Q250 175 200 182 Q150 175 140 150Z" fill="#A95F43" />
      <path d="M185 182 h30 l10 60 h-50Z" fill="#8c4a33" /><rect x="160" y="242" width="80" height="12" fill="#6e3424" />
    </svg>
  );
}

export function MapArt() {
  return (
    <svg viewBox="0 0 400 330" aria-hidden="true">
      <rect width="400" height="330" fill="#EDE0C9" />
      <g stroke="#38151F" strokeOpacity=".12">{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 ${i * 40} H400 M${i * 50} 0 V330`} />)}</g>
      <path d="M90 40 C140 60 170 50 220 70 S300 60 330 100 S320 180 300 230 S240 300 200 290 S150 260 120 230 S70 160 80 110 S70 50 90 40Z" fill="#C6A15B" fillOpacity=".25" stroke="#8a6a2c" strokeWidth="1.5" />
      <path d="M150 50 C170 120 160 180 190 240 S230 290 240 300" fill="none" stroke="#3d5a80" strokeWidth="3" strokeOpacity=".6" />
      <path d="M300 70 C260 120 250 180 230 240" fill="none" stroke="#3d5a80" strokeWidth="2.5" strokeOpacity=".5" />
      {[[160, 120], [210, 170], [250, 110], [190, 240], [120, 200]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="6" fill="#A95F43" /><circle cx={x} cy={y} r="12" fill="none" stroke="#A95F43" strokeOpacity=".4" /></g>)}
      <g transform="translate(340 280)" stroke="#38151F" strokeOpacity=".6"><circle r="20" fill="none" /><path d="M0 -26 V26 M-26 0 H26" /><path d="M0 -20 L5 0 L0 20 L-5 0Z" fill="#38151F" fillOpacity=".6" /></g>
    </svg>
  );
}
