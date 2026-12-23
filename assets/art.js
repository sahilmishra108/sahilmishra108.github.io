/* small animated scenes used on the "things I've taught machines" tiles */
const PHOTO_ART = {
  // e-Vilochan: bedside monitor with a live ECG trace and a beating heart
  icu: `<svg class="pa" viewBox="0 0 100 100" role="img" aria-label="ICU monitor with a live heartbeat">
    <rect width="100" height="100" fill="#123c3a"/>
    <rect x="10" y="14" width="80" height="54" rx="5" fill="#0a1d1c" stroke="#5fd0bd" stroke-width="1.5"/>
    <g stroke="#1d4441" stroke-width=".5"><path d="M10 31H90M10 48H90M30 14V68M50 14V68M70 14V68"/></g>
    <text x="15" y="24" font-size="6.5" font-family="monospace" fill="#5ff5c8">HR <tspan class="pa-blink">78</tspan></text>
    <text x="58" y="24" font-size="6.5" font-family="monospace" fill="#7fd3ff">SpO2 97</text>
    <polyline points="12,48 28,48 32,44 35,48 40,48 43,30 47,60 50,48 56,48 60,42 64,48 88,48" fill="none" stroke="#5ff5c8" stroke-opacity=".2" stroke-width="1.6"/>
    <polyline class="pa-ecg" pathLength="100" points="12,48 28,48 32,44 35,48 40,48 43,30 47,60 50,48 56,48 60,42 64,48 88,48" fill="none" stroke="#5ff5c8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <rect x="46" y="68" width="8" height="6" fill="#5fd0bd"/>
    <path class="pa-heart" d="M50 94C38 86 38 77 45 77C48 77 50 80 50 80C50 80 52 77 55 77C62 77 62 86 50 94Z" fill="#ff5c7a"/>
  </svg>`,
  // Smart Bus: a bus cruising down a road while clouds drift by
  bus: `<svg class="pa" viewBox="0 0 100 100" role="img" aria-label="A bus driving along a road">
    <defs><linearGradient id="paSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6b25c"/><stop offset="1" stop-color="#fbd79a"/></linearGradient></defs>
    <rect width="100" height="100" fill="url(#paSky)"/>
    <circle cx="80" cy="20" r="9" fill="#fff3c4"/>
    <g class="pa-cloud" fill="#fff" opacity=".9"><ellipse cx="10" cy="22" rx="10" ry="4"/><ellipse cx="15" cy="19" rx="6" ry="4"/></g>
    <g class="pa-cloud b" fill="#fff" opacity=".7"><ellipse cx="10" cy="36" rx="8" ry="3"/><ellipse cx="14" cy="34" rx="5" ry="3"/></g>
    <rect y="74" width="100" height="26" fill="#3d3d47"/>
    <line class="pa-lane" x1="0" y1="88" x2="100" y2="88" stroke="#f4e3a1" stroke-width="2"/>
    <g class="pa-bus">
      <rect x="20" y="44" width="60" height="28" rx="5" fill="#2f6fd6"/>
      <rect x="20" y="62" width="60" height="4" fill="#f4c542"/>
      <g fill="#cfe6ff"><rect x="25" y="48" width="10" height="9" rx="1.5"/><rect x="38" y="48" width="10" height="9" rx="1.5"/><rect x="51" y="48" width="10" height="9" rx="1.5"/><rect x="64" y="48" width="12" height="12" rx="1.5"/></g>
      <circle cx="79" cy="66" r="1.6" fill="#fff6b0"/>
      <g class="pa-wheel"><circle cx="34" cy="72" r="6" fill="#1b1b22"/><circle cx="34" cy="72" r="2.4" fill="#bbb"/><line x1="34" y1="67" x2="34" y2="77" stroke="#888" stroke-width="1"/></g>
      <g class="pa-wheel"><circle cx="66" cy="72" r="6" fill="#1b1b22"/><circle cx="66" cy="72" r="2.4" fill="#bbb"/><line x1="66" y1="67" x2="66" y2="77" stroke="#888" stroke-width="1"/></g>
    </g>
  </svg>`,
  // DocuPilot: a magnifier reading through a stack of papers, then a tick
  papers: `<svg class="pa" viewBox="0 0 100 100" role="img" aria-label="A magnifying glass reading research papers">
    <rect width="100" height="100" fill="#4b3f78"/>
    <rect x="26" y="20" width="50" height="64" rx="2" fill="#bdb4dc" transform="rotate(-8 51 52)"/>
    <rect x="25" y="18" width="50" height="64" rx="2" fill="#d4cdea" transform="rotate(5 50 50)"/>
    <rect x="24" y="16" width="52" height="66" rx="2" fill="#fbfaff"/>
    <rect x="30" y="22" width="30" height="4" rx="1" fill="#6b5aa8"/>
    <g><rect class="pa-line" x="30" y="32" width="40" height="2.6" rx="1"/><rect class="pa-line" style="animation-delay:.4s" x="30" y="38" width="36" height="2.6" rx="1"/><rect class="pa-line" style="animation-delay:.8s" x="30" y="44" width="40" height="2.6" rx="1"/><rect class="pa-line" style="animation-delay:1.6s" x="30" y="50" width="34" height="2.6" rx="1"/><rect class="pa-line" style="animation-delay:2s" x="30" y="56" width="40" height="2.6" rx="1"/><rect class="pa-line" style="animation-delay:2.4s" x="30" y="62" width="28" height="2.6" rx="1"/></g>
    <g class="pa-lens"><circle cx="38" cy="40" r="9" fill="#fff" fill-opacity=".25" stroke="#2c2350" stroke-width="2.6"/><line x1="44.5" y1="46.5" x2="52" y2="54" stroke="#2c2350" stroke-width="3.4" stroke-linecap="round"/></g>
    <g class="pa-tick"><circle cx="70" cy="76" r="8" fill="#38c172"/><path d="M66 76l3 3 5-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>
  </svg>`,
  // Vyora: a career line climbing toward a guiding spark
  career: `<svg class="pa" viewBox="0 0 100 100" role="img" aria-label="A career trajectory rising toward a spark">
    <defs><linearGradient id="paV" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#2dd4bf"/></linearGradient></defs>
    <rect width="100" height="100" fill="#1d1440"/>
    <g stroke="#2f2560" stroke-width=".6"><path d="M12 80H90M12 62H90M12 44H90M12 26H90"/></g>
    <g fill="#3b2f78"><rect x="18" y="66" width="8" height="14" rx="1"/><rect x="34" y="58" width="8" height="22" rx="1"/><rect x="50" y="48" width="8" height="32" rx="1"/><rect x="66" y="36" width="8" height="44" rx="1"/></g>
    <polyline points="14,76 30,68 44,62 56,48 70,40 82,22" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="3"/>
    <polyline class="pa-rise" pathLength="100" points="14,76 30,68 44,62 56,48 70,40 82,22" fill="none" stroke="url(#paV)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="pa-spark" d="M82 12L84.5 19.5L92 22L84.5 24.5L82 32L79.5 24.5L72 22L79.5 19.5Z" fill="#fde68a"/>
    <text x="14" y="94" font-size="7" font-family="monospace" fill="#c4b5fd">ATS 92 ▲</text>
  </svg>`,
  // FitMate: a barbell going up and down with a live rep counter
  gym: `<svg class="pa" viewBox="0 0 100 100" role="img" aria-label="A barbell being lifted with a rep counter">
    <rect width="100" height="100" fill="#0b2530"/>
    <g fill="#ff6b2c" opacity=".18"><path d="M0 70L30 0H38L8 70Z"/><path d="M62 100L92 30H100L70 100Z"/></g>
    <rect x="8" y="84" width="84" height="4" rx="2" fill="#123b47"/>
    <g class="pa-lift">
      <rect x="16" y="45" width="68" height="3" rx="1.5" fill="#cfe9f0"/>
      <rect x="14" y="34" width="7" height="25" rx="2" fill="#22d3ee"/><rect x="22" y="37" width="5" height="19" rx="2" fill="#0891b2"/>
      <rect x="79" y="34" width="7" height="25" rx="2" fill="#22d3ee"/><rect x="73" y="37" width="5" height="19" rx="2" fill="#0891b2"/>
    </g>
    <text x="50" y="22" text-anchor="middle" font-size="11" font-weight="bold" font-family="monospace" fill="#22d3ee">REP <tspan class="pa-blink">12</tspan>/12</text>
  </svg>`,
  // NeuroScan: a brain being scanned, with a pulsing hotspot
  brain: `<svg class="pa" viewBox="0 0 100 100" role="img" aria-label="A brain being scanned, with a highlighted region">
    <defs><radialGradient id="paHot"><stop offset="0" stop-color="#ffe14d"/><stop offset=".5" stop-color="#ff7a3d" stop-opacity=".85"/><stop offset="1" stop-color="#ff3d3d" stop-opacity="0"/></radialGradient>
      <linearGradient id="paBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fe3ff" stop-opacity="0"/><stop offset="1" stop-color="#7fe3ff" stop-opacity=".75"/></linearGradient></defs>
    <rect width="100" height="100" fill="#1a2747"/>
    <path d="M50 24C38 20 23 28 24 43C19 52 24 65 34 67C38 75 48 75 50 71C52 75 62 75 66 67C76 65 81 52 76 43C77 28 62 20 50 24Z" fill="#c9d6f5" stroke="#e8eeff" stroke-width="1.4"/>
    <g fill="none" stroke="#8ea3d8" stroke-width="1.3" stroke-linecap="round"><path d="M50 26V70"/><path d="M36 34C41 38 33 43 38 48"/><path d="M64 34C59 38 67 43 62 48"/><path d="M31 56C37 53 39 60 44 57"/><path d="M69 56C63 53 61 60 56 57"/><path d="M43 30C46 36 41 41 45 45"/><path d="M57 30C54 36 59 41 55 45"/></g>
    <circle class="pa-hot" cx="63" cy="41" r="9" fill="url(#paHot)"/>
    <g class="pa-sweep"><rect x="18" y="14" width="64" height="10" fill="url(#paBeam)"/><rect x="18" y="23" width="64" height="1.2" fill="#bff3ff"/></g>
    <text x="50" y="90" text-anchor="middle" font-size="8" font-family="monospace" fill="#7fe3ff">92%</text>
  </svg>`
};
