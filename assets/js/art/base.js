// Ilustrações vetoriais dos produtos das lojas de DEMONSTRAÇÃO (fictícias, sem fotos de terceiros).
// Cada função devolve o conteúdo de um <svg viewBox="0 0 400 500">; `p` prefixa os ids para poder combinar várias numa cena.

export const lg = (id, stops, x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
export const shade = (hex, amt) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, v + amt));
  return '#' + ((1 << 24) + (c(n >> 16) << 16) + (c((n >> 8) & 255) << 8) + c(n & 255)).toString(16).slice(1);
};
export const base = (p) => `<filter id="${p}blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>`;
export const shadow = (p, cx, cy, rx, o = 0.18) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx * 0.11}" fill="#000" opacity="${o}" filter="url(#${p}blur)"/>`;
export const shine = (p) => lg(`${p}shine`, [[0, '#fff', 0.35], [0.45, '#fff', 0.05], [1, '#000', 0.12]], 1, 1);

/* ------------------------------ MODA ------------------------------ */
const G = {
  dress: '<path d="M41 22 L45 12 M59 22 L55 12" stroke="D" stroke-width="2.4" fill="none"/><path d="M40 22 Q50 30 60 22 L62 44 Q63 50 60 54 L76 106 Q50 114 24 106 L40 54 Q37 50 38 44 Z" fill="C"/><path d="M39 50 Q50 56 61 50" stroke="D" stroke-width="2" fill="none"/>',
  dress2: '<path d="M38 18 Q50 26 62 18 L66 30 L62 58 L66 106 Q50 110 34 106 L38 58 L34 30 Z" fill="C"/><path d="M40 40 V100 M46 40 V104 M54 40 V104 M60 40 V100" stroke="D" stroke-width="1" opacity=".5"/>',
  top: '<path d="M30 28 L43 19 Q50 27 57 19 L70 28 L82 52 L71 57 L66 46 L66 96 L34 96 L34 46 L29 57 L18 52 Z" fill="C"/><path d="M43 19 Q50 27 57 19" stroke="D" stroke-width="2" fill="none"/>',
  pants: '<path d="M33 16 L67 16 L74 108 L55 108 L50 44 L45 108 L26 108 Z" fill="C"/><path d="M33 24 H67" stroke="D" stroke-width="2.4"/><path d="M42 26 L43 44 M58 26 L57 44" stroke="D" stroke-width="1.4" opacity=".6"/>',
  skirt: '<rect x="36" y="22" width="28" height="7" rx="2" fill="D"/><path d="M36 29 L64 29 L78 100 Q50 108 22 100 Z" fill="C"/><path d="M42 30 L34 102 M48 30 L45 104 M52 30 L55 104 M58 30 L66 102" stroke="D" stroke-width="1.2" opacity=".55"/>',
  set: '<path d="M32 16 L44 10 Q50 16 56 10 L68 16 L76 32 L68 36 L65 28 L65 48 L35 48 L35 28 L32 36 L24 32 Z" fill="C"/><path d="M35 56 L65 56 L72 104 Q50 110 28 104 Z" fill="C"/><rect x="35" y="56" width="30" height="5" fill="D"/>',
  bag: '<path d="M38 46 Q38 22 50 22 Q62 22 62 46" stroke="#C9A24A" stroke-width="2.4" fill="none"/><path d="M24 46 L76 46 L80 96 L20 96 Z" fill="C"/><path d="M27 56 L73 92 M27 76 L52 96 M44 46 L78 76 M60 46 L79 62 M73 56 L27 92 M73 76 L48 96 M56 46 L22 76 M40 46 L21 62" stroke="D" stroke-width="1" opacity=".6"/><rect x="45" y="50" width="10" height="6" rx="1.5" fill="#C9A24A"/>',
  hat: '<ellipse cx="50" cy="74" rx="38" ry="12" fill="C"/><path d="M33 72 Q34 44 50 44 Q66 44 67 72 Q50 78 33 72 Z" fill="C"/><path d="M33.5 66 Q50 72 66.5 66 L67 72 Q50 78 33 72 Z" fill="D"/>',
};
export const garment = (shape, color) => (p) => {
  const body = G[shape].replace(/"C"/g, `"${color}"`).replace(/"D"/g, `"${shade(color, -45)}"`);
  const glow = G[shape].replace(/fill="C"/g, `fill="url(#${p}shine)"`).replace(/"D"/g, '"none"').replace(/fill="#C9A24A"/g, 'fill="none"').replace(/stroke="[^"]*"/g, 'stroke="none"');
  return `<defs>${base(p)}${shine(p)}</defs>${shadow(p, 200, 448, 120)}<g transform="translate(40 34) scale(3.2)">${body}${glow}</g>`;
};

/* --------------------------- PERFUMARIA --------------------------- */
export const perfume = ({ glass, liquid, cap = '#1E1A17', label = 'ÂMBAR', sub = 'EAU DE PARFUM', w = 180, h = 220, tall = false }) => (p) => {
  const H = tall ? h + 60 : h, x = 200 - w / 2, y = 440 - H;
  return `<defs>${base(p)}${lg(`${p}g`, [[0, shade(glass, 30)], [0.5, glass], [1, shade(glass, -30)]], 1, 0)}${lg(`${p}l`, [[0, shade(liquid, 20)], [1, shade(liquid, -25)]])}${lg(`${p}c`, [[0, shade(cap, 50)], [0.5, cap], [1, shade(cap, -20)]], 1, 0)}</defs>
  ${shadow(p, 200, 446, w * 0.62)}
  <rect x="${x}" y="${y}" width="${w}" height="${H}" rx="22" fill="url(#${p}g)" opacity=".95"/>
  <rect x="${x + 12}" y="${y + 34}" width="${w - 24}" height="${H - 46}" rx="14" fill="url(#${p}l)" opacity=".85"/>
  <rect x="${x + 18}" y="${y + 14}" width="14" height="${H - 30}" rx="7" fill="#fff" opacity=".35"/>
  <rect x="${200 - 22}" y="${y - 26}" width="44" height="30" fill="${shade(glass, -10)}" opacity=".9"/>
  <rect x="${200 - 46}" y="${y - 96}" width="92" height="74" rx="10" fill="url(#${p}c)"/>
  <rect x="${200 - 40}" y="${y - 90}" width="8" height="62" rx="4" fill="#fff" opacity=".25"/>
  <rect x="${200 - w / 2 + 34}" y="${y + H / 2 - 30}" width="${w - 68}" height="62" rx="4" fill="#FBF7F0" opacity=".92"/>
  <text x="200" y="${y + H / 2 + 2}" text-anchor="middle" font-family="Georgia, serif" font-size="20" letter-spacing="3" fill="#2A211B">${label}</text>
  <text x="200" y="${y + H / 2 + 22}" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" letter-spacing="2" fill="#6B5D52">${sub}</text>`;
};
export const lipstick = (color) => (p) => `<defs>${base(p)}${lg(`${p}gold`, [[0, '#F5DFA3'], [0.5, '#C9A24A'], [1, '#8C6A22']], 1, 0)}${lg(`${p}lip`, [[0, shade(color, 30)], [1, shade(color, -30)]], 1, 0)}</defs>
  ${shadow(p, 200, 446, 130)}
  <rect x="150" y="250" width="70" height="190" rx="8" fill="url(#${p}gold)"/>
  <rect x="156" y="190" width="58" height="66" fill="url(#${p}gold)" opacity=".85"/>
  <path d="M162 190 L162 120 L208 92 L208 190 Z" fill="url(#${p}lip)"/>
  <rect x="236" y="300" width="74" height="140" rx="8" fill="#1E1A17"/><rect x="244" y="306" width="8" height="128" rx="4" fill="#fff" opacity=".2"/>
  <rect x="150" y="300" width="70" height="6" fill="#000" opacity=".15"/>`;
export const dropper = (glass = '#9C5A1C') => (p) => `<defs>${base(p)}${lg(`${p}g`, [[0, shade(glass, 35)], [0.5, glass], [1, shade(glass, -35)]], 1, 0)}</defs>
  ${shadow(p, 200, 446, 110)}
  <path d="M130 250 Q130 210 170 206 L230 206 Q270 210 270 250 L270 420 Q270 440 250 440 L150 440 Q130 440 130 420 Z" fill="url(#${p}g)"/>
  <rect x="142" y="226" width="12" height="190" rx="6" fill="#fff" opacity=".3"/>
  <rect x="158" y="290" width="84" height="96" rx="4" fill="#FBF7F0"/>
  <text x="200" y="332" text-anchor="middle" font-family="Georgia, serif" font-size="16" fill="#2A211B">SÉRUM</text>
  <text x="200" y="352" text-anchor="middle" font-family="Arial" font-size="7" letter-spacing="1" fill="#6B5D52">VIT. C · 30 ml</text>
  <rect x="172" y="170" width="56" height="40" rx="4" fill="#1E1A17"/>
  <path d="M180 170 Q176 96 200 92 Q224 96 220 170 Z" fill="#2A2420"/><ellipse cx="193" cy="120" rx="5" ry="16" fill="#fff" opacity=".18"/>`;
export const jar = (body = '#F3E6DA', lid = '#C8A27A', text = 'HIDRATANTE') => (p) => `<defs>${base(p)}${lg(`${p}b`, [[0, shade(body, 12)], [0.5, body], [1, shade(body, -22)]], 1, 0)}${lg(`${p}l`, [[0, shade(lid, 30)], [0.5, lid], [1, shade(lid, -30)]], 1, 0)}</defs>
  ${shadow(p, 200, 446, 150)}
  <path d="M80 290 L80 420 Q80 442 110 442 L290 442 Q320 442 320 420 L320 290 Z" fill="url(#${p}b)"/>
  <ellipse cx="200" cy="290" rx="120" ry="18" fill="${shade(body, -30)}"/>
  <rect x="72" y="230" width="256" height="62" rx="12" fill="url(#${p}l)"/><rect x="84" y="236" width="10" height="50" rx="5" fill="#fff" opacity=".3"/>
  <text x="200" y="372" text-anchor="middle" font-family="Georgia, serif" font-size="22" letter-spacing="4" fill="#3B2E26">${text}</text>
  <text x="200" y="394" text-anchor="middle" font-family="Arial" font-size="9" letter-spacing="2" fill="#7A6A5E">MANTEIGA DE KARITÉ · 250 g</text>`;
export const giftbox = (box = '#2B2B2B', ribbon = '#C9A24A') => (p) => `<defs>${base(p)}${lg(`${p}b`, [[0, shade(box, 25)], [1, shade(box, -20)]], 1, 1)}</defs>
  ${shadow(p, 200, 446, 160)}
  <rect x="70" y="250" width="260" height="190" rx="6" fill="url(#${p}b)"/>
  <rect x="58" y="214" width="284" height="50" rx="6" fill="${shade(box, 15)}"/>
  <rect x="186" y="214" width="28" height="226" fill="${ribbon}"/><rect x="58" y="232" width="284" height="14" fill="${shade(ribbon, -15)}" opacity=".6"/>
  <path d="M200 214 Q150 160 140 196 Q136 222 200 214 Z" fill="${ribbon}"/><path d="M200 214 Q250 160 260 196 Q264 222 200 214 Z" fill="${shade(ribbon, -12)}"/>
  <circle cx="200" cy="212" r="12" fill="${shade(ribbon, -25)}"/>`;
export const oilBottle = (glass = '#E7B85C', cap = '#2A2420') => (p) => `<defs>${base(p)}${lg(`${p}g`, [[0, shade(glass, 40)], [0.5, glass], [1, shade(glass, -30)]], 1, 0)}</defs>
  ${shadow(p, 200, 446, 130)}
  <circle cx="200" cy="330" r="112" fill="url(#${p}g)" opacity=".95"/>
  <ellipse cx="160" cy="290" rx="18" ry="46" fill="#fff" opacity=".28" transform="rotate(25 160 290)"/>
  <rect x="176" y="180" width="48" height="50" fill="${shade(glass, -20)}"/>
  <rect x="166" y="124" width="68" height="62" rx="10" fill="${cap}"/>
  <rect x="140" y="312" width="120" height="44" rx="4" fill="#FBF7F0" opacity=".9"/>
  <text x="200" y="340" text-anchor="middle" font-family="Georgia, serif" font-size="15" letter-spacing="2" fill="#3B2E26">ÓLEO CORPORAL</text>`;

/* --------------------------- ELETRÔNICOS --------------------------- */
export const headphones = (c = '#1F2328', cushion = '#3A3F46') => (p) => `<defs>${base(p)}${lg(`${p}c`, [[0, shade(c, 40)], [0.5, c], [1, shade(c, -15)]], 1, 1)}</defs>
  ${shadow(p, 200, 448, 150)}
  <path d="M96 300 Q96 110 200 110 Q304 110 304 300" fill="none" stroke="${c}" stroke-width="22" stroke-linecap="round"/>
  <path d="M110 250 Q118 140 200 136" fill="none" stroke="#fff" stroke-width="4" opacity=".18" stroke-linecap="round"/>
  <rect x="62" y="270" width="80" height="150" rx="38" fill="url(#${p}c)"/><rect x="128" y="282" width="26" height="126" rx="12" fill="${cushion}"/>
  <rect x="258" y="270" width="80" height="150" rx="38" fill="url(#${p}c)"/><rect x="246" y="282" width="26" height="126" rx="12" fill="${cushion}"/>
  <circle cx="100" cy="345" r="6" fill="#5FD2A1"/>`;
export const earbuds = (c = '#F5F6F7') => (p) => `<defs>${base(p)}${lg(`${p}c`, [[0, '#fff'], [1, '#D8DCE1']], 1, 1)}</defs>
  ${shadow(p, 190, 448, 140)}
  <rect x="90" y="250" width="200" height="190" rx="70" fill="url(#${p}c)"/><path d="M92 312 H288" stroke="#C3C8CF" stroke-width="3"/>
  <rect x="180" y="380" width="20" height="6" rx="3" fill="#9AA2AC"/>
  <g transform="translate(270 150) rotate(18)"><circle r="30" fill="url(#${p}c)"/><rect x="-10" y="18" width="20" height="78" rx="10" fill="url(#${p}c)"/><circle r="12" fill="#2B2F36"/></g>
  <g transform="translate(130 160) rotate(-14)"><circle r="30" fill="url(#${p}c)"/><rect x="-10" y="18" width="20" height="78" rx="10" fill="url(#${p}c)"/><circle r="12" fill="#2B2F36"/></g>`;
export const watch = (strap = '#E5572F') => (p) => `<defs>${base(p)}${lg(`${p}s`, [[0, shade(strap, 25)], [1, shade(strap, -20)]], 1, 0)}</defs>
  ${shadow(p, 200, 452, 100)}
  <rect x="146" y="40" width="108" height="140" rx="20" fill="url(#${p}s)"/><rect x="146" y="320" width="108" height="140" rx="20" fill="url(#${p}s)"/>
  <rect x="120" y="150" width="160" height="196" rx="46" fill="#1C1F24"/><rect x="134" y="166" width="132" height="164" rx="34" fill="#05070A"/>
  <text x="200" y="244" text-anchor="middle" font-family="Arial" font-weight="700" font-size="44" fill="#fff">10:09</text>
  <text x="200" y="272" text-anchor="middle" font-family="Arial" font-size="13" fill="${strap}">8.432 passos</text>
  <rect x="280" y="210" width="10" height="40" rx="4" fill="#3A3F46"/>`;
export const phoneCase = (c = '#7FA8D8') => (p) => `<defs>${base(p)}${lg(`${p}c`, [[0, shade(c, 30)], [1, shade(c, -20)]], 1, 1)}</defs>
  ${shadow(p, 200, 452, 110)}
  <rect x="110" y="40" width="180" height="400" rx="44" fill="url(#${p}c)"/>
  <rect x="122" y="52" width="10" height="376" rx="5" fill="#fff" opacity=".25"/>
  <rect x="132" y="64" width="96" height="104" rx="26" fill="${shade(c, -25)}"/>
  <circle cx="160" cy="92" r="17" fill="#1C1F24"/><circle cx="160" cy="140" r="17" fill="#1C1F24"/><circle cx="202" cy="116" r="17" fill="#1C1F24"/>
  <circle cx="160" cy="92" r="7" fill="#3D4A5C"/><circle cx="160" cy="140" r="7" fill="#3D4A5C"/><circle cx="202" cy="116" r="7" fill="#3D4A5C"/>`;
export const charger = () => (p) => `<defs>${base(p)}${lg(`${p}c`, [[0, '#fff'], [1, '#D9DDE2']], 1, 1)}</defs>
  ${shadow(p, 220, 448, 150)}
  <path d="M200 300 C 200 400, 330 380, 320 300 S 220 200, 300 180" fill="none" stroke="#F2F3F5" stroke-width="14" stroke-linecap="round"/>
  <path d="M200 300 C 200 400, 330 380, 320 300 S 220 200, 300 180" fill="none" stroke="#C9CED4" stroke-width="2" opacity=".6"/>
  <rect x="286" y="150" width="30" height="46" rx="6" fill="#E9EBEE" transform="rotate(20 300 170)"/>
  <rect x="96" y="190" width="150" height="150" rx="26" fill="url(#${p}c)"/>
  <rect x="140" y="150" width="14" height="44" rx="3" fill="#B8BEC6"/><rect x="190" y="150" width="14" height="44" rx="3" fill="#B8BEC6"/>
  <rect x="150" y="300" width="44" height="14" rx="7" fill="#2B2F36"/>
  <text x="171" y="262" text-anchor="middle" font-family="Arial" font-weight="700" font-size="22" fill="#8A929C">20W</text>`;
export const speaker = (c = '#2F4A3A') => (p) => `<defs>${base(p)}${lg(`${p}c`, [[0, shade(c, 30)], [0.5, c], [1, shade(c, -25)]], 1, 0)}<pattern id="${p}dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.4" fill="#000" opacity=".25"/></pattern></defs>
  ${shadow(p, 200, 450, 130)}
  <rect x="110" y="110" width="180" height="330" rx="90" fill="url(#${p}c)"/>
  <rect x="110" y="170" width="180" height="230" fill="url(#${p}dots)"/>
  <rect x="126" y="130" width="12" height="290" rx="6" fill="#fff" opacity=".18"/>
  <rect x="170" y="124" width="60" height="16" rx="8" fill="${shade(c, -40)}"/><circle cx="185" cy="132" r="4" fill="#9BE7B9"/>
  <text x="200" y="300" text-anchor="middle" font-family="Arial" font-weight="700" font-size="24" letter-spacing="4" fill="#fff" opacity=".85">VOLT</text>`;
export const powerbank = (c = '#202428') => (p) => `<defs>${base(p)}${lg(`${p}c`, [[0, shade(c, 40)], [1, shade(c, -10)]], 1, 1)}</defs>
  ${shadow(p, 200, 452, 120)}
  <rect x="120" y="70" width="160" height="370" rx="30" fill="url(#${p}c)"/><rect x="132" y="84" width="10" height="342" rx="5" fill="#fff" opacity=".15"/>
  ${[0, 1, 2, 3].map((i) => `<circle cx="${170 + i * 20}" cy="380" r="5" fill="${i < 3 ? '#4FD18B' : '#3A3F46'}"/>`).join('')}
  <rect x="178" y="70" width="44" height="10" rx="4" fill="#0B0D10"/>
  <text x="200" y="250" text-anchor="middle" font-family="Arial" font-weight="700" font-size="30" fill="#fff" opacity=".85">10.000</text>
  <text x="200" y="276" text-anchor="middle" font-family="Arial" font-size="13" letter-spacing="3" fill="#fff" opacity=".55">mAh</text>`;
export const cable = (c = '#E5572F') => (p) => `<defs>${base(p)}</defs>
  ${shadow(p, 200, 448, 140)}
  ${[0, 1, 2, 3].map((i) => `<ellipse cx="200" cy="${300 - i * 8}" rx="${120 - i * 10}" ry="${70 - i * 6}" fill="none" stroke="${shade(c, -i * 8)}" stroke-width="12"/>`).join('')}
  <path d="M300 300 Q340 330 320 400" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>
  <rect x="300" y="390" width="40" height="60" rx="10" fill="#E9EBEE" transform="rotate(-15 320 420)"/><rect x="310" y="440" width="20" height="12" rx="3" fill="#B8BEC6" transform="rotate(-15 320 420)"/>
  <path d="M100 280 Q60 230 90 170" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>
  <rect x="68" y="110" width="40" height="64" rx="10" fill="#E9EBEE" transform="rotate(10 88 140)"/>`;

/* --------------------------- CASA & PRESENTES --------------------------- */
export const mug = (c = '#E9D8C4', band = '#2F6B4F') => (p) => `<defs>${base(p)}${lg(`${p}c`, [[0, shade(c, 15)], [0.55, c], [1, shade(c, -25)]], 1, 0)}</defs>
  ${shadow(p, 190, 448, 130)}
  <path d="M268 250 Q340 250 336 320 Q332 384 262 384" fill="none" stroke="${shade(c, -15)}" stroke-width="26"/>
  <path d="M90 200 L290 200 L280 420 Q278 440 256 440 L124 440 Q102 440 100 420 Z" fill="url(#${p}c)"/>
  <ellipse cx="190" cy="200" rx="100" ry="18" fill="${shade(c, -35)}"/><ellipse cx="190" cy="204" rx="88" ry="12" fill="#5A3B2A"/>
  <rect x="96" y="300" width="188" height="22" fill="${band}" opacity=".85"/>
  <path d="M160 170 Q150 140 165 120 Q178 100 168 76 M200 170 Q190 140 205 120 Q218 100 208 76" fill="none" stroke="#B9B2A8" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
export const candle = (glass = '#D9C8A8') => (p) => `<defs>${base(p)}${lg(`${p}g`, [[0, shade(glass, 25)], [0.5, glass], [1, shade(glass, -25)]], 1, 0)}<radialGradient id="${p}glow"><stop offset="0" stop-color="#FFD27A" stop-opacity=".9"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient></defs>
  ${shadow(p, 200, 448, 130)}
  <circle cx="200" cy="170" r="80" fill="url(#${p}glow)"/>
  <rect x="100" y="230" width="200" height="210" rx="20" fill="url(#${p}g)" opacity=".95"/>
  <ellipse cx="200" cy="248" rx="88" ry="14" fill="#F5EFE3"/>
  <path d="M200 236 L200 214" stroke="#2A2420" stroke-width="4"/><path d="M200 214 Q186 196 200 160 Q214 196 200 214 Z" fill="#FFB347"/><path d="M200 210 Q193 198 200 180 Q207 198 200 210 Z" fill="#FFF1C9"/>
  <rect x="130" y="320" width="140" height="66" rx="4" fill="#FBF7F0"/>
  <text x="200" y="350" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#2A211B">Alecrim</text>
  <text x="200" y="370" text-anchor="middle" font-family="Arial" font-size="8" letter-spacing="2" fill="#6B5D52">VELA AROMÁTICA</text>`;
export const plant = (vase = '#D97C5B') => (p) => `<defs>${base(p)}${lg(`${p}v`, [[0, shade(vase, 25)], [0.5, vase], [1, shade(vase, -30)]], 1, 0)}${lg(`${p}leaf`, [[0, '#6BAA75'], [1, '#2F6B4F']], 1, 1)}</defs>
  ${shadow(p, 200, 448, 120)}
  ${[[-50, 260, -35], [40, 250, 30], [-10, 220, -5], [70, 290, 55], [-80, 300, -60], [10, 240, 15]].map(([dx, h, r]) => `<path d="M0 0 Q-28 ${-h / 2} 0 ${-h} Q28 ${-h / 2} 0 0 Z" fill="url(#${p}leaf)" transform="translate(${200 + dx * 0.3} 300) rotate(${r})"/>`).join('')}
  <path d="M120 290 L280 290 L262 430 Q260 442 246 442 L154 442 Q140 442 138 430 Z" fill="url(#${p}v)"/>
  <rect x="112" y="280" width="176" height="24" rx="6" fill="${shade(vase, -15)}"/>`;
export const cushion = (c = '#E9C46A', line = '#2F6B4F') => (p) => `<defs>${base(p)}${lg(`${p}c`, [[0, shade(c, 25)], [1, shade(c, -25)]], 1, 1)}<clipPath id="${p}clip"><path d="M70 120 Q200 100 330 120 Q350 250 330 380 Q200 400 70 380 Q50 250 70 120 Z"/></clipPath></defs>
  ${shadow(p, 200, 440, 150)}
  <path d="M70 120 Q200 100 330 120 Q350 250 330 380 Q200 400 70 380 Q50 250 70 120 Z" fill="url(#${p}c)"/>
  <g clip-path="url(#${p}clip)" stroke="${line}" stroke-width="10" opacity=".75">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${40 + i * 60} 90 L${-60 + i * 60} 420"/>`).join('')}</g>
  ${[[70, 120], [330, 120], [330, 380], [70, 380]].map(([x, y]) => `<path d="M${x} ${y} l${x < 200 ? -18 : 18} ${y < 200 ? -18 : 18}" stroke="${shade(c, -30)}" stroke-width="6" stroke-linecap="round"/>`).join('')}`;
export const frame = (wood = '#B07B4A') => (p) => `<defs>${base(p)}${lg(`${p}w`, [[0, shade(wood, 25)], [1, shade(wood, -25)]], 1, 1)}${lg(`${p}sky`, [[0, '#F7C9A0'], [1, '#F3E3C9']])}</defs>
  ${shadow(p, 200, 452, 130)}
  <rect x="90" y="70" width="220" height="370" rx="6" fill="url(#${p}w)"/>
  <rect x="108" y="88" width="184" height="334" fill="#FBF7F0"/>
  <rect x="128" y="108" width="144" height="294" fill="url(#${p}sky)"/>
  <circle cx="230" cy="190" r="26" fill="#F28C5B"/>
  <path d="M128 320 Q170 250 210 300 Q240 260 272 290 L272 402 L128 402 Z" fill="#2F6B4F"/><path d="M128 350 Q190 300 272 340 L272 402 L128 402 Z" fill="#244F3B"/>`;
export const cups = (c = '#F4F1EC', accent = '#2F6B4F') => (p) => `<defs>${base(p)}</defs>
  ${shadow(p, 200, 448, 160)}
  ${[[130, 0], [270, 1]].map(([x, i]) => `<ellipse cx="${x}" cy="420" rx="82" ry="16" fill="${shade(c, -15)}"/>
  <path d="M${x + 52} 330 Q${x + 92} 330 ${x + 88} 362 Q${x + 84} 390 ${x + 46} 390" fill="none" stroke="${shade(c, -18)}" stroke-width="12"/>
  <path d="M${x - 62} 300 L${x + 62} 300 Q${x + 58} 410 ${x} 414 Q${x - 58} 410 ${x - 62} 300 Z" fill="${c}"/>
  <ellipse cx="${x}" cy="300" rx="62" ry="12" fill="${shade(c, -25)}"/><rect x="${x - 58}" y="322" width="116" height="10" fill="${accent}" opacity="${i ? 0.6 : 0.85}"/>`).join('')}`;
export const diffuser = (glass = '#C9D6CF') => (p) => `<defs>${base(p)}${lg(`${p}g`, [[0, shade(glass, 25)], [0.5, glass], [1, shade(glass, -30)]], 1, 0)}</defs>
  ${shadow(p, 200, 448, 110)}
  ${[-28, -14, 0, 12, 26].map((r) => `<path d="M200 300 L${200 + Math.sin((r * Math.PI) / 180) * 240} ${300 - Math.cos((r * Math.PI) / 180) * 240}" stroke="#4A3A2C" stroke-width="5"/>`).join('')}
  <path d="M140 300 Q140 280 170 276 L230 276 Q260 280 260 300 L264 420 Q264 442 240 442 L160 442 Q136 442 136 420 Z" fill="url(#${p}g)" opacity=".95"/>
  <rect x="178" y="250" width="44" height="30" rx="4" fill="#2A2420"/>
  <rect x="160" y="340" width="80" height="50" rx="4" fill="#FBF7F0"/>
  <text x="200" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#2A211B">Bambu</text>`;
export const basket = () => (p) => `<defs>${base(p)}<pattern id="${p}weave" width="24" height="16" patternUnits="userSpaceOnUse"><rect width="24" height="16" fill="#C8955A"/><path d="M0 8 Q6 2 12 8 T24 8" stroke="#9C6B36" stroke-width="3" fill="none"/></pattern></defs>
  ${shadow(p, 200, 448, 160)}
  <rect x="120" y="170" width="44" height="130" rx="10" fill="#E7B85C"/><rect x="128" y="146" width="28" height="30" rx="4" fill="#2A2420"/>
  <circle cx="230" cy="240" r="52" fill="#D97C5B"/><rect x="250" y="180" width="70" height="120" rx="8" fill="#2F6B4F"/>
  <path d="M70 270 L330 270 L306 430 Q302 442 288 442 L112 442 Q98 442 94 430 Z" fill="url(#${p}weave)"/>
  <rect x="62" y="256" width="276" height="26" rx="12" fill="#B07B4A"/>
  <path d="M110 260 Q200 120 290 260" fill="none" stroke="#B07B4A" stroke-width="14"/>`;
