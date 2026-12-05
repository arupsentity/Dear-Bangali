/** Artistic composition (Dear Bangali studio): a Bengal riverscape with a chala-roofed terracotta
 *  temple, boats and palms under a night sky. It is an illustration, not a historical depiction. */
export function HeroArt() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a0f17" /><stop offset=".55" stopColor="#511E2A" /><stop offset="1" stopColor="#7a3a2c" />
        </linearGradient>
        <radialGradient id="moon" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#f5ebdd" /><stop offset=".6" stopColor="#e9d3a6" /><stop offset="1" stopColor="#C6A15B" stopOpacity="0" /></radialGradient>
        <linearGradient id="river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a2430" /><stop offset="1" stopColor="#2a0f17" /></linearGradient>
        <pattern id="terra" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#8c4a33" /><path d="M0 11h22M11 0v11M0 22h22" stroke="#6e3424" strokeWidth="1.2" />
          <circle cx="16" cy="16" r="2.2" fill="#A95F43" />
        </pattern>
        <filter id="glow"><feGaussianBlur stdDeviation="18" /></filter>
      </defs>
      <rect width="1600" height="900" fill="url(#sky)" />
      {Array.from({ length: 70 }).map((_, i) => (
        <circle key={i} cx={(i * 397) % 1600} cy={(i * 131) % 430} r={i % 7 === 0 ? 1.8 : 1} fill="#EDE0C9" opacity={0.25 + ((i * 37) % 50) / 100} />
      ))}
      <circle cx="1230" cy="190" r="150" fill="url(#moon)" opacity=".45" filter="url(#glow)" />
      <circle cx="1230" cy="190" r="58" fill="#efe0c0" opacity=".92" />
      {/* distant tree line */}
      <path d="M0 560 C120 520 200 545 300 530 S500 500 620 528 S820 540 960 515 S1200 530 1320 520 S1500 540 1600 525 V640 H0Z" fill="#2a0f17" opacity=".75" />
      {/* palms */}
      {[[180, 560, 1], [260, 572, .8], [1420, 548, 1.1], [1500, 560, .85]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#1e0a10">
          <path d="M-3 0 Q4 -90 0 -170 L6 -170 Q10 -90 5 0Z" />
          <path d="M3 -170 Q-50 -190 -95 -150 Q-45 -175 3 -165Z M3 -170 Q60 -195 100 -150 Q50 -178 3 -165Z M3 -172 Q-20 -230 -70 -235 Q-20 -215 1 -168Z M3 -172 Q30 -230 80 -228 Q30 -212 5 -168Z M3 -172 Q-60 -150 -80 -100 Q-50 -150 2 -166Z M4 -172 Q60 -150 85 -105 Q55 -150 5 -166Z" />
        </g>
      ))}
      {/* char-chala temple */}
      <g transform="translate(800 600)">
        <rect x="-300" y="-10" width="600" height="26" fill="#6e3424" />
        <rect x="-280" y="-30" width="560" height="22" fill="#7d3f2b" />
        <rect x="-240" y="-210" width="480" height="182" fill="url(#terra)" />
        {[-160, 0, 160].map((x) => (
          <g key={x}><path d={`M${x - 52} -30 V-130 Q${x - 52} -178 ${x} -186 Q${x + 52} -178 ${x + 52} -130 V-30Z`} fill="#2a0f17" /><path d={`M${x - 52} -130 Q${x - 52} -178 ${x} -186 Q${x + 52} -178 ${x + 52} -130`} fill="none" stroke="#C6A15B" strokeOpacity=".6" strokeWidth="3" /></g>
        ))}
        <path d="M-280 -205 Q0 -245 280 -205 L250 -228 Q0 -268 -250 -228Z" fill="#5c2a1f" />
        <path d="M-250 -228 Q0 -268 250 -228 L130 -330 Q0 -350 -130 -330Z" fill="#8c4a33" />
        <path d="M-250 -228 Q0 -268 250 -228" fill="none" stroke="#C6A15B" strokeOpacity=".5" strokeWidth="2.5" />
        <path d="M-130 -330 Q0 -350 130 -330 L118 -342 Q0 -362 -118 -342Z" fill="#5c2a1f" />
        <path d="M-118 -342 Q0 -362 118 -342 L46 -405 Q0 -414 -46 -405Z" fill="#9b5640" />
        <rect x="-6" y="-440" width="12" height="40" fill="#C6A15B" /><circle cx="0" cy="-446" r="9" fill="#C6A15B" />
      </g>
      {/* river */}
      <rect y="618" width="1600" height="282" fill="url(#river)" />
      <g opacity=".35" stroke="#C6A15B" strokeWidth="1.4">
        {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${(i * 211) % 1500} ${650 + (i * 47) % 230} h${60 + (i % 4) * 30}`} />)}
      </g>
      <path d="M1150 640 h160" stroke="#efe0c0" strokeOpacity=".5" strokeWidth="2" />
      <path d="M1190 662 h90" stroke="#efe0c0" strokeOpacity=".35" strokeWidth="2" />
      {/* reflection */}
      <g transform="translate(800 636) scale(1 -.45)" opacity=".18"><rect x="-240" y="-210" width="480" height="200" fill="#A95F43" /></g>
      {/* boats */}
      {[[360, 760, 1], [1180, 720, .8]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-120 0 Q0 40 120 0 Q90 18 0 22 Q-90 18 -120 0Z" fill="#1e0a10" />
          <path d="M-40 -2 Q0 -48 44 -2Z" fill="#2a0f17" stroke="#C6A15B" strokeOpacity=".4" />
          <path d="M60 -6 V-120" stroke="#1e0a10" strokeWidth="4" />
          <path d="M62 -118 Q120 -70 64 -16Z" fill="#cdb48a" opacity=".55" />
        </g>
      ))}
    </svg>
  );
}
