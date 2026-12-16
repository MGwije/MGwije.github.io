export type TemplateCategory = 'all' | 'popular' | 'choices' | 'reaction' | 'comics' | 'business';

export interface MemeTemplate {
  id: string;
  name: string;
  subtitle: string;
  url: string;
  width: number;
  height: number;
  boxCount: number;
  category: Exclude<TemplateCategory, 'all'>;
  tags: string[];
  featured?: boolean;
  suggestedTop?: string;
  suggestedBottom?: string;
}

export const TEMPLATE_CATEGORIES: { id: TemplateCategory; label: string; icon: string }[] = [
  { id: 'all', label: 'All Originals', icon: '✨' },
  { id: 'popular', label: 'Most Popular', icon: '🔥' },
  { id: 'choices', label: 'Choices & Vs.', icon: '🔀' },
  { id: 'reaction', label: 'Reactions', icon: '😱' },
  { id: 'comics', label: 'Multi-Panel', icon: '📚' },
  { id: 'business', label: 'Work & Stonks', icon: '📈' },
];

/**
 * Convert an inline SVG string into a self-contained, CORS-safe data URL.
 * Zero external requests, zero hotlinking, 100% original copyright-free art.
 */
function svgToDataUrl(svg: string): string {
  const cleaned = svg.replace(/\s+/g, ' ').replace(/>\s+</g, '><').trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(cleaned)}`;
}

// ---------------------------------------------------------------------------
// 100% ORIGINAL ILLUSTRATED VECTOR MEME TEMPLATES (COPYRIGHT-FREE)
// ---------------------------------------------------------------------------

const SVG_APPROVE_REJECT = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <defs>
    <linearGradient id="bgTop" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fde68a"/><stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
    <linearGradient id="bgBot" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#bbf7d0"/><stop offset="100%" stop-color="#22c55e"/>
    </linearGradient>
  </defs>
  <!-- Right white text panels -->
  <rect x="0" y="0" width="800" height="800" fill="#ffffff"/>
  <rect x="0" y="0" width="380" height="400" fill="url(#bgTop)"/>
  <rect x="0" y="400" width="380" height="400" fill="url(#bgBot)"/>
  <!-- Comic dividers -->
  <line x1="380" y1="0" x2="380" y2="800" stroke="#111827" stroke-width="8"/>
  <line x1="0" y1="400" x2="800" y2="400" stroke="#111827" stroke-width="8"/>

  <!-- TOP PANEL: REJECTING CHARACTER -->
  <g transform="translate(0,0)">
    <!-- Puffer Jacket Torso -->
    <path d="M55,400 C60,290 120,255 190,255 C260,255 310,295 325,400 Z" fill="#ef4444" stroke="#111827" stroke-width="7"/>
    <path d="M160,260 L190,340 L220,260" fill="#1e293b" stroke="#111827" stroke-width="5"/>
    <!-- Head turned away -->
    <circle cx="170" cy="175" r="78" fill="#d97706" stroke="#111827" stroke-width="7"/>
    <!-- Hair & Beard -->
    <path d="M100,145 C105,85 235,85 240,145 C220,122 120,122 100,145 Z" fill="#111827"/>
    <path d="M105,195 C115,255 215,255 232,195 C215,222 128,225 105,195 Z" fill="#111827"/>
    <!-- Squinted disgusted eyes -->
    <path d="M118,162 L146,172 L118,180" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M172,162 L198,172 L172,180" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Frown -->
    <path d="M138,215 Q160,198 184,215" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
    <!-- Raised "STOP / NOPE" Hand -->
    <g transform="translate(245,165) rotate(10)">
      <rect x="0" y="35" width="76" height="92" rx="22" fill="#d97706" stroke="#111827" stroke-width="7"/>
      <rect x="4" y="-8" width="18" height="58" rx="9" fill="#d97706" stroke="#111827" stroke-width="6"/>
      <rect x="22" y="-18" width="18" height="68" rx="9" fill="#d97706" stroke="#111827" stroke-width="6"/>
      <rect x="40" y="-14" width="18" height="64" rx="9" fill="#d97706" stroke="#111827" stroke-width="6"/>
      <rect x="57" y="-2" width="18" height="54" rx="9" fill="#d97706" stroke="#111827" stroke-width="6"/>
    </g>
    <!-- Red X Stamp -->
    <circle cx="58" cy="58" r="32" fill="#dc2626" stroke="#111827" stroke-width="5"/>
    <path d="M44,44 L72,72 M72,44 L44,72" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
  </g>

  <!-- BOTTOM PANEL: APPROVING CHARACTER -->
  <g transform="translate(0,400)">
    <!-- Puffer Jacket Torso -->
    <path d="M55,400 C60,290 120,255 190,255 C260,255 310,295 325,400 Z" fill="#ef4444" stroke="#111827" stroke-width="7"/>
    <path d="M160,260 L190,340 L220,260" fill="#1e293b" stroke="#111827" stroke-width="5"/>
    <!-- Happy Head -->
    <circle cx="178" cy="175" r="78" fill="#d97706" stroke="#111827" stroke-width="7"/>
    <!-- Hair & Beard -->
    <path d="M108,145 C113,85 243,85 248,145 C228,122 128,122 108,145 Z" fill="#111827"/>
    <path d="M113,195 C123,255 223,255 240,195 C223,222 136,225 113,195 Z" fill="#111827"/>
    <!-- Happy eyes -->
    <circle cx="155" cy="164" r="9" fill="#111827"/>
    <circle cx="158" cy="161" r="3" fill="#ffffff"/>
    <circle cx="206" cy="164" r="9" fill="#111827"/>
    <circle cx="209" cy="161" r="3" fill="#ffffff"/>
    <!-- Big confident smile -->
    <path d="M148,198 Q182,232 216,198 Z" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <!-- Pointing Finger Hand -->
    <g transform="translate(242,215)">
      <rect x="0" y="15" width="70" height="58" rx="18" fill="#d97706" stroke="#111827" stroke-width="7"/>
      <rect x="52" y="15" width="66" height="22" rx="11" fill="#d97706" stroke="#111827" stroke-width="6"/>
    </g>
    <!-- Green Check Stamp -->
    <circle cx="58" cy="58" r="32" fill="#16a34a" stroke="#111827" stroke-width="5"/>
    <path d="M42,58 L54,70 L76,46" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <rect x="4" y="4" width="792" height="792" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_TWO_BUTTONS = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="660" height="900" viewBox="0 0 660 900">
  <defs>
    <linearGradient id="panelBlue" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#93c5fd"/><stop offset="100%" stop-color="#bfdbfe"/>
    </linearGradient>
    <linearGradient id="redBtn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f87171"/><stop offset="100%" stop-color="#b91c1c"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="660" height="900" fill="#ffffff"/>
  <!-- Top Panel: Two Red Buttons -->
  <rect x="16" y="16" width="628" height="418" fill="url(#panelBlue)" stroke="#111827" stroke-width="7"/>
  <!-- Left Button Plate -->
  <g transform="translate(45,95) rotate(-10)">
    <rect x="0" y="0" width="235" height="260" rx="8" fill="#ffffff" stroke="#111827" stroke-width="6"/>
    <circle cx="16" cy="16" r="5" fill="#94a3b8" stroke="#111827" stroke-width="2"/>
    <circle cx="219" cy="16" r="5" fill="#94a3b8" stroke="#111827" stroke-width="2"/>
    <circle cx="16" cy="244" r="5" fill="#94a3b8" stroke="#111827" stroke-width="2"/>
    <circle cx="219" cy="244" r="5" fill="#94a3b8" stroke="#111827" stroke-width="2"/>
    <ellipse cx="118" cy="186" rx="56" ry="40" fill="#7f1d1d" stroke="#111827" stroke-width="6"/>
    <ellipse cx="118" cy="168" rx="52" ry="36" fill="url(#redBtn)" stroke="#111827" stroke-width="6"/>
    <ellipse cx="104" cy="154" rx="18" ry="8" fill="#fecaca" opacity="0.7"/>
  </g>
  <!-- Right Button Plate -->
  <g transform="translate(300,52) rotate(-10)">
    <rect x="0" y="0" width="235" height="260" rx="8" fill="#ffffff" stroke="#111827" stroke-width="6"/>
    <circle cx="16" cy="16" r="5" fill="#94a3b8" stroke="#111827" stroke-width="2"/>
    <circle cx="219" cy="16" r="5" fill="#94a3b8" stroke="#111827" stroke-width="2"/>
    <circle cx="16" cy="244" r="5" fill="#94a3b8" stroke="#111827" stroke-width="2"/>
    <circle cx="219" cy="244" r="5" fill="#94a3b8" stroke="#111827" stroke-width="2"/>
    <ellipse cx="118" cy="186" rx="56" ry="40" fill="#7f1d1d" stroke="#111827" stroke-width="6"/>
    <ellipse cx="118" cy="168" rx="52" ry="36" fill="url(#redBtn)" stroke="#111827" stroke-width="6"/>
    <ellipse cx="104" cy="154" rx="18" ry="8" fill="#fecaca" opacity="0.7"/>
  </g>
  <!-- Hovering Cartoon Hand -->
  <path d="M465,434 L390,268 C382,250 406,238 418,255 L465,320 L488,295 C504,282 528,300 538,325 L590,434 Z" fill="#f8fafc" stroke="#111827" stroke-width="7" stroke-linejoin="round"/>

  <!-- Bottom Panel: Sweating Hero -->
  <rect x="16" y="454" width="628" height="430" fill="#cbd5e1" stroke="#111827" stroke-width="7"/>
  <!-- Red Hero Suit Shoulders -->
  <path d="M55,884 C85,745 190,695 330,695 C470,695 575,745 605,884 Z" fill="#dc2626" stroke="#111827" stroke-width="7"/>
  <path d="M250,700 L330,785 L410,700" fill="#facc15" stroke="#111827" stroke-width="6"/>
  <!-- Head -->
  <ellipse cx="340" cy="610" rx="108" ry="122" fill="#fed7aa" stroke="#111827" stroke-width="7"/>
  <!-- Hair -->
  <path d="M235,575 C235,470 445,465 448,575 C420,520 275,525 235,575 Z" fill="#9a3412" stroke="#111827" stroke-width="7"/>
  <!-- Stressed Wide Eyes -->
  <ellipse cx="300" cy="595" rx="22" ry="18" fill="#ffffff" stroke="#111827" stroke-width="5"/>
  <circle cx="304" cy="595" r="7" fill="#111827"/>
  <ellipse cx="382" cy="595" rx="22" ry="18" fill="#ffffff" stroke="#111827" stroke-width="5"/>
  <circle cx="386" cy="595" r="7" fill="#111827"/>
  <!-- Worried Eyebrows -->
  <path d="M274,565 L324,578" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
  <path d="M408,565 L358,578" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
  <!-- Clenched Nervous Mouth -->
  <rect x="296" y="655" width="88" height="24" rx="10" fill="#ffffff" stroke="#111827" stroke-width="5"/>
  <line x1="296" y1="667" x2="384" y2="667" stroke="#111827" stroke-width="3"/>
  <!-- Sweat Drops -->
  <path d="M425,540 C425,540 442,568 425,578 C408,568 425,540 425,540 Z" fill="#38bdf8" stroke="#111827" stroke-width="4"/>
  <path d="M454,602 C454,602 468,624 454,632 C440,624 454,602 454,602 Z" fill="#38bdf8" stroke="#111827" stroke-width="4"/>
  <!-- Hand holding white wiping cloth -->
  <path d="M120,884 L195,555 C215,520 285,515 305,548 L245,628 L200,884 Z" fill="#ffffff" stroke="#111827" stroke-width="7" stroke-linejoin="round"/>
</svg>
`);

const SVG_DISTRACTED_TRIO = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
  <defs>
    <linearGradient id="skyStreet" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bae6fd"/><stop offset="65%" stop-color="#e0f2fe"/><stop offset="65%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#94a3b8"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="900" height="600" fill="url(#skyStreet)"/>
  <!-- Soft City Silhouette -->
  <rect x="30" y="140" width="110" height="250" fill="#93c5fd" opacity="0.6"/>
  <rect x="165" y="180" width="90" height="210" fill="#93c5fd" opacity="0.5"/>
  <rect x="640" y="120" width="130" height="270" fill="#93c5fd" opacity="0.6"/>
  <rect x="790" y="170" width="90" height="220" fill="#93c5fd" opacity="0.5"/>
  <!-- Sparkles around Character 1 (Shiny Temptation) -->
  <g fill="#facc15" stroke="#111827" stroke-width="2">
    <polygon points="85,115 93,138 116,145 93,152 85,175 77,152 54,145 77,138"/>
    <polygon points="305,95 311,112 328,118 311,124 305,141 299,124 282,118 299,112"/>
  </g>

  <!-- CHARACTER 1 (LEFT - SHINY NEW THING IN RED DRESS) -->
  <g transform="translate(195,215)">
    <path d="M-85,385 L-55,145 C-45,105 45,105 55,145 L85,385 Z" fill="#ef4444" stroke="#111827" stroke-width="7"/>
    <circle cx="0" cy="45" r="64" fill="#fde68a" stroke="#111827" stroke-width="7"/>
    <path d="M-66,45 C-70,-35 70,-35 66,45 L72,120 L48,105 L45,35 C20,10 -20,10 -45,35 L-48,105 L-72,120 Z" fill="#78350f" stroke="#111827" stroke-width="6"/>
    <!-- Sunglasses -->
    <rect x="-42" y="30" width="34" height="22" rx="6" fill="#111827"/>
    <rect x="8" y="30" width="34" height="22" rx="6" fill="#111827"/>
    <line x1="-8" y1="38" x2="8" y2="38" stroke="#111827" stroke-width="5"/>
    <path d="M-16,74 Q0,88 16,74" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- CHARACTER 2 (CENTER - DISTRACTED GUY LOOKING BACK) -->
  <g transform="translate(505,190)">
    <path d="M-78,410 L-62,150 C-50,112 50,112 62,150 L78,410 Z" fill="#3b82f6" stroke="#111827" stroke-width="7"/>
    <line x1="0" y1="125" x2="0" y2="410" stroke="#1d4ed8" stroke-width="5"/>
    <circle cx="0" cy="48" r="60" fill="#fed7aa" stroke="#111827" stroke-width="7"/>
    <path d="M-58,32 C-55,-32 55,-32 58,32 C30,8 -30,8 -58,32 Z" fill="#451a03" stroke="#111827" stroke-width="6"/>
    <!-- Eyes looking sharply LEFT toward Character 1 -->
    <ellipse cx="-24" cy="48" rx="14" ry="12" fill="#ffffff" stroke="#111827" stroke-width="4"/>
    <circle cx="-30" cy="48" r="6" fill="#111827"/>
    <ellipse cx="14" cy="48" rx="14" ry="12" fill="#ffffff" stroke="#111827" stroke-width="4"/>
    <circle cx="8" cy="48" r="6" fill="#111827"/>
    <!-- Amazed "O" whistle mouth -->
    <circle cx="-8" cy="80" r="11" fill="#111827"/>
    <!-- Floating heart -->
    <path d="M-80,10 C-80,-5 -62,-5 -62,10 C-62,22 -80,34 -80,34 C-80,34 -98,22 -98,10 C-98,-5 -80,-5 -80,10 Z" fill="#ec4899" stroke="#111827" stroke-width="3"/>
  </g>

  <!-- CHARACTER 3 (RIGHT - ANGRY UNIMPRESSED PARTNER) -->
  <g transform="translate(745,215)">
    <path d="M-75,385 L-55,145 C-45,108 45,108 55,145 L75,385 Z" fill="#0ea5e9" stroke="#111827" stroke-width="7"/>
    <circle cx="0" cy="45" r="58" fill="#fde68a" stroke="#111827" stroke-width="7"/>
    <path d="M-60,42 C-62,-32 62,-32 60,42 L68,118 L45,102 L40,28 C15,8 -15,8 -40,28 L-45,102 L-68,118 Z" fill="#1e293b" stroke="#111827" stroke-width="6"/>
    <!-- Angry Glaring Eyes looking LEFT -->
    <ellipse cx="-20" cy="48" rx="12" ry="10" fill="#ffffff" stroke="#111827" stroke-width="4"/>
    <circle cx="-25" cy="48" r="5" fill="#111827"/>
    <ellipse cx="16" cy="48" rx="12" ry="10" fill="#ffffff" stroke="#111827" stroke-width="4"/>
    <circle cx="11" cy="48" r="5" fill="#111827"/>
    <path d="M-34,30 L-6,39" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
    <path d="M30,30 L4,39" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
    <path d="M-16,80 Q0,66 16,80" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
    <!-- Anger Vein Comic Pop -->
    <path d="M46,-14 L54,-6 L46,2 M64,-14 L56,-6 L64,2" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
  </g>
  <rect x="4" y="4" width="892" height="592" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_GALAXY_BRAIN = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="760" height="960" viewBox="0 0 760 960">
  <defs>
    <radialGradient id="glow2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0f172a"/>
    </radialGradient>
    <radialGradient id="glow3" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f472b6"/><stop offset="50%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#090d16"/>
    </radialGradient>
    <radialGradient id="glow4" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a"/><stop offset="35%" stop-color="#f97316"/><stop offset="70%" stop-color="#a855f7"/><stop offset="100%" stop-color="#020617"/>
    </radialGradient>
  </defs>
  <!-- Left white text column -->
  <rect x="0" y="0" width="380" height="960" fill="#ffffff"/>
  <!-- Right 4 brain art panels -->
  <rect x="380" y="0" width="380" height="240" fill="#1e293b"/>
  <rect x="380" y="240" width="380" height="240" fill="url(#glow2)"/>
  <rect x="380" y="480" width="380" height="240" fill="url(#glow3)"/>
  <rect x="380" y="720" width="380" height="240" fill="url(#glow4)"/>

  <!-- Level 1: Tiny Sleepy Brain -->
  <g transform="translate(570,120)">
    <circle cx="0" cy="8" r="78" fill="#334155" stroke="#64748b" stroke-width="5"/>
    <ellipse cx="0" cy="-12" rx="26" ry="20" fill="#f472b6" stroke="#111827" stroke-width="4"/>
    <path d="M-12,-12 Q0,-22 12,-12" fill="none" stroke="#111827" stroke-width="3"/>
  </g>
  <!-- Level 2: Glowing Bright Brain -->
  <g transform="translate(570,360)">
    <circle cx="0" cy="8" r="78" fill="#1e3a8a" stroke="#38bdf8" stroke-width="6"/>
    <ellipse cx="0" cy="-6" rx="48" ry="36" fill="#7dd3fc" stroke="#ffffff" stroke-width="4"/>
    <path d="M-30,-8 Q-10,-26 0,-6 Q15,-26 30,-8" fill="none" stroke="#ffffff" stroke-width="4"/>
    <path d="M0,-62 L0,-86 M48,-46 L68,-64 M-48,-46 L-68,-64" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/>
  </g>
  <!-- Level 3: Electric Lightning Brain -->
  <g transform="translate(570,600)">
    <circle cx="0" cy="8" r="82" fill="#4c1d95" stroke="#f0abfc" stroke-width="6"/>
    <ellipse cx="0" cy="-4" rx="58" ry="44" fill="#e879f9" stroke="#ffffff" stroke-width="5"/>
    <polyline points="-120,-60 -70,-25 -85,-10 -45,10" fill="none" stroke="#fef08a" stroke-width="5"/>
    <polyline points="120,-60 70,-25 85,-10 45,10" fill="none" stroke="#fef08a" stroke-width="5"/>
    <polyline points="0,-105 -12,-65 10,-55 -4,-20" fill="none" stroke="#38bdf8" stroke-width="5"/>
  </g>
  <!-- Level 4: Cosmic Supernova Ascended Brain -->
  <g transform="translate(570,840)">
    <circle cx="0" cy="0" r="98" fill="none" stroke="#fef08a" stroke-width="4" stroke-dasharray="10 8"/>
    <circle cx="0" cy="0" r="68" fill="#ffffff" opacity="0.9"/>
    <polygon points="0,-95 18,-22 95,0 18,22 0,95 -18,22 -95,0 -18,-22" fill="#fef08a" stroke="#f97316" stroke-width="4"/>
    <circle cx="0" cy="0" r="24" fill="#ffffff"/>
    <circle cx="-110" cy="-65" r="6" fill="#ffffff"/><circle cx="115" cy="-70" r="5" fill="#7dd3fc"/>
    <circle cx="-120" cy="70" r="5" fill="#f472b6"/><circle cx="110" cy="65" r="7" fill="#fef08a"/>
  </g>

  <!-- Crisp Grid Borders -->
  <line x1="380" y1="0" x2="380" y2="960" stroke="#111827" stroke-width="7"/>
  <line x1="0" y1="240" x2="760" y2="240" stroke="#111827" stroke-width="7"/>
  <line x1="0" y1="480" x2="760" y2="480" stroke="#111827" stroke-width="7"/>
  <line x1="0" y1="720" x2="760" y2="720" stroke="#111827" stroke-width="7"/>
  <rect x="4" y="4" width="752" height="952" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_CHANGE_MY_MIND = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="600" viewBox="0 0 840 600">
  <defs>
    <linearGradient id="parkBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#86efac"/><stop offset="55%" stop-color="#4ade80"/><stop offset="55%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#64748b"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="840" height="600" fill="url(#parkBg)"/>
  <!-- Park Trees -->
  <circle cx="110" cy="120" r="95" fill="#22c55e" opacity="0.7"/>
  <circle cx="720" cy="110" r="105" fill="#16a34a" opacity="0.7"/>
  <rect x="95" y="190" width="28" height="140" fill="#78350f"/>
  <rect x="705" y="190" width="32" height="140" fill="#78350f"/>

  <!-- Confident Debater Character -->
  <g transform="translate(260,180)">
    <!-- Sweater torso -->
    <path d="M-82,190 L-62,65 C-50,35 50,35 62,65 L82,190 Z" fill="#1e3a8a" stroke="#111827" stroke-width="6"/>
    <!-- Head -->
    <circle cx="0" cy="-15" r="56" fill="#fed7aa" stroke="#111827" stroke-width="6"/>
    <path d="M-54,-32 C-48,-88 48,-88 54,-32 C25,-52 -25,-52 -54,-32 Z" fill="#451a03" stroke="#111827" stroke-width="5"/>
    <!-- Smug face -->
    <circle cx="-18" cy="-18" r="6" fill="#111827"/>
    <circle cx="18" cy="-18" r="6" fill="#111827"/>
    <path d="M-16,12 Q6,26 24,8" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
    <!-- Coffee Mug -->
    <rect x="52" y="45" width="44" height="52" rx="8" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <path d="M96,58 C114,58 114,84 96,84" fill="none" stroke="#111827" stroke-width="5"/>
    <path d="M64,34 Q68,20 62,10 M78,34 Q84,20 78,10" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
  </g>

  <!-- Folding Table & Angled White Debate Sign -->
  <polygon points="150,340 780,295 795,335 165,380" fill="#e2e8f0" stroke="#111827" stroke-width="6"/>
  <g transform="translate(255,345) rotate(-5)">
    <rect x="0" y="0" width="510" height="230" rx="8" fill="#ffffff" stroke="#111827" stroke-width="7"/>
    <line x1="28" y1="168" x2="482" y2="168" stroke="#111827" stroke-width="4"/>
    <text x="255" y="208" font-family="Arial, sans-serif" font-weight="900" font-size="30" fill="#111827" text-anchor="middle" letter-spacing="2">CHANGE MY MIND</text>
  </g>
  <rect x="4" y="4" width="832" height="592" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_DRAW_25 = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="680" viewBox="0 0 800 680">
  <rect x="0" y="0" width="800" height="680" fill="#0f172a"/>
  <!-- Left Panel: Blank Wild Card -->
  <rect x="16" y="16" width="376" height="648" fill="#1e293b" stroke="#111827" stroke-width="7"/>
  <g transform="translate(68,95) rotate(-6)">
    <rect x="0" y="0" width="265" height="440" rx="28" fill="#ffffff" stroke="#111827" stroke-width="8"/>
    <rect x="18" y="18" width="229" height="404" rx="18" fill="#ef4444" stroke="#111827" stroke-width="5"/>
    <ellipse cx="132" cy="215" rx="98" ry="155" transform="rotate(14 132 215)" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <text x="42" y="64" font-family="Arial, sans-serif" font-weight="900" font-size="34" fill="#ffffff">+25</text>
    <text x="168" y="400" font-family="Arial, sans-serif" font-weight="900" font-size="34" fill="#ffffff">+25</text>
  </g>

  <!-- Right Panel: Guy Holding Massive Deck of Cards -->
  <rect x="408" y="16" width="376" height="648" fill="#334155" stroke="#111827" stroke-width="7"/>
  <!-- Character -->
  <g transform="translate(596,230)">
    <path d="M-110,434 L-85,160 C-65,115 65,115 85,160 L110,434 Z" fill="#10b981" stroke="#111827" stroke-width="7"/>
    <circle cx="0" cy="48" r="76" fill="#d97706" stroke="#111827" stroke-width="7"/>
    <path d="M-70,22 C-65,-42 65,-42 70,22 C35,-6 -35,-6 -70,22 Z" fill="#111827"/>
    <!-- Awkward grin -->
    <circle cx="-24" cy="44" r="9" fill="#111827"/><circle cx="24" cy="44" r="9" fill="#111827"/>
    <path d="M-28,82 Q0,100 28,82" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
  </g>
  <!-- Massive Fan of 25 Colorful Cards -->
  <g transform="translate(596,505)">
    <rect x="-150" y="-95" width="76" height="125" rx="10" transform="rotate(-38 -112 -32)" fill="#ef4444" stroke="#111827" stroke-width="5"/>
    <rect x="-115" y="-110" width="76" height="125" rx="10" transform="rotate(-24 -77 -48)" fill="#3b82f6" stroke="#111827" stroke-width="5"/>
    <rect x="-75" y="-120" width="76" height="125" rx="10" transform="rotate(-12 -37 -58)" fill="#facc15" stroke="#111827" stroke-width="5"/>
    <rect x="-35" y="-124" width="76" height="125" rx="10" fill="#22c55e" stroke="#111827" stroke-width="5"/>
    <rect x="8" y="-120" width="76" height="125" rx="10" transform="rotate(12 46 -58)" fill="#a855f7" stroke="#111827" stroke-width="5"/>
    <rect x="48" y="-110" width="76" height="125" rx="10" transform="rotate(24 86 -48)" fill="#ef4444" stroke="#111827" stroke-width="5"/>
    <rect x="82" y="-95" width="76" height="125" rx="10" transform="rotate(38 120 -32)" fill="#3b82f6" stroke="#111827" stroke-width="5"/>
  </g>
</svg>
`);

const SVG_TRADE_OFFER = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="720" height="860" viewBox="0 0 720 860">
  <defs>
    <linearGradient id="tradeBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#090d16"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="720" height="860" fill="url(#tradeBg)"/>
  <!-- Header Banner -->
  <rect x="36" y="34" width="648" height="86" rx="18" fill="#facc15" stroke="#111827" stroke-width="6"/>
  <text x="360" y="90" font-family="Arial, sans-serif" font-weight="900" font-size="40" fill="#111827" text-anchor="middle" letter-spacing="3">⚠️ TRADE OFFER ⚠️</text>

  <!-- Two Deal Boxes -->
  <rect x="36" y="150" width="306" height="240" rx="18" fill="#1e293b" stroke="#38bdf8" stroke-width="5"/>
  <text x="189" y="196" font-family="Arial, sans-serif" font-weight="900" font-size="26" fill="#38bdf8" text-anchor="middle">I RECEIVE:</text>

  <rect x="378" y="150" width="306" height="240" rx="18" fill="#1e293b" stroke="#f472b6" stroke-width="5"/>
  <text x="531" y="196" font-family="Arial, sans-serif" font-weight="900" font-size="26" fill="#f472b6" text-anchor="middle">YOU RECEIVE:</text>

  <!-- Suit-and-Tie Dealmaker Character -->
  <g transform="translate(360,550)">
    <path d="M-190,310 L-145,105 C-115,58 115,58 145,105 L190,310 Z" fill="#0f172a" stroke="#475569" stroke-width="6"/>
    <!-- White Shirt & Red Tie -->
    <polygon points="-58,72 58,72 0,210" fill="#ffffff"/>
    <polygon points="-14,88 14,88 22,190 0,225 -22,190" fill="#ef4444"/>
    <!-- Head -->
    <circle cx="0" cy="-12" r="82" fill="#fed7aa" stroke="#111827" stroke-width="6"/>
    <path d="M-78,-35 C-70,-112 70,-112 78,-35 C38,-62 -38,-62 -78,-35 Z" fill="#1e293b"/>
    <!-- Smooth Glasses -->
    <rect x="-56" y="-26" width="46" height="28" rx="8" fill="#0f172a" stroke="#facc15" stroke-width="4"/>
    <rect x="10" y="-26" width="46" height="28" rx="8" fill="#0f172a" stroke="#facc15" stroke-width="4"/>
    <line x1="-10" y1="-12" x2="10" y2="-12" stroke="#facc15" stroke-width="4"/>
    <!-- Confident smirk -->
    <path d="M-24,30 Q4,46 28,26" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
    <!-- Clasped Negotiator Hands -->
    <ellipse cx="0" cy="230" rx="68" ry="34" fill="#fed7aa" stroke="#111827" stroke-width="6"/>
  </g>
</svg>
`);

const SVG_EVERYTHING_FINE = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="560" viewBox="0 0 840 560">
  <defs>
    <linearGradient id="fireRoom" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7c2d12"/><stop offset="60%" stop-color="#ea580c"/><stop offset="100%" stop-color="#facc15"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="840" height="560" fill="url(#fireRoom)"/>
  <!-- Cartoon Flames across Background -->
  <path d="M0,560 L0,220 Q60,120 110,250 Q160,90 230,240 Q310,130 370,260 Q450,110 530,250 Q620,85 690,235 Q770,130 840,220 L840,560 Z" fill="#f97316" stroke="#111827" stroke-width="6"/>
  <path d="M0,560 L0,330 Q80,230 155,340 Q245,210 330,350 Q425,220 515,345 Q615,205 715,340 Q785,260 840,320 L840,560 Z" fill="#facc15"/>

  <!-- Calm Cartoon Dog in Bowler Hat -->
  <g transform="translate(335,285)">
    <!-- Body -->
    <ellipse cx="0" cy="120" rx="82" ry="105" fill="#d97706" stroke="#111827" stroke-width="7"/>
    <!-- Head & Snout -->
    <ellipse cx="0" cy="0" rx="88" ry="74" fill="#f59e0b" stroke="#111827" stroke-width="7"/>
    <!-- Floppy Ears -->
    <ellipse cx="-82" cy="18" rx="24" ry="52" fill="#92400e" stroke="#111827" stroke-width="6"/>
    <ellipse cx="82" cy="18" rx="24" ry="52" fill="#92400e" stroke="#111827" stroke-width="6"/>
    <!-- Tiny Bowler Hat -->
    <ellipse cx="0" cy="-70" rx="58" ry="14" fill="#1e293b" stroke="#111827" stroke-width="5"/>
    <path d="M-36,-72 C-36,-116 36,-116 36,-72 Z" fill="#1e293b" stroke="#111827" stroke-width="5"/>
    <!-- Calm Wide Eyes -->
    <circle cx="-28" cy="-12" r="16" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <circle cx="-26" cy="-12" r="5" fill="#111827"/>
    <circle cx="28" cy="-12" r="16" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <circle cx="30" cy="-12" r="5" fill="#111827"/>
    <!-- Nose & Calm Smile -->
    <ellipse cx="0" cy="16" rx="18" ry="12" fill="#111827"/>
    <path d="M-24,42 Q0,58 24,42" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- Table & Coffee Cup -->
  <rect x="120" y="435" width="600" height="125" rx="12" fill="#78350f" stroke="#111827" stroke-width="7"/>
  <rect x="495" y="365" width="68" height="72" rx="10" fill="#ffffff" stroke="#111827" stroke-width="6"/>
  <path d="M563,382 C588,382 588,422 563,422" fill="none" stroke="#111827" stroke-width="6"/>
  <rect x="4" y="4" width="832" height="552" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_ALWAYS_HAS_BEEN = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="540" viewBox="0 0 900 540">
  <defs>
    <radialGradient id="earthGlow" cx="40%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#38bdf8"/><stop offset="70%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#1e1b4b"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="900" height="540" fill="#020617"/>
  <!-- Starfield -->
  <g fill="#ffffff">
    <circle cx="70" cy="70" r="2.5"/><circle cx="190" cy="45" r="2"/><circle cx="340" cy="80" r="3"/>
    <circle cx="520" cy="55" r="2"/><circle cx="670" cy="90" r="2.5"/><circle cx="810" cy="60" r="3"/>
    <circle cx="110" cy="460" r="2"/><circle cx="440" cy="480" r="2.5"/><circle cx="840" cy="420" r="2"/>
  </g>
  <!-- Planet Earth -->
  <circle cx="235" cy="310" r="145" fill="url(#earthGlow)" stroke="#38bdf8" stroke-width="4"/>
  <path d="M150,245 Q215,215 265,255 Q295,305 245,355 Q185,375 155,320 Z" fill="#22c55e" opacity="0.85"/>
  <path d="M285,220 Q335,245 345,295 Q315,315 290,275 Z" fill="#22c55e" opacity="0.8"/>

  <!-- Astronaut 1 (Front - Shocked) -->
  <g transform="translate(465,335)">
    <rect x="-52" y="20" width="104" height="150" rx="28" fill="#f8fafc" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-32" r="54" fill="#f8fafc" stroke="#111827" stroke-width="6"/>
    <ellipse cx="-14" cy="-32" rx="34" ry="28" fill="#0ea5e9" stroke="#111827" stroke-width="5"/>
    <ellipse cx="-24" cy="-42" rx="10" ry="6" fill="#ffffff" opacity="0.6"/>
  </g>

  <!-- Astronaut 2 (Behind - Calm Plot Twist) -->
  <g transform="translate(715,320)">
    <rect x="-56" y="20" width="112" height="170" rx="28" fill="#e2e8f0" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-36" r="56" fill="#e2e8f0" stroke="#111827" stroke-width="6"/>
    <ellipse cx="-16" cy="-36" rx="35" ry="28" fill="#f59e0b" stroke="#111827" stroke-width="5"/>
    <!-- Pointing Arm with Retro Sci-Fi Raygun -->
    <rect x="-125" y="34" width="84" height="28" rx="14" fill="#e2e8f0" stroke="#111827" stroke-width="5"/>
    <rect x="-165" y="28" width="46" height="24" rx="6" fill="#a855f7" stroke="#111827" stroke-width="4"/>
    <circle cx="-170" cy="40" r="7" fill="#38bdf8"/>
  </g>
  <rect x="4" y="4" width="892" height="532" fill="none" stroke="#334155" stroke-width="8"/>
</svg>
`);

const SVG_STONKS = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="560" viewBox="0 0 840 560">
  <defs>
    <linearGradient id="stonksBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#020617"/><stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="840" height="560" fill="url(#stonksBg)"/>
  <!-- Financial Grid -->
  <g stroke="#1e293b" stroke-width="2">
    <line x1="0" y1="112" x2="840" y2="112"/><line x1="0" y1="224" x2="840" y2="224"/>
    <line x1="0" y1="336" x2="840" y2="336"/><line x1="0" y1="448" x2="840" y2="448"/>
    <line x1="168" y1="0" x2="168" y2="560"/><line x1="336" y1="0" x2="336" y2="560"/>
    <line x1="504" y1="0" x2="504" y2="560"/><line x1="672" y1="0" x2="672" y2="560"/>
  </g>
  <!-- Background Candlesticks -->
  <rect x="430" y="340" width="22" height="90" fill="#22c55e" opacity="0.5"/>
  <rect x="490" y="290" width="22" height="120" fill="#22c55e" opacity="0.6"/>
  <rect x="550" y="320" width="22" height="75" fill="#ef4444" opacity="0.5"/>
  <rect x="610" y="220" width="22" height="160" fill="#22c55e" opacity="0.7"/>
  <rect x="670" y="150" width="22" height="210" fill="#4ade80" opacity="0.8"/>

  <!-- Blazing Upward Rocket Arrow -->
  <polyline points="260,470 390,370 460,410 610,235 765,115" fill="none" stroke="#4ade80" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
  <polygon points="795,90 725,102 772,162" fill="#4ade80"/>

  <!-- Geometric Suit-Wearing Stonks Character -->
  <g transform="translate(215,310)">
    <path d="M-135,250 L-105,85 C-75,45 75,45 105,85 L135,250 Z" fill="#1e293b" stroke="#64748b" stroke-width="6"/>
    <polygon points="-40,58 40,58 0,165" fill="#ffffff"/>
    <polygon points="-11,72 11,72 16,150 0,178 -16,150" fill="#f97316"/>
    <!-- Smooth Stylized Geometric Head -->
    <ellipse cx="0" cy="-35" rx="76" ry="96" fill="#e2e8f0" stroke="#94a3b8" stroke-width="6"/>
    <ellipse cx="-24" cy="-42" rx="14" ry="8" fill="#0f172a"/>
    <ellipse cx="24" cy="-42" rx="14" ry="8" fill="#0f172a"/>
    <path d="M-24,8 Q2,24 28,6" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
  </g>
</svg>
`);

const SVG_CLASSY_UPGRADE = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="700" viewBox="0 0 800 700">
  <rect x="0" y="0" width="800" height="700" fill="#ffffff"/>
  <rect x="0" y="0" width="340" height="350" fill="#fef3c7"/>
  <rect x="0" y="350" width="340" height="350" fill="#ede9fe"/>
  <line x1="340" y1="0" x2="340" y2="700" stroke="#111827" stroke-width="7"/>
  <line x1="0" y1="350" x2="800" y2="350" stroke="#111827" stroke-width="7"/>

  <!-- Top Left: Casual Sleepy Bear -->
  <g transform="translate(170,185)">
    <path d="M-95,165 C-90,65 90,65 95,165 Z" fill="#dc2626" stroke="#111827" stroke-width="6"/>
    <circle cx="-58" cy="-58" r="28" fill="#f59e0b" stroke="#111827" stroke-width="6"/>
    <circle cx="58" cy="-58" r="28" fill="#f59e0b" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="0" r="76" fill="#f59e0b" stroke="#111827" stroke-width="6"/>
    <ellipse cx="0" cy="24" rx="34" ry="24" fill="#fde68a"/>
    <ellipse cx="0" cy="14" rx="14" ry="9" fill="#111827"/>
    <line x1="-34" y1="-10" x2="-12" y2="-10" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
    <line x1="12" y1="-10" x2="34" y2="-10" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
    <line x1="-16" y1="36" x2="16" y2="36" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- Bottom Left: Distinguished Tuxedo & Monocle Bear -->
  <g transform="translate(170,535)">
    <path d="M-98,165 C-92,65 92,65 98,165 Z" fill="#0f172a" stroke="#111827" stroke-width="6"/>
    <polygon points="-32,82 32,82 0,145" fill="#ffffff"/>
    <polygon points="-24,84 24,104 24,84 -24,104" fill="#ef4444" stroke="#111827" stroke-width="3"/>
    <circle cx="-58" cy="-58" r="28" fill="#f59e0b" stroke="#111827" stroke-width="6"/>
    <circle cx="58" cy="-58" r="28" fill="#f59e0b" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="0" r="76" fill="#f59e0b" stroke="#111827" stroke-width="6"/>
    <!-- Top Hat -->
    <rect x="-46" y="-122" width="92" height="62" rx="6" fill="#0f172a" stroke="#111827" stroke-width="5"/>
    <rect x="-46" y="-76" width="92" height="12" fill="#facc15"/>
    <ellipse cx="0" cy="-62" rx="70" ry="12" fill="#0f172a" stroke="#111827" stroke-width="5"/>
    <!-- Monocle & Smug Smile -->
    <circle cx="-24" cy="-12" r="8" fill="#111827"/>
    <circle cx="24" cy="-12" r="19" fill="rgba(186,230,253,0.45)" stroke="#facc15" stroke-width="5"/>
    <circle cx="24" cy="-12" r="7" fill="#111827"/>
    <ellipse cx="0" cy="24" rx="34" ry="24" fill="#fde68a"/>
    <ellipse cx="0" cy="14" rx="14" ry="9" fill="#111827"/>
    <path d="M-22,34 Q4,52 28,30" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>
  <rect x="4" y="4" width="792" height="692" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_BUFF_VS_TINY = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="880" height="620" viewBox="0 0 880 620">
  <rect x="0" y="0" width="880" height="620" fill="#ffffff"/>
  <line x1="440" y1="20" x2="440" y2="600" stroke="#e2e8f0" stroke-width="4" stroke-dasharray="10 10"/>

  <!-- LEFT: BUFF MUSCULAR CHAMP DOGGO -->
  <g transform="translate(220,340)">
    <!-- Massive Muscular Torso & Biceps -->
    <ellipse cx="-110" cy="10" rx="52" ry="62" fill="#d97706" stroke="#111827" stroke-width="7"/>
    <ellipse cx="110" cy="10" rx="52" ry="62" fill="#d97706" stroke="#111827" stroke-width="7"/>
    <path d="M-95,165 L-115,-20 C-90,-85 90,-85 115,-20 L95,165 Z" fill="#f59e0b" stroke="#111827" stroke-width="7"/>
    <!-- Abs & Pecs lines -->
    <path d="M-65,-5 Q0,18 65,-5" fill="none" stroke="#92400e" stroke-width="6"/>
    <line x1="0" y1="5" x2="0" y2="115" stroke="#92400e" stroke-width="5"/>
    <!-- Confident Shiba Head -->
    <polygon points="-58,-135 -42,-195 -12,-145" fill="#f59e0b" stroke="#111827" stroke-width="6"/>
    <polygon points="58,-135 42,-195 12,-145" fill="#f59e0b" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-108" r="64" fill="#f59e0b" stroke="#111827" stroke-width="7"/>
    <ellipse cx="0" cy="-86" rx="40" ry="28" fill="#fef3c7"/>
    <circle cx="-22" cy="-115" r="7" fill="#111827"/><circle cx="22" cy="-115" r="7" fill="#111827"/>
    <ellipse cx="0" cy="-94" rx="13" ry="8" fill="#111827"/>
    <path d="M-18,-76 Q0,-64 18,-76" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- RIGHT: TINY SHY SITTING PUP -->
  <g transform="translate(660,415)">
    <ellipse cx="0" cy="40" rx="65" ry="68" fill="#fbbf24" stroke="#111827" stroke-width="7"/>
    <polygon points="-42,-58 -36,-98 -10,-66" fill="#fbbf24" stroke="#111827" stroke-width="6"/>
    <polygon points="42,-58 36,-98 10,-66" fill="#fbbf24" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-35" r="46" fill="#fbbf24" stroke="#111827" stroke-width="7"/>
    <ellipse cx="0" cy="-20" rx="28" ry="18" fill="#fef3c7"/>
    <!-- Big Shy Teary Eyes -->
    <circle cx="-16" cy="-40" r="8" fill="#111827"/><circle cx="-18" cy="-42" r="3" fill="#ffffff"/>
    <circle cx="16" cy="-40" r="8" fill="#111827"/><circle cx="14" cy="-42" r="3" fill="#ffffff"/>
    <ellipse cx="0" cy="-24" rx="9" ry="6" fill="#111827"/>
    <path d="M-12,-10 Q0,-18 12,-10" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
    <!-- Tiny Tear -->
    <circle cx="26" cy="-26" r="5" fill="#38bdf8"/>
  </g>
  <rect x="4" y="4" width="872" height="612" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_PANIC_CALM_PANIC = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="720" height="900" viewBox="0 0 720 900">
  <rect x="0" y="0" width="360" height="900" fill="#ffffff"/>
  <rect x="360" y="0" width="360" height="300" fill="#fee2e2"/>
  <rect x="360" y="300" width="360" height="300" fill="#dcfce7"/>
  <rect x="360" y="600" width="360" height="300" fill="#7f1d1d"/>

  <!-- Panel 1: PANIK -->
  <g transform="translate(540,145)">
    <circle cx="0" cy="0" r="78" fill="#fed7aa" stroke="#111827" stroke-width="7"/>
    <circle cx="-26" cy="-16" r="18" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <circle cx="-26" cy="-16" r="5" fill="#111827"/>
    <circle cx="26" cy="-16" r="18" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <circle cx="26" cy="-16" r="5" fill="#111827"/>
    <ellipse cx="0" cy="34" rx="22" ry="26" fill="#111827"/>
    <text x="0" y="118" font-family="Arial, sans-serif" font-weight="900" font-size="30" fill="#dc2626" text-anchor="middle">PANIK</text>
  </g>

  <!-- Panel 2: KALM -->
  <g transform="translate(540,445)">
    <circle cx="0" cy="0" r="78" fill="#fed7aa" stroke="#111827" stroke-width="7"/>
    <path d="M-40,-12 Q-24,-26 -8,-12" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
    <path d="M8,-12 Q24,-26 40,-12" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
    <path d="M-24,26 Q0,44 24,26" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
    <text x="0" y="118" font-family="Arial, sans-serif" font-weight="900" font-size="30" fill="#16a34a" text-anchor="middle">KALM</text>
  </g>

  <!-- Panel 3: MEGA PANIK -->
  <g transform="translate(540,745)">
    <circle cx="0" cy="0" r="82" fill="#fca5a5" stroke="#ffffff" stroke-width="6"/>
    <circle cx="-28" cy="-16" r="20" fill="#fef08a" stroke="#ef4444" stroke-width="5"/>
    <circle cx="-28" cy="-16" r="6" fill="#dc2626"/>
    <circle cx="28" cy="-16" r="20" fill="#fef08a" stroke="#ef4444" stroke-width="5"/>
    <circle cx="28" cy="-16" r="6" fill="#dc2626"/>
    <ellipse cx="0" cy="38" rx="30" ry="32" fill="#111827" stroke="#ffffff" stroke-width="4"/>
    <text x="0" y="122" font-family="Arial, sans-serif" font-weight="900" font-size="34" fill="#fef08a" text-anchor="middle">MEGA PANIK!</text>
  </g>

  <line x1="360" y1="0" x2="360" y2="900" stroke="#111827" stroke-width="7"/>
  <line x1="0" y1="300" x2="720" y2="300" stroke="#111827" stroke-width="7"/>
  <line x1="0" y1="600" x2="720" y2="600" stroke="#111827" stroke-width="7"/>
  <rect x="4" y="4" width="712" height="892" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_CLOWN_STEPS = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="760" height="960" viewBox="0 0 760 960">
  <rect x="0" y="0" width="380" height="960" fill="#ffffff"/>
  <rect x="380" y="0" width="380" height="240" fill="#f1f5f9"/>
  <rect x="380" y="240" width="380" height="240" fill="#fef9c3"/>
  <rect x="380" y="480" width="380" height="240" fill="#fce7f3"/>
  <rect x="380" y="720" width="380" height="240" fill="#ede9fe"/>

  <!-- Step 1: Normal Person -->
  <g transform="translate(570,120)">
    <circle cx="0" cy="0" r="68" fill="#fed7aa" stroke="#111827" stroke-width="6"/>
    <circle cx="-22" cy="-12" r="7" fill="#111827"/><circle cx="22" cy="-12" r="7" fill="#111827"/>
    <path d="M-20,24 Q0,38 20,24" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>
  <!-- Step 2: Putting on Red Nose -->
  <g transform="translate(570,360)">
    <circle cx="0" cy="0" r="68" fill="#fff7ed" stroke="#111827" stroke-width="6"/>
    <circle cx="-22" cy="-16" r="7" fill="#111827"/><circle cx="22" cy="-16" r="7" fill="#111827"/>
    <circle cx="0" cy="6" r="16" fill="#ef4444" stroke="#111827" stroke-width="5"/>
    <path d="M-24,34 Q0,48 24,34" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
  </g>
  <!-- Step 3: Rainbow Hair Added -->
  <g transform="translate(570,600)">
    <circle cx="-64" cy="-35" r="32" fill="#ef4444" stroke="#111827" stroke-width="5"/>
    <circle cx="64" cy="-35" r="32" fill="#3b82f6" stroke="#111827" stroke-width="5"/>
    <circle cx="0" cy="-68" r="32" fill="#facc15" stroke="#111827" stroke-width="5"/>
    <circle cx="0" cy="0" r="68" fill="#ffffff" stroke="#111827" stroke-width="6"/>
    <circle cx="-22" cy="-16" r="8" fill="#111827"/><circle cx="22" cy="-16" r="8" fill="#111827"/>
    <circle cx="0" cy="6" r="18" fill="#ef4444" stroke="#111827" stroke-width="5"/>
    <path d="M-30,32 Q0,54 30,32" fill="none" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
  </g>
  <!-- Step 4: Full Circus Mode -->
  <g transform="translate(570,840)">
    <circle cx="-72" cy="-38" r="36" fill="#ef4444" stroke="#111827" stroke-width="5"/>
    <circle cx="72" cy="-38" r="36" fill="#22c55e" stroke="#111827" stroke-width="5"/>
    <circle cx="-38" cy="-70" r="32" fill="#facc15" stroke="#111827" stroke-width="5"/>
    <circle cx="38" cy="-70" r="32" fill="#3b82f6" stroke="#111827" stroke-width="5"/>
    <circle cx="0" cy="0" r="68" fill="#ffffff" stroke="#111827" stroke-width="6"/>
    <polygon points="-32,-26 -12,-26 -22,-6" fill="#3b82f6"/>
    <polygon points="12,-26 32,-26 22,-6" fill="#3b82f6"/>
    <circle cx="-22" cy="-14" r="6" fill="#111827"/><circle cx="22" cy="-14" r="6" fill="#111827"/>
    <circle cx="0" cy="6" r="20" fill="#ef4444" stroke="#111827" stroke-width="5"/>
    <path d="M-36,30 Q0,62 36,30" fill="none" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
  </g>

  <line x1="380" y1="0" x2="380" y2="960" stroke="#111827" stroke-width="7"/>
  <line x1="0" y1="240" x2="760" y2="240" stroke="#111827" stroke-width="7"/>
  <line x1="0" y1="480" x2="760" y2="480" stroke="#111827" stroke-width="7"/>
  <line x1="0" y1="720" x2="760" y2="720" stroke="#111827" stroke-width="7"/>
  <rect x="4" y="4" width="752" height="952" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_EPIC_HANDSHAKE = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="880" height="600" viewBox="0 0 880 600">
  <defs>
    <radialGradient id="unityBurst" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#fef08a"/><stop offset="45%" stop-color="#f97316"/><stop offset="100%" stop-color="#1e1b4b"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="880" height="600" fill="url(#unityBurst)"/>
  <!-- Sunburst Comic Rays -->
  <g fill="#ffffff" opacity="0.16">
    <polygon points="440,300 0,0 180,0"/>
    <polygon points="440,300 400,0 560,0"/>
    <polygon points="440,300 760,0 880,140"/>
    <polygon points="440,300 880,440 740,600"/>
    <polygon points="440,300 260,600 80,600"/>
  </g>
  <!-- Left Muscular Arm -->
  <path d="M0,490 L165,375 C215,325 275,310 345,320 L420,285 L445,355 L350,415 C285,445 225,455 170,485 L0,590 Z" fill="#f59e0b" stroke="#111827" stroke-width="8" stroke-linejoin="round"/>
  <!-- Right Muscular Arm -->
  <path d="M880,490 L715,375 C665,325 605,310 535,320 L460,285 L435,355 L530,415 C595,445 655,455 710,485 L880,590 Z" fill="#92400e" stroke="#111827" stroke-width="8" stroke-linejoin="round"/>
  <!-- Clasped Center Hands -->
  <circle cx="440" cy="312" r="72" fill="#d97706" stroke="#111827" stroke-width="8"/>
  <path d="M402,292 L478,292 M405,314 L475,314 M412,336 L468,336" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
  <!-- Impact Sparks -->
  <g stroke="#ffffff" stroke-width="6" stroke-linecap="round">
    <line x1="440" y1="215" x2="440" y2="180"/>
    <line x1="365" y1="242" x2="340" y2="215"/>
    <line x1="515" y1="242" x2="540" y2="215"/>
  </g>
  <rect x="4" y="4" width="872" height="592" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_YELLING_VS_CAT = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="880" height="540" viewBox="0 0 880 540">
  <!-- Left Panel: Yelling Dramatic Person -->
  <rect x="0" y="0" width="440" height="540" fill="#fecdd3"/>
  <g transform="translate(210,275)">
    <path d="M-125,265 L-95,95 C-75,55 75,55 95,95 L125,265 Z" fill="#1e293b" stroke="#111827" stroke-width="7"/>
    <circle cx="0" cy="-10" r="72" fill="#fed7aa" stroke="#111827" stroke-width="7"/>
    <path d="M-74,-18 C-78,-98 78,-98 74,-18 L86,88 L58,72 L52,-25 C20,-45 -20,-45 -52,-25 L-58,72 L-86,88 Z" fill="#facc15" stroke="#111827" stroke-width="6"/>
    <!-- Furiously yelling face -->
    <path d="M-38,-32 L-10,-16 M38,-32 L10,-16" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-22" cy="-10" r="8" fill="#111827"/><circle cx="22" cy="-10" r="8" fill="#111827"/>
    <ellipse cx="4" cy="30" rx="28" ry="22" fill="#7f1d1d" stroke="#111827" stroke-width="5"/>
    <!-- Pointing Arm -->
    <rect x="78" y="65" width="125" height="32" rx="16" fill="#fed7aa" stroke="#111827" stroke-width="6"/>
  </g>

  <!-- Right Panel: Unbothered White Cat at Dinner Table -->
  <rect x="440" y="0" width="440" height="540" fill="#e0f2fe"/>
  <g transform="translate(660,260)">
    <!-- Cat Ears & Head -->
    <polygon points="-76,-58 -68,-135 -14,-74" fill="#ffffff" stroke="#111827" stroke-width="7"/>
    <polygon points="76,-58 68,-135 14,-74" fill="#ffffff" stroke="#111827" stroke-width="7"/>
    <polygon points="-64,-68 -60,-112 -28,-78" fill="#fbcfe8"/>
    <polygon points="64,-68 60,-112 28,-78" fill="#fbcfe8"/>
    <ellipse cx="0" cy="-10" rx="88" ry="76" fill="#ffffff" stroke="#111827" stroke-width="7"/>
    <!-- Unbothered Squinting Eyes -->
    <ellipse cx="-32" cy="-16" rx="18" ry="11" fill="#fde047" stroke="#111827" stroke-width="5"/>
    <circle cx="-32" cy="-16" r="6" fill="#111827"/>
    <ellipse cx="32" cy="-16" rx="18" ry="11" fill="#fde047" stroke="#111827" stroke-width="5"/>
    <circle cx="32" cy="-16" r="6" fill="#111827"/>
    <!-- Confused Cat Mouth -->
    <polygon points="-10,6 10,6 0,18" fill="#f472b6"/>
    <ellipse cx="0" cy="32" rx="16" ry="11" fill="#111827"/>
    <!-- Whiskers -->
    <path d="M-65,6 L-110,-2 M-65,20 L-110,24 M65,6 L110,-2 M65,20 L110,24" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
  </g>
  <!-- Dinner Table & Salad Plate -->
  <rect x="440" y="385" width="440" height="155" fill="#f8fafc" stroke="#111827" stroke-width="7"/>
  <ellipse cx="660" cy="455" rx="125" ry="42" fill="#ffffff" stroke="#94a3b8" stroke-width="6"/>
  <circle cx="625" cy="445" r="22" fill="#22c55e"/><circle cx="665" cy="442" r="24" fill="#4ade80"/><circle cx="700" cy="448" r="20" fill="#16a34a"/>
  <circle cx="655" cy="452" r="10" fill="#ef4444"/><circle cx="685" cy="440" r="9" fill="#facc15"/>

  <line x1="440" y1="0" x2="440" y2="540" stroke="#111827" stroke-width="8"/>
  <rect x="4" y="4" width="872" height="532" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_ABSOLUTE_MASTERPIECE = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="640" viewBox="0 0 840 640">
  <defs>
    <radialGradient id="cinemaSpot" cx="50%" cy="38%" r="60%">
      <stop offset="0%" stop-color="#475569"/><stop offset="65%" stop-color="#1e293b"/><stop offset="100%" stop-color="#020617"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="840" height="640" fill="url(#cinemaSpot)"/>
  <!-- Distinguished Cinema Critic Silhouette (B&W Monochrome Style) -->
  <g transform="translate(420,350)">
    <!-- Blazer & Collared Shirt -->
    <path d="M-195,290 L-150,95 C-110,45 110,45 150,95 L195,290 Z" fill="#334155" stroke="#0f172a" stroke-width="7"/>
    <polygon points="-45,62 45,62 0,185" fill="#cbd5e1"/>
    <!-- Head -->
    <ellipse cx="0" cy="-35" rx="74" ry="86" fill="#e2e8f0" stroke="#0f172a" stroke-width="7"/>
    <!-- Silver Swept Hair -->
    <path d="M-76,-48 C-74,-135 74,-135 76,-48 C48,-82 -48,-82 -76,-48 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="6"/>
    <!-- Bold Iconic Thick Glasses -->
    <rect x="-56" y="-48" width="46" height="32" rx="6" fill="rgba(255,255,255,0.2)" stroke="#0f172a" stroke-width="7"/>
    <rect x="10" y="-48" width="46" height="32" rx="6" fill="rgba(255,255,255,0.2)" stroke="#0f172a" stroke-width="7"/>
    <line x1="-10" y1="-34" x2="10" y2="-34" stroke="#0f172a" stroke-width="7"/>
    <circle cx="-33" cy="-32" r="6" fill="#0f172a"/><circle cx="33" cy="-32" r="6" fill="#0f172a"/>
    <!-- Impressed Smile -->
    <path d="M-22,14 Q0,26 22,14" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
    <!-- Both Hands Raised in Awe -->
    <g transform="translate(-225,-30) rotate(-14)">
      <rect x="-26" y="0" width="66" height="82" rx="18" fill="#e2e8f0" stroke="#0f172a" stroke-width="6"/>
      <rect x="-24" y="-44" width="14" height="52" rx="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="5"/>
      <rect x="-8" y="-56" width="14" height="62" rx="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="5"/>
      <rect x="8" y="-52" width="14" height="58" rx="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="5"/>
      <rect x="24" y="-38" width="14" height="46" rx="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="5"/>
    </g>
    <g transform="translate(225,-30) rotate(14) scale(-1,1)">
      <rect x="-26" y="0" width="66" height="82" rx="18" fill="#e2e8f0" stroke="#0f172a" stroke-width="6"/>
      <rect x="-24" y="-44" width="14" height="52" rx="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="5"/>
      <rect x="-8" y="-56" width="14" height="62" rx="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="5"/>
      <rect x="8" y="-52" width="14" height="58" rx="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="5"/>
      <rect x="24" y="-38" width="14" height="46" rx="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="5"/>
    </g>
  </g>
  <rect x="4" y="4" width="832" height="632" fill="none" stroke="#334155" stroke-width="8"/>
</svg>
`);

const SVG_BOARDROOM = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="760" height="840" viewBox="0 0 760 840">
  <rect x="0" y="0" width="760" height="840" fill="#ffffff"/>
  <!-- Panel 1: Boss at Meeting Table (Top Wide) -->
  <rect x="16" y="16" width="728" height="250" fill="#e2e8f0" stroke="#111827" stroke-width="6"/>
  <rect x="140" y="185" width="480" height="81" fill="#78350f" stroke="#111827" stroke-width="5"/>
  <circle cx="380" cy="110" r="42" fill="#fed7aa" stroke="#111827" stroke-width="5"/>
  <path d="M325,185 C332,145 428,145 435,185 Z" fill="#1e293b" stroke="#111827" stroke-width="5"/>
  <circle cx="366" cy="105" r="5" fill="#111827"/><circle cx="394" cy="105" r="5" fill="#111827"/>

  <!-- Panel 2: 3 Employees Giving Suggestions (Middle Wide) -->
  <rect x="16" y="282" width="728" height="255" fill="#f8fafc" stroke="#111827" stroke-width="6"/>
  <!-- Employee 1 -->
  <circle cx="145" cy="420" r="38" fill="#fed7aa" stroke="#111827" stroke-width="5"/>
  <path d="M98,537 C104,468 186,468 192,537 Z" fill="#3b82f6" stroke="#111827" stroke-width="5"/>
  <!-- Employee 2 -->
  <circle cx="380" cy="420" r="38" fill="#fde68a" stroke="#111827" stroke-width="5"/>
  <path d="M333,537 C339,468 421,468 427,537 Z" fill="#10b981" stroke="#111827" stroke-width="5"/>
  <!-- Employee 3 (Honest One) -->
  <circle cx="615" cy="420" r="38" fill="#fed7aa" stroke="#111827" stroke-width="5"/>
  <path d="M568,537 C574,468 656,468 662,537 Z" fill="#f97316" stroke="#111827" stroke-width="5"/>

  <!-- Panel 3 (Bottom Left): Angry Boss Glare -->
  <rect x="16" y="553" width="356" height="271" fill="#fecaca" stroke="#111827" stroke-width="6"/>
  <circle cx="194" cy="690" r="68" fill="#fed7aa" stroke="#111827" stroke-width="6"/>
  <path d="M150,664 L182,678 M238,664 L206,678" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
  <circle cx="168" cy="685" r="7" fill="#111827"/><circle cx="220" cy="685" r="7" fill="#111827"/>
  <path d="M168,728 Q194,712 220,728" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round"/>

  <!-- Panel 4 (Bottom Right): Thrown Out Skyscraper Window -->
  <rect x="388" y="553" width="356" height="271" fill="#38bdf8" stroke="#111827" stroke-width="6"/>
  <!-- Office Building -->
  <rect x="388" y="553" width="165" height="271" fill="#475569" stroke="#111827" stroke-width="5"/>
  <rect x="415" y="585" width="42" height="45" fill="#bae6fd" stroke="#111827" stroke-width="3"/>
  <rect x="480" y="585" width="42" height="45" fill="#bae6fd" stroke="#111827" stroke-width="3"/>
  <!-- Broken Glass Burst -->
  <polygon points="553,645 600,625 585,665 620,685 570,695 553,720" fill="#ffffff" stroke="#111827" stroke-width="3"/>
  <!-- Flying Stick Employee -->
  <g transform="translate(658,720) rotate(32)">
    <circle cx="0" cy="-28" r="18" fill="#fed7aa" stroke="#111827" stroke-width="4"/>
    <rect x="-12" y="-10" width="24" height="40" rx="6" fill="#f97316" stroke="#111827" stroke-width="4"/>
    <line x1="-12" y1="-2" x2="-36" y2="-22" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
    <line x1="12" y1="-2" x2="36" y2="-18" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
    <line x1="-8" y1="30" x2="-24" y2="56" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
    <line x1="8" y1="30" x2="28" y2="52" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>
</svg>
`);

const SVG_EXIT_RAMP = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="820" height="720" viewBox="0 0 820 720">
  <defs>
    <linearGradient id="hwySky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#60a5fa"/><stop offset="48%" stop-color="#bae6fd"/><stop offset="48%" stop-color="#4ade80"/><stop offset="100%" stop-color="#16a34a"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="820" height="720" fill="url(#hwySky)"/>
  <!-- Highway Asphalt & Off-Ramp Fork -->
  <polygon points="120,720 330,340 430,340 460,720" fill="#334155" stroke="#111827" stroke-width="5"/>
  <polygon points="410,490 540,340 655,340 820,680 500,720" fill="#334155" stroke="#111827" stroke-width="5"/>
  <!-- Road Dashed Lines -->
  <line x1="365" y1="360" x2="295" y2="700" stroke="#facc15" stroke-width="7" stroke-dasharray="24 18"/>
  <line x1="575" y1="360" x2="665" y2="690" stroke="#ffffff" stroke-width="6" stroke-dasharray="22 18"/>

  <!-- Green Highway Overhead Sign -->
  <line x1="175" y1="220" x2="175" y2="355" stroke="#64748b" stroke-width="14"/>
  <line x1="645" y1="220" x2="645" y2="355" stroke="#64748b" stroke-width="14"/>
  <rect x="95" y="42" width="630" height="205" rx="14" fill="#15803d" stroke="#ffffff" stroke-width="7"/>
  <line x1="410" y1="42" x2="410" y2="247" stroke="#ffffff" stroke-width="5"/>
  <!-- Directional Arrows on Sign -->
  <path d="M252,226 L252,188 M236,204 L252,186 L268,204" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M540,224 L585,186 M562,186 L588,184 L584,210" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Drifting Red Sports Car with Tire Smoke -->
  <g transform="translate(515,545) rotate(26)">
    <!-- Tire Skid Smoke -->
    <circle cx="-75" cy="48" r="26" fill="#ffffff" opacity="0.8"/>
    <circle cx="-110" cy="62" r="32" fill="#f1f5f9" opacity="0.7"/>
    <rect x="-78" y="-38" width="156" height="76" rx="20" fill="#ef4444" stroke="#111827" stroke-width="7"/>
    <rect x="-38" y="-28" width="76" height="56" rx="12" fill="#93c5fd" stroke="#111827" stroke-width="5"/>
  </g>
  <rect x="4" y="4" width="812" height="712" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_FOUR_PANEL_TWIST = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <!-- 4 Scenic Panels -->
  <rect x="0" y="0" width="400" height="400" fill="#fef3c7"/>
  <rect x="400" y="0" width="400" height="400" fill="#dbeafe"/>
  <rect x="0" y="400" width="400" height="400" fill="#fde68a"/>
  <rect x="400" y="400" width="400" height="400" fill="#bfdbfe"/>

  <!-- Panel 1: Smug Idea Person -->
  <g transform="translate(200,195)">
    <path d="M-95,205 L-70,85 C-45,55 45,55 70,85 L95,205 Z" fill="#334155" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-10" r="66" fill="#fed7aa" stroke="#111827" stroke-width="6"/>
    <path d="M-64,-28 C-58,-92 58,-92 64,-28 C30,-52 -30,-52 -64,-28 Z" fill="#78350f"/>
    <circle cx="-22" cy="-12" r="7" fill="#111827"/><circle cx="22" cy="-12" r="7" fill="#111827"/>
    <path d="M-20,22 Q4,36 26,18" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- Panel 2: Hopeful Smiling Friend -->
  <g transform="translate(600,195)">
    <path d="M-95,205 L-70,85 C-45,55 45,55 70,85 L95,205 Z" fill="#ec4899" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-10" r="66" fill="#fde68a" stroke="#111827" stroke-width="6"/>
    <path d="M-68,-15 C-70,-92 70,-92 68,-15 L78,70 L52,55 L46,-25 C20,-42 -20,-42 -46,-25 L-52,55 L-78,70 Z" fill="#451a03"/>
    <circle cx="-22" cy="-12" r="8" fill="#111827"/><circle cx="22" cy="-12" r="8" fill="#111827"/>
    <path d="M-24,18 Q0,42 24,18" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- Panel 3: Silent Blank Stare -->
  <g transform="translate(200,595)">
    <path d="M-95,205 L-70,85 C-45,55 45,55 70,85 L95,205 Z" fill="#334155" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-10" r="66" fill="#fed7aa" stroke="#111827" stroke-width="6"/>
    <path d="M-64,-28 C-58,-92 58,-92 64,-28 C30,-52 -30,-52 -64,-28 Z" fill="#78350f"/>
    <circle cx="-22" cy="-12" r="7" fill="#111827"/><circle cx="22" cy="-12" r="7" fill="#111827"/>
    <line x1="-18" y1="24" x2="18" y2="24" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- Panel 4: Concerned Worried Friend -->
  <g transform="translate(600,595)">
    <path d="M-95,205 L-70,85 C-45,55 45,55 70,85 L95,205 Z" fill="#ec4899" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-10" r="66" fill="#fde68a" stroke="#111827" stroke-width="6"/>
    <path d="M-68,-15 C-70,-92 70,-92 68,-15 L78,70 L52,55 L46,-25 C20,-42 -20,-42 -46,-25 L-52,55 L-78,70 Z" fill="#451a03"/>
    <path d="M-38,-30 L-12,-22 M38,-30 L12,-22" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-22" cy="-10" r="8" fill="#111827"/><circle cx="22" cy="-10" r="8" fill="#111827"/>
    <path d="M-18,30 Q0,18 18,30" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>

  <line x1="400" y1="0" x2="400" y2="800" stroke="#111827" stroke-width="8"/>
  <line x1="0" y1="400" x2="800" y2="400" stroke="#111827" stroke-width="8"/>
  <rect x="4" y="4" width="792" height="792" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_WAITING_BENCH = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="700" height="780" viewBox="0 0 700 780">
  <defs>
    <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#312e81"/><stop offset="65%" stop-color="#6366f1"/><stop offset="65%" stop-color="#334155"/><stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="700" height="780" fill="url(#duskSky)"/>
  <!-- Moon & Clouds -->
  <circle cx="570" cy="115" r="46" fill="#fef08a"/>
  <!-- Park Bench -->
  <rect x="105" y="435" width="490" height="32" rx="8" fill="#92400e" stroke="#111827" stroke-width="6"/>
  <rect x="105" y="495" width="490" height="32" rx="8" fill="#92400e" stroke="#111827" stroke-width="6"/>
  <rect x="135" y="435" width="22" height="220" fill="#475569" stroke="#111827" stroke-width="5"/>
  <rect x="543" y="435" width="22" height="220" fill="#475569" stroke="#111827" stroke-width="5"/>
  <!-- Waiting Cartoon Skeleton on Bench -->
  <g transform="translate(350,360)">
    <!-- Skull -->
    <circle cx="0" cy="-78" r="56" fill="#f8fafc" stroke="#111827" stroke-width="6"/>
    <rect x="-26" y="-34" width="52" height="28" rx="8" fill="#f8fafc" stroke="#111827" stroke-width="6"/>
    <circle cx="-20" cy="-84" r="14" fill="#111827"/><circle cx="20" cy="-84" r="14" fill="#111827"/>
    <polygon points="0,-64 -8,-50 8,-50" fill="#111827"/>
    <!-- Spine & Ribs -->
    <line x1="0" y1="-6" x2="0" y2="128" stroke="#f8fafc" stroke-width="14" stroke-linecap="round"/>
    <line x1="-42" y1="24" x2="42" y2="24" stroke="#f8fafc" stroke-width="12" stroke-linecap="round"/>
    <line x1="-36" y1="54" x2="36" y2="54" stroke="#f8fafc" stroke-width="12" stroke-linecap="round"/>
    <line x1="-30" y1="84" x2="30" y2="84" stroke="#f8fafc" stroke-width="12" stroke-linecap="round"/>
    <!-- Legs sitting -->
    <polyline points="-28,132 -54,235 -75,280" fill="none" stroke="#f8fafc" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="28,132 54,235 75,280" fill="none" stroke="#f8fafc" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <!-- Cobwebs -->
  <path d="M105,435 L160,390 M105,435 L145,420" stroke="#cbd5e1" stroke-width="3" opacity="0.6"/>
  <rect x="4" y="4" width="692" height="772" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_SHOCKED_MASCOT = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="760" height="720" viewBox="0 0 760 720">
  <defs>
    <radialGradient id="shockBg" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#fef9c3"/><stop offset="100%" stop-color="#fde047"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="760" height="720" fill="url(#shockBg)"/>
  <!-- Original Cute Shocked Yellow Fox/Spark Mascot -->
  <g transform="translate(380,410)">
    <!-- Pointed Ears -->
    <polygon points="-145,-125 -225,-285 -68,-175" fill="#facc15" stroke="#111827" stroke-width="8" stroke-linejoin="round"/>
    <polygon points="-182,-202 -225,-285 -140,-225" fill="#111827"/>
    <polygon points="145,-125 225,-285 68,-175" fill="#facc15" stroke="#111827" stroke-width="8" stroke-linejoin="round"/>
    <polygon points="182,-202 225,-285 140,-225" fill="#111827"/>
    <!-- Round Chubby Head -->
    <ellipse cx="0" cy="-20" rx="180" ry="155" fill="#facc15" stroke="#111827" stroke-width="8"/>
    <!-- Rosy Cheeks -->
    <circle cx="-118" cy="24" r="30" fill="#ef4444" opacity="0.85"/>
    <circle cx="118" cy="24" r="30" fill="#ef4444" opacity="0.85"/>
    <!-- Wide Shocked Eyes -->
    <circle cx="-68" cy="-42" r="24" fill="#111827"/>
    <circle cx="-74" cy="-48" r="8" fill="#ffffff"/>
    <circle cx="68" cy="-42" r="24" fill="#111827"/>
    <circle cx="62" cy="-48" r="8" fill="#ffffff"/>
    <!-- Tiny Nose -->
    <polygon points="-8,-14 8,-14 0,-4" fill="#111827"/>
    <!-- Iconic Shocked Open ":O" Mouth -->
    <ellipse cx="0" cy="48" rx="34" ry="44" fill="#991b1b" stroke="#111827" stroke-width="7"/>
    <ellipse cx="0" cy="68" rx="22" ry="16" fill="#f87171"/>
  </g>
  <rect x="4" y="4" width="752" height="712" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_TRIPLE_POINTING = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="620" viewBox="0 0 840 620">
  <rect x="0" y="0" width="840" height="620" fill="#dbeafe"/>
  <rect x="0" y="420" width="840" height="200" fill="#94a3b8"/>
  <!-- 3 Identical Masked Heroes Pointing at Each Other -->
  <!-- Hero 1 (Left) -->
  <g transform="translate(170,320)">
    <rect x="-46" y="15" width="92" height="145" rx="24" fill="#ef4444" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-35" r="46" fill="#ef4444" stroke="#111827" stroke-width="6"/>
    <polygon points="4,-48 36,-42 12,-28" fill="#ffffff" stroke="#111827" stroke-width="4"/>
    <rect x="42" y="38" width="95" height="24" rx="12" fill="#ef4444" stroke="#111827" stroke-width="6"/>
  </g>
  <!-- Hero 2 (Right) -->
  <g transform="translate(670,320) scale(-1,1)">
    <rect x="-46" y="15" width="92" height="145" rx="24" fill="#ef4444" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-35" r="46" fill="#ef4444" stroke="#111827" stroke-width="6"/>
    <polygon points="4,-48 36,-42 12,-28" fill="#ffffff" stroke="#111827" stroke-width="4"/>
    <rect x="42" y="38" width="95" height="24" rx="12" fill="#ef4444" stroke="#111827" stroke-width="6"/>
  </g>
  <!-- Hero 3 (Center Foreground) -->
  <g transform="translate(420,410)">
    <rect x="-52" y="15" width="104" height="155" rx="26" fill="#2563eb" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-38" r="50" fill="#ef4444" stroke="#111827" stroke-width="6"/>
    <polygon points="-32,-50 -6,-42 -26,-28" fill="#ffffff" stroke="#111827" stroke-width="4"/>
    <polygon points="32,-50 6,-42 26,-28" fill="#ffffff" stroke="#111827" stroke-width="4"/>
    <rect x="-132" y="25" width="84" height="24" rx="12" transform="rotate(14 -90 37)" fill="#ef4444" stroke="#111827" stroke-width="6"/>
    <rect x="48" y="25" width="84" height="24" rx="12" transform="rotate(-14 90 37)" fill="#ef4444" stroke="#111827" stroke-width="6"/>
  </g>
  <rect x="4" y="4" width="832" height="612" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_EXPECTATION_REALITY = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="620" viewBox="0 0 840 620">
  <defs>
    <linearGradient id="expBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#bae6fd"/>
    </linearGradient>
    <linearGradient id="realBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#475569"/>
    </linearGradient>
  </defs>
  <!-- Left Panel: Sunny Expectation -->
  <rect x="0" y="0" width="420" height="620" fill="url(#expBg)"/>
  <circle cx="210" cy="280" r="88" fill="#facc15" stroke="#111827" stroke-width="7"/>
  <!-- Cool Sunglasses Sun -->
  <rect x="155" y="255" width="46" height="26" rx="6" fill="#111827"/>
  <rect x="219" y="255" width="46" height="26" rx="6" fill="#111827"/>
  <line x1="201" y1="265" x2="219" y2="265" stroke="#111827" stroke-width="6"/>
  <path d="M180,312 Q210,340 240,312" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round"/>

  <!-- Right Panel: Stormy Chaos Reality -->
  <rect x="420" y="0" width="420" height="620" fill="url(#realBg)"/>
  <g transform="translate(630,275)">
    <circle cx="-55" cy="-10" r="56" fill="#64748b" stroke="#111827" stroke-width="6"/>
    <circle cx="55" cy="-10" r="56" fill="#64748b" stroke="#111827" stroke-width="6"/>
    <circle cx="0" cy="-35" r="68" fill="#64748b" stroke="#111827" stroke-width="6"/>
    <rect x="-70" y="-10" width="140" height="58" fill="#64748b"/>
    <!-- Dizzy Spiral Eyes & Lightning -->
    <circle cx="-28" cy="-12" r="14" fill="#ffffff" stroke="#111827" stroke-width="4"/>
    <circle cx="28" cy="-12" r="14" fill="#ffffff" stroke="#111827" stroke-width="4"/>
    <polygon points="0,48 -28,118 4,118 -16,188 38,100 6,100 28,48" fill="#facc15" stroke="#111827" stroke-width="5"/>
  </g>
  <line x1="420" y1="0" x2="420" y2="620" stroke="#111827" stroke-width="8"/>
  <rect x="4" y="4" width="832" height="612" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_BREAKING_NEWS = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="860" height="600" viewBox="0 0 860 600">
  <defs>
    <linearGradient id="newsDesk" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="860" height="600" fill="url(#newsDesk)"/>
  <!-- World Map Subtle Dots -->
  <circle cx="430" cy="210" r="165" fill="none" stroke="#3b82f6" stroke-width="3" opacity="0.35"/>
  <ellipse cx="430" cy="210" rx="85" ry="165" fill="none" stroke="#3b82f6" stroke-width="3" opacity="0.35"/>
  <line x1="265" y1="210" x2="595" y2="210" stroke="#3b82f6" stroke-width="3" opacity="0.35"/>

  <!-- News Anchor -->
  <g transform="translate(430,275)">
    <path d="M-115,180 L-85,68 C-55,35 55,35 85,68 L115,180 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="5"/>
    <polygon points="-32,48 32,48 0,130" fill="#ffffff"/>
    <polygon points="-9,62 9,62 12,120 0,138 -12,120" fill="#dc2626"/>
    <circle cx="0" cy="-18" r="54" fill="#fed7aa" stroke="#111827" stroke-width="5"/>
    <path d="M-52,-32 C-48,-82 48,-82 52,-32 C22,-52 -22,-52 -52,-32 Z" fill="#1e293b"/>
    <circle cx="-18" cy="-22" r="6" fill="#111827"/><circle cx="18" cy="-22" r="6" fill="#111827"/>
    <line x1="-14" y1="8" x2="14" y2="8" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- LIVE Badge -->
  <rect x="28" y="28" width="118" height="44" rx="8" fill="#dc2626"/>
  <circle cx="52" cy="50" r="8" fill="#ffffff"/>
  <text x="98" y="60" font-family="Arial, sans-serif" font-weight="900" font-size="24" fill="#ffffff" text-anchor="middle">LIVE</text>

  <!-- Lower Third Broadcast Graphics -->
  <rect x="0" y="420" width="860" height="58" fill="#dc2626"/>
  <text x="32" y="460" font-family="Arial, sans-serif" font-weight="900" font-size="32" fill="#ffffff" letter-spacing="2">⚡ BREAKING NEWS</text>
  <rect x="680" y="420" width="180" height="58" fill="#facc15"/>
  <text x="770" y="459" font-family="Arial, sans-serif" font-weight="900" font-size="26" fill="#111827" text-anchor="middle">URGENT</text>
  <rect x="0" y="478" width="860" height="122" fill="#f8fafc"/>
</svg>
`);

const SVG_SIDE_EYE_PUPPET = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="620" viewBox="0 0 840 620">
  <rect x="0" y="0" width="840" height="310" fill="#fef3c7"/>
  <rect x="0" y="310" width="840" height="310" fill="#fde68a"/>
  <line x1="0" y1="310" x2="840" y2="310" stroke="#111827" stroke-width="8"/>

  <!-- Top Panel: Nervous Side-Eye Looking Right -->
  <g transform="translate(260,165)">
    <circle cx="-85" cy="-12" r="28" fill="#b45309" stroke="#111827" stroke-width="6"/>
    <circle cx="85" cy="-12" r="28" fill="#b45309" stroke="#111827" stroke-width="6"/>
    <ellipse cx="0" cy="0" rx="88" ry="82" fill="#d97706" stroke="#111827" stroke-width="7"/>
    <ellipse cx="0" cy="14" rx="68" ry="52" fill="#fde68a"/>
    <circle cx="-26" cy="-12" r="22" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <circle cx="-12" cy="-12" r="9" fill="#111827"/>
    <circle cx="28" cy="-12" r="22" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <circle cx="42" cy="-12" r="9" fill="#111827"/>
    <line x1="-18" y1="36" x2="18" y2="36" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
  </g>

  <!-- Bottom Panel: Awkwardly Looking Straight Forward Pretending Nothing Happened -->
  <g transform="translate(260,475)">
    <circle cx="-85" cy="-12" r="28" fill="#b45309" stroke="#111827" stroke-width="6"/>
    <circle cx="85" cy="-12" r="28" fill="#b45309" stroke="#111827" stroke-width="6"/>
    <ellipse cx="0" cy="0" rx="88" ry="82" fill="#d97706" stroke="#111827" stroke-width="7"/>
    <ellipse cx="0" cy="14" rx="68" ry="52" fill="#fde68a"/>
    <circle cx="-26" cy="-12" r="22" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <circle cx="-38" cy="-12" r="9" fill="#111827"/>
    <circle cx="28" cy="-12" r="22" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <circle cx="16" cy="-12" r="9" fill="#111827"/>
    <line x1="-22" y1="36" x2="22" y2="36" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
  </g>
  <rect x="4" y="4" width="832" height="612" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_SMUG_THINKER = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="580" viewBox="0 0 840 580">
  <defs>
    <linearGradient id="cityNight" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#312e81"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="840" height="580" fill="url(#cityNight)"/>
  <!-- Glowing Genius Lightbulb Idea -->
  <circle cx="660" cy="150" r="54" fill="#fef08a" opacity="0.25"/>
  <circle cx="660" cy="150" r="32" fill="#facc15" stroke="#111827" stroke-width="5"/>
  <rect x="646" y="180" width="28" height="18" rx="4" fill="#94a3b8" stroke="#111827" stroke-width="4"/>

  <!-- Big-Brain Head-Tap Character -->
  <g transform="translate(405,310)">
    <path d="M-155,270 L-120,90 C-85,48 85,48 120,90 L155,270 Z" fill="#0f172a" stroke="#475569" stroke-width="6"/>
    <circle cx="0" cy="-15" r="88" fill="#b45309" stroke="#111827" stroke-width="7"/>
    <path d="M-84,-45 C-75,-125 75,-125 84,-45 C42,-72 -42,-72 -84,-45 Z" fill="#111827"/>
    <!-- Confident Raised Eyebrow & Smirk -->
    <path d="M-46,-40 L-14,-34 M12,-48 Q32,-62 52,-42" fill="none" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-28" cy="-18" r="9" fill="#111827"/><circle cx="30" cy="-18" r="9" fill="#111827"/>
    <path d="M-26,26 Q6,48 36,20" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
    <!-- Hand Tapping Temple -->
    <g transform="translate(88,-16) rotate(-18)">
      <rect x="-15" y="16" width="58" height="68" rx="18" fill="#b45309" stroke="#111827" stroke-width="6"/>
      <rect x="-46" y="-4" width="66" height="22" rx="11" fill="#b45309" stroke="#111827" stroke-width="6"/>
    </g>
  </g>
  <rect x="4" y="4" width="832" height="572" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_THREE_DRAGONS = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="880" height="600" viewBox="0 0 880 600">
  <defs>
    <linearGradient id="stormBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="880" height="600" fill="url(#stormBg)"/>
  <!-- Dragon 1 (Fierce Left) -->
  <g transform="translate(175,330)">
    <path d="M-50,270 L-35,45 L35,45 L50,270 Z" fill="#ca8a04" stroke="#111827" stroke-width="6"/>
    <polygon points="-62,-45 -95,-115 -22,-65" fill="#eab308" stroke="#111827" stroke-width="6"/>
    <polygon points="62,-45 95,-115 22,-65" fill="#eab308" stroke="#111827" stroke-width="6"/>
    <ellipse cx="0" cy="-10" rx="68" ry="62" fill="#eab308" stroke="#111827" stroke-width="7"/>
    <path d="M-42,-28 L-10,-14 M42,-28 L10,-14" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-24" cy="-8" r="8" fill="#ef4444"/><circle cx="24" cy="-8" r="8" fill="#ef4444"/>
    <path d="M-32,26 L-18,16 L0,26 L18,16 L32,26" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
  </g>
  <!-- Dragon 2 (Fierce Center) -->
  <g transform="translate(440,280)">
    <path d="M-55,320 L-38,45 L38,45 L55,320 Z" fill="#ca8a04" stroke="#111827" stroke-width="6"/>
    <polygon points="-66,-45 -102,-120 -24,-65" fill="#eab308" stroke="#111827" stroke-width="6"/>
    <polygon points="66,-45 102,-120 24,-65" fill="#eab308" stroke="#111827" stroke-width="6"/>
    <ellipse cx="0" cy="-10" rx="74" ry="68" fill="#eab308" stroke="#111827" stroke-width="7"/>
    <path d="M-44,-28 L-10,-14 M44,-28 L10,-14" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-24" cy="-8" r="9" fill="#ef4444"/><circle cx="24" cy="-8" r="9" fill="#ef4444"/>
    <path d="M-34,28 L-18,16 L0,28 L18,16 L34,28" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
  </g>
  <!-- Dragon 3 (Goofy Silly Derp Right) -->
  <g transform="translate(705,340)">
    <path d="M-48,260 L-34,45 L34,45 L48,260 Z" fill="#ca8a04" stroke="#111827" stroke-width="6"/>
    <polygon points="-58,-45 -82,-98 -18,-62" fill="#facc15" stroke="#111827" stroke-width="6"/>
    <polygon points="58,-45 82,-98 18,-62" fill="#facc15" stroke="#111827" stroke-width="6"/>
    <ellipse cx="0" cy="-10" rx="68" ry="62" fill="#facc15" stroke="#111827" stroke-width="7"/>
    <!-- Goofy cross-eyes -->
    <circle cx="-26" cy="-16" r="17" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <circle cx="-32" cy="-22" r="6" fill="#111827"/>
    <circle cx="26" cy="-12" r="17" fill="#ffffff" stroke="#111827" stroke-width="5"/>
    <circle cx="34" cy="-6" r="6" fill="#111827"/>
    <!-- Silly tongue sticking out -->
    <path d="M-24,22 Q0,38 24,22" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="14" cy="40" rx="14" ry="20" fill="#f472b6" stroke="#111827" stroke-width="5"/>
  </g>
  <rect x="4" y="4" width="872" height="592" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

const SVG_CLASSIC_BURST = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <defs>
    <radialGradient id="popBg" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#f472b6"/><stop offset="60%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#1e1b4b"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="800" height="800" fill="url(#popBg)"/>
  <g fill="#ffffff" opacity="0.14">
    <polygon points="400,400 0,0 200,0"/><polygon points="400,400 600,0 800,0"/>
    <polygon points="400,400 800,300 800,500"/><polygon points="400,400 800,800 600,800"/>
    <polygon points="400,400 200,800 0,800"/><polygon points="400,400 0,500 0,300"/>
  </g>
  <!-- Center Classic Cool Cartoon Character -->
  <circle cx="400" cy="400" r="150" fill="#facc15" stroke="#111827" stroke-width="10"/>
  <rect x="305" y="340" width="84" height="46" rx="12" fill="#111827"/>
  <rect x="411" y="340" width="84" height="46" rx="12" fill="#111827"/>
  <line x1="389" y1="358" x2="411" y2="358" stroke="#111827" stroke-width="10"/>
  <path d="M335,452 Q400,505 465,452" fill="none" stroke="#111827" stroke-width="10" stroke-linecap="round"/>
  <rect x="4" y="4" width="792" height="792" fill="none" stroke="#111827" stroke-width="8"/>
</svg>
`);

/**
 * 100% Original, Copyright-Free Meme Templates Pack
 * Built locally with zero external image hotlinking — safe for Google AdSense.
 */
export const ORIGINAL_MEME_TEMPLATES: MemeTemplate[] = [
  {
    id: 'approve-reject',
    name: 'Approve vs. Reject',
    subtitle: '2-panel nah / yes choice',
    url: SVG_APPROVE_REJECT,
    width: 800,
    height: 800,
    boxCount: 2,
    category: 'choices',
    featured: true,
    tags: ['drake', 'no', 'yes', 'approve', 'reject', 'prefer', 'choice', '2 panel'],
    suggestedTop: 'Writing boring documentation',
    suggestedBottom: 'Making memes in 10 seconds',
  },
  {
    id: 'two-buttons',
    name: 'Two Red Buttons',
    subtitle: 'Sweating hard decision',
    url: SVG_TWO_BUTTONS,
    width: 660,
    height: 900,
    boxCount: 3,
    category: 'choices',
    featured: true,
    tags: ['buttons', 'two', 'sweating', 'dilemma', 'choice', 'hard', 'decision'],
    suggestedTop: 'Sleep early',
    suggestedBottom: 'ME AT 3 AM',
  },
  {
    id: 'distracted-trio',
    name: 'Distracted Trio',
    subtitle: '3-character temptation',
    url: SVG_DISTRACTED_TRIO,
    width: 900,
    height: 600,
    boxCount: 3,
    category: 'choices',
    featured: true,
    tags: ['distracted', 'boyfriend', 'girlfriend', 'temptation', 'looking back', 'trio'],
    suggestedTop: 'NEW SIDE PROJECT',
    suggestedBottom: 'MY CURRENT TASKS',
  },
  {
    id: 'galaxy-brain',
    name: '4-Level Galaxy Brain',
    subtitle: 'Escalating genius IQ tiers',
    url: SVG_GALAXY_BRAIN,
    width: 760,
    height: 960,
    boxCount: 4,
    category: 'comics',
    featured: true,
    tags: ['expanding brain', 'galaxy', 'smart', 'iq', 'genius', '4 panel', 'levels'],
    suggestedTop: 'Reading the manual',
    suggestedBottom: 'It works on the first try',
  },
  {
    id: 'change-my-mind',
    name: 'Change My Mind',
    subtitle: 'Hot take debate table',
    url: SVG_CHANGE_MY_MIND,
    width: 840,
    height: 600,
    boxCount: 1,
    category: 'popular',
    featured: true,
    tags: ['change my mind', 'debate', 'table', 'coffee', 'opinion', 'hot take', 'sign'],
    suggestedTop: 'Dark mode is objectively better',
    suggestedBottom: '',
  },
  {
    id: 'draw-25',
    name: 'Or Draw 25 Cards',
    subtitle: 'Stubborn card challenge',
    url: SVG_DRAW_25,
    width: 800,
    height: 680,
    boxCount: 2,
    category: 'choices',
    featured: true,
    tags: ['uno', 'draw 25', 'cards', 'refuse', 'stubborn', 'game'],
    suggestedTop: 'Close 47 browser tabs\nor draw 25',
    suggestedBottom: 'ME',
  },
  {
    id: 'trade-offer',
    name: 'Trade Offer',
    subtitle: 'I receive / You receive deal',
    url: SVG_TRADE_OFFER,
    width: 720,
    height: 860,
    boxCount: 2,
    category: 'business',
    featured: true,
    tags: ['trade offer', 'deal', 'i receive', 'you receive', 'negotiation', 'suit'],
    suggestedTop: 'COFFEE',
    suggestedBottom: 'FUNCTIONING HUMAN',
  },
  {
    id: 'everything-fine',
    name: 'Everything Is Fine',
    subtitle: 'Calm coffee in chaos',
    url: SVG_EVERYTHING_FINE,
    width: 840,
    height: 560,
    boxCount: 2,
    category: 'reaction',
    featured: true,
    tags: ['this is fine', 'dog', 'fire', 'coffee', 'chaos', 'burning', 'calm'],
    suggestedTop: '47 UNREAD NOTIFICATIONS',
    suggestedBottom: 'THIS IS FINE',
  },
  {
    id: 'always-has-been',
    name: 'Always Has Been',
    subtitle: 'Space plot-twist reveal',
    url: SVG_ALWAYS_HAS_BEEN,
    width: 900,
    height: 540,
    boxCount: 2,
    category: 'popular',
    featured: true,
    tags: ['astronaut', 'space', 'earth', 'always', 'plot twist', 'wait'],
    suggestedTop: 'WAIT, IT WAS ALL A MEME?',
    suggestedBottom: 'ALWAYS HAS BEEN',
  },
  {
    id: 'stonks-chart',
    name: 'Mega Stonks Chart',
    subtitle: 'Finance & big wins',
    url: SVG_STONKS,
    width: 840,
    height: 560,
    boxCount: 2,
    category: 'business',
    featured: true,
    tags: ['stonks', 'stocks', 'chart', 'profit', 'finance', 'business', 'money'],
    suggestedTop: 'WHEN YOUR FREE SIDE PROJECT',
    suggestedBottom: 'GETS ITS FIRST 100 USERS: STONKS',
  },
  {
    id: 'absolute-masterpiece',
    name: 'Absolute Masterpiece',
    subtitle: 'Dramatic cinema reaction',
    url: SVG_ABSOLUTE_MASTERPIECE,
    width: 840,
    height: 640,
    boxCount: 2,
    category: 'reaction',
    featured: true,
    tags: ['cinema', 'absolute', 'masterpiece', 'peak', 'hands up', 'applause'],
    suggestedTop: 'WHEN THE CODE COMPILES FIRST TRY',
    suggestedBottom: 'ABSOLUTE MASTERPIECE',
  },
  {
    id: 'classy-upgrade',
    name: 'Casual vs. Fancy',
    subtitle: 'Tuxedo & monocle upgrade',
    url: SVG_CLASSY_UPGRADE,
    width: 800,
    height: 700,
    boxCount: 2,
    category: 'choices',
    featured: true,
    tags: ['tuxedo', 'fancy', 'classy', 'pooh', 'upgrade', 'monocle', 'bear'],
    suggestedTop: 'Googling the error message',
    suggestedBottom: 'Conducting technical research',
  },
  {
    id: 'buff-vs-tiny',
    name: 'Buff Champ vs. Tiny Pup',
    subtitle: 'Strong vs. weak comparison',
    url: SVG_BUFF_VS_TINY,
    width: 880,
    height: 620,
    boxCount: 4,
    category: 'choices',
    tags: ['doge', 'cheems', 'buff', 'strong', 'weak', 'dog', 'vs', 'comparison'],
    suggestedTop: 'ME IN MY HEAD',
    suggestedBottom: 'pls no phone calls',
  },
  {
    id: 'panic-calm-panic',
    name: 'Panik / Kalm / Panik',
    subtitle: '3-panel rollercoaster mood',
    url: SVG_PANIC_CALM_PANIC,
    width: 720,
    height: 900,
    boxCount: 3,
    category: 'comics',
    tags: ['panik', 'kalm', 'panic', 'calm', 'mood', '3 panel', 'rollercoaster'],
    suggestedTop: 'Cannot find my phone',
    suggestedBottom: 'Battery is at 1%',
  },
  {
    id: 'clown-steps',
    name: '4-Step Clown Mode',
    subtitle: 'Escalating self-delusion',
    url: SVG_CLOWN_STEPS,
    width: 760,
    height: 960,
    boxCount: 4,
    category: 'comics',
    tags: ['clown', 'makeup', '4 panel', 'steps', 'fool', 'delusion'],
    suggestedTop: 'Just checking my phone for 2 mins',
    suggestedBottom: 'It is now 4:00 AM',
  },
  {
    id: 'boardroom-pitch',
    name: 'Boardroom Meeting',
    subtitle: 'Honest idea out the window',
    url: SVG_BOARDROOM,
    width: 760,
    height: 840,
    boxCount: 4,
    category: 'business',
    tags: ['boardroom', 'meeting', 'boss', 'window', 'work', 'office', 'suggestion'],
    suggestedTop: 'How do we grow faster?',
    suggestedBottom: 'Make it genuinely useful!',
  },
  {
    id: 'exit-ramp',
    name: 'Highway Exit Swerve',
    subtitle: 'Hard right drift choice',
    url: SVG_EXIT_RAMP,
    width: 820,
    height: 720,
    boxCount: 3,
    category: 'choices',
    tags: ['car', 'highway', 'exit', 'drift', 'swerve', 'ramp', 'choice'],
    suggestedTop: 'Being productive',
    suggestedBottom: 'ME',
  },
  {
    id: 'four-panel-twist',
    name: 'For The Better, Right?',
    subtitle: '4-panel hopeful-to-worried',
    url: SVG_FOUR_PANEL_TWIST,
    width: 800,
    height: 800,
    boxCount: 3,
    category: 'comics',
    tags: ['4 panel', 'right', 'twist', 'anakin', 'padme', 'worried'],
    suggestedTop: 'I pushed straight to prod',
    suggestedBottom: 'You tested it first, right?!',
  },
  {
    id: 'epic-handshake',
    name: 'Epic Unity Handshake',
    subtitle: 'Two sides agreeing',
    url: SVG_EPIC_HANDSHAKE,
    width: 880,
    height: 600,
    boxCount: 3,
    category: 'choices',
    tags: ['handshake', 'unity', 'agree', 'arms', 'biceps', 'team'],
    suggestedTop: 'CATS',
    suggestedBottom: 'SLEEPING ALL DAY',
  },
  {
    id: 'yelling-vs-cat',
    name: 'Yelling vs. Unbothered Cat',
    subtitle: 'Dramatic argument vs. chill cat',
    url: SVG_YELLING_VS_CAT,
    width: 880,
    height: 540,
    boxCount: 2,
    category: 'reaction',
    tags: ['cat', 'yelling', 'woman', 'dinner', 'salad', 'unbothered', 'argument'],
    suggestedTop: 'MY ALARM AT 7:00 AM',
    suggestedBottom: 'ME STARING AT THE CEILING',
  },
  {
    id: 'waiting-bench',
    name: 'Waiting Skeleton Bench',
    subtitle: 'Waiting forever at dusk',
    url: SVG_WAITING_BENCH,
    width: 700,
    height: 780,
    boxCount: 2,
    category: 'reaction',
    tags: ['skeleton', 'bench', 'waiting', 'forever', 'patient'],
    suggestedTop: 'STILL WAITING FOR',
    suggestedBottom: 'THAT 5-MINUTE MEETING TO END',
  },
  {
    id: 'shocked-mascot',
    name: 'Shocked :O Mascot',
    subtitle: 'Predictable surprise face',
    url: SVG_SHOCKED_MASCOT,
    width: 760,
    height: 720,
    boxCount: 2,
    category: 'reaction',
    tags: ['surprised', 'shocked', 'yellow', 'mascot', 'pikachu', 'face'],
    suggestedTop: 'STAYS UP UNTIL 3 AM',
    suggestedBottom: 'WAKES UP TIRED :O',
  },
  {
    id: 'triple-pointing',
    name: 'Triple Hero Pointing',
    subtitle: 'Everyone blaming each other',
    url: SVG_TRIPLE_POINTING,
    width: 840,
    height: 620,
    boxCount: 3,
    category: 'reaction',
    tags: ['pointing', 'blame', 'triple', 'heroes', 'same', 'spiderman'],
    suggestedTop: 'FRONTEND',
    suggestedBottom: 'DEVOPS',
  },
  {
    id: 'expectation-reality',
    name: 'Expectation vs. Reality',
    subtitle: 'Sunny plan vs. stormy chaos',
    url: SVG_EXPECTATION_REALITY,
    width: 840,
    height: 620,
    boxCount: 2,
    category: 'choices',
    tags: ['expectation', 'reality', 'vs', 'sun', 'storm', 'comparison'],
    suggestedTop: 'MY WEEKEND PLAN',
    suggestedBottom: 'WHAT ACTUALLY HAPPENED',
  },
  {
    id: 'breaking-news',
    name: 'Breaking News Live',
    subtitle: 'Broadcast headline card',
    url: SVG_BREAKING_NEWS,
    width: 860,
    height: 600,
    boxCount: 2,
    category: 'business',
    tags: ['breaking news', 'tv', 'broadcast', 'live', 'headline', 'ticker'],
    suggestedTop: 'LOCAL HUMAN FINISHES TASK BEFORE DEADLINE',
    suggestedBottom: 'SCIENTISTS BAFFLED BY SUDDEN PRODUCTIVITY',
  },
  {
    id: 'side-eye-puppet',
    name: 'Awkward Side-Eye',
    subtitle: 'Looking away guiltily',
    url: SVG_SIDE_EYE_PUPPET,
    width: 840,
    height: 620,
    boxCount: 2,
    category: 'reaction',
    tags: ['side eye', 'puppet', 'monkey', 'guilty', 'awkward', 'looking away'],
    suggestedTop: 'WHO BROKE THE COFFEE MACHINE?',
    suggestedBottom: 'ME LOOKING AWAY SLOWLY',
  },
  {
    id: 'smug-thinker',
    name: 'Big Brain Head-Tap',
    subtitle: 'Clever loophole logic',
    url: SVG_SMUG_THINKER,
    width: 840,
    height: 580,
    boxCount: 2,
    category: 'popular',
    tags: ['smart', 'thinking', 'head tap', 'roll safe', 'logic', 'loophole'],
    suggestedTop: "CAN'T HAVE BUGS IN YOUR CODE",
    suggestedBottom: "IF YOU DON'T WRITE ANY CODE",
  },
  {
    id: 'three-dragons',
    name: 'Two Serious, One Goofy',
    subtitle: '3-headed squad contrast',
    url: SVG_THREE_DRAGONS,
    width: 880,
    height: 600,
    boxCount: 3,
    category: 'reaction',
    tags: ['dragon', 'three', 'goofy', 'serious', 'squad', 'derp'],
    suggestedTop: 'SERIOUS FRIEND #1',
    suggestedBottom: 'ME IN THE PHOTO',
  },
  {
    id: 'classic-burst',
    name: 'Classic Pop-Art Reaction',
    subtitle: 'Classic top & bottom macro',
    url: SVG_CLASSIC_BURST,
    width: 800,
    height: 800,
    boxCount: 2,
    category: 'popular',
    tags: ['classic', 'macro', 'sunglasses', 'cool', 'pop art', 'comic'],
    suggestedTop: 'WHEN YOUR MEME SITE',
    suggestedBottom: 'IS 100% COPYRIGHT-FREE',
  },
];

export function getFeaturedOriginalTemplates(): MemeTemplate[] {
  return ORIGINAL_MEME_TEMPLATES.filter((t) => t.featured);
}

export function searchOriginalTemplates(
  query: string,
  category: TemplateCategory = 'all'
): MemeTemplate[] {
  const q = query.trim().toLowerCase();
  return ORIGINAL_MEME_TEMPLATES.filter((tpl) => {
    if (category !== 'all' && tpl.category !== category) {
      return false;
    }
    if (!q) return true;
    const inName = tpl.name.toLowerCase().includes(q);
    const inSub = tpl.subtitle.toLowerCase().includes(q);
    const inTags = tpl.tags.some((tag) => tag.toLowerCase().includes(q));
    return inName || inSub || inTags;
  });
}
