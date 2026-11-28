// Ilustrações adicionais (calçados, mercado, acessórios, autopeças, pet, móveis).
// Mesmo padrão de base.js: cada função devolve o conteúdo de um <svg viewBox="0 0 400 500">.
import { lg, shade, base, shadow } from './base.js';

const def = (p, extra = '') => `<defs>${base(p)}${extra}</defs>`;
const grad = (p, id, c, a = 30, b = -25, x2 = 1, y2 = 0) => lg(`${p}${id}`, [[0, shade(c, a)], [0.5, c], [1, shade(c, b)]], x2, y2);
const label = (x, y, w, h, title, sub, serif = false) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#FBF7F0" opacity=".94"/>
  <text x="${x + w / 2}" y="${y + h / 2 + (sub ? 0 : 6)}" text-anchor="middle" font-family="${serif ? 'Georgia, serif' : 'Arial, sans-serif'}" font-weight="${serif ? 400 : 700}" font-size="${Math.min(18, (w / title.length) * 1.5)}" fill="#22201E">${title}</text>
  ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 18}" text-anchor="middle" font-family="Arial" font-size="8" letter-spacing="1.5" fill="#6B645E">${sub}</text>` : ''}`;

/* ------------------------------ CALÇADOS ------------------------------ */
export const sneaker = (c = '#F4F4F2', accent = '#E5572F', sole = '#FFFFFF') => (p) => `${def(p, grad(p, 'c', c, 15, -25, 1, 1))}
  ${shadow(p, 200, 400, 175, 0.22)}
  <path d="M40 360 Q36 300 70 290 L150 270 Q170 230 200 222 L230 218 Q250 260 300 290 Q356 304 366 340 L366 368 Q200 384 44 372 Z" fill="url(#${p}c)"/>
  <path d="M38 360 L368 352 L368 382 Q360 396 340 396 L60 396 Q40 396 38 380 Z" fill="${sole}" stroke="${shade(sole, -40)}" stroke-width="2"/>
  <path d="M40 378 H366" stroke="${shade(sole, -50)}" stroke-width="3" opacity=".5"/>
  <path d="M120 334 Q200 270 300 300 Q240 330 200 340 Z" fill="${accent}"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${168 + i * 16} ${262 + i * 6} l22 -8" stroke="${shade(c, -60)}" stroke-width="4" stroke-linecap="round"/>`).join('')}
  <path d="M200 222 Q222 236 232 220" fill="none" stroke="${shade(c, -40)}" stroke-width="3"/>
  <path d="M60 300 Q100 288 140 282" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>`;
export const boot = (c = '#7A4A2A') => (p) => `${def(p, grad(p, 'c', c, 35, -30, 1, 1))}
  ${shadow(p, 200, 432, 160, 0.22)}
  <path d="M120 90 L230 90 L236 290 Q300 300 336 330 Q356 348 352 380 L352 400 L70 400 L78 360 Q96 300 110 250 Z" fill="url(#${p}c)"/>
  <path d="M66 396 L356 396 L356 424 Q352 434 340 434 L80 434 Q66 434 66 420 Z" fill="#2A2420"/>
  <path d="M118 90 L232 90 L232 120 L116 120 Z" fill="${shade(c, -30)}"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="226" cy="${140 + i * 26}" r="4" fill="#D8C08A"/><path d="M226 ${140 + i * 26} l-36 10" stroke="#E8DCC0" stroke-width="3"/>`).join('')}
  <path d="M130 120 Q124 260 112 330" stroke="#fff" stroke-width="7" opacity=".18" stroke-linecap="round"/>`;
export const heel = (c = '#B3262E') => (p) => `${def(p, grad(p, 'c', c, 35, -30, 1, 1))}
  ${shadow(p, 200, 432, 165, 0.2)}
  <path d="M292 318 L324 300 L318 428 L304 428 Z" fill="${shade(c, -45)}"/>
  <path d="M40 404 Q40 376 84 366 L170 344 Q226 318 262 262 Q280 236 314 238 Q338 242 336 282 L332 318 Q300 300 268 330 Q214 380 150 402 Q110 414 60 414 Q40 414 40 404 Z" fill="url(#${p}c)"/>
  <path d="M120 366 Q196 346 246 292 Q262 276 278 290 Q252 330 200 356 Q160 372 126 378 Z" fill="${shade(c, -60)}"/>
  <path d="M60 396 Q120 388 160 372" stroke="#fff" stroke-width="5" opacity=".3" fill="none" stroke-linecap="round"/>
  <path d="M40 406 Q100 420 150 404" stroke="${shade(c, -50)}" stroke-width="4" fill="none"/>`;
export const sandal = (c = '#C8955A', strap = '#3B2E26') => (p) => `${def(p)}
  ${shadow(p, 200, 400, 170, 0.18)}
  <path d="M50 360 Q40 320 80 312 L320 300 Q370 300 366 340 Q362 376 310 378 L90 384 Q54 384 50 360 Z" fill="${c}"/>
  <path d="M60 372 Q200 392 350 362" stroke="${shade(c, -40)}" stroke-width="10" fill="none"/>
  <path d="M120 330 Q170 230 230 316" fill="none" stroke="${strap}" stroke-width="22" stroke-linecap="round"/>
  <path d="M220 316 Q250 250 290 310" fill="none" stroke="${strap}" stroke-width="16" stroke-linecap="round"/>`;
export const slipper = (c = '#2B6CB0') => (p) => `${def(p, grad(p, 'c', c, 30, -25, 1, 1))}
  ${shadow(p, 200, 402, 170, 0.18)}
  <path d="M46 350 Q40 312 90 306 L320 300 Q372 304 368 344 Q362 380 310 380 L90 384 Q50 384 46 350 Z" fill="#F3F3F1" stroke="#C9C9C5" stroke-width="3"/>
  <path d="M170 330 Q160 240 240 236 Q300 240 296 330 Z" fill="url(#${p}c)"/>
  <text x="232" y="296" text-anchor="middle" font-family="Arial" font-weight="800" font-size="22" fill="#fff" opacity=".85">PASSO</text>`;

/* ------------------------------ MERCADO ------------------------------ */
export const coffee = (c = '#3B2416', accent = '#D9A441', name = 'CAFÉ') => (p) => `${def(p, grad(p, 'c', c, 30, -20))}
  ${shadow(p, 200, 446, 130)}
  <path d="M110 120 L290 120 L300 440 L100 440 Z" fill="url(#${p}c)"/>
  <path d="M110 120 L290 120 L280 90 L120 90 Z" fill="${shade(c, -15)}"/>
  <rect x="118" y="96" width="164" height="8" fill="${shade(c, 20)}"/>
  <circle cx="200" cy="270" r="70" fill="${accent}"/>
  <text x="200" y="266" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="30" fill="${c}">${name}</text>
  <text x="200" y="290" text-anchor="middle" font-family="Arial" font-size="10" letter-spacing="2" fill="${c}">TRADICIONAL</text>
  <text x="200" y="400" text-anchor="middle" font-family="Arial" font-size="12" letter-spacing="2" fill="#fff" opacity=".8">500 g</text>`;
export const carton = (c = '#2F80ED', name = 'LEITE') => (p) => `${def(p)}
  ${shadow(p, 200, 446, 110)}
  <path d="M130 170 L270 170 L270 440 L130 440 Z" fill="#FAFAF8"/>
  <path d="M270 170 L300 190 L300 430 L270 440 Z" fill="#E2E2DE"/>
  <path d="M130 170 L160 110 L240 110 L270 170 Z" fill="#F0F0EC"/><path d="M270 170 L240 110 L270 126 L300 190 Z" fill="#D8D8D3"/>
  <rect x="150" y="96" width="80" height="16" rx="3" fill="${shade(c, -10)}"/>
  <rect x="130" y="290" width="140" height="150" fill="${c}"/>
  <path d="M130 290 Q170 270 200 290 T270 290" fill="${c}"/>
  <text x="200" y="250" text-anchor="middle" font-family="Arial" font-weight="800" font-size="30" fill="${c}">${name}</text>
  <text x="200" y="350" text-anchor="middle" font-family="Arial" font-size="12" letter-spacing="2" fill="#fff">INTEGRAL · 1 L</text>`;
export const fruits = (c1 = '#E64A3B', c2 = '#F2A93B', leaf = '#4F8A4B') => (p) => `${def(p, `<radialGradient id="${p}a" cx=".35" cy=".35"><stop offset="0" stop-color="${shade(c1, 50)}"/><stop offset="1" stop-color="${shade(c1, -20)}"/></radialGradient><radialGradient id="${p}b" cx=".35" cy=".35"><stop offset="0" stop-color="${shade(c2, 50)}"/><stop offset="1" stop-color="${shade(c2, -20)}"/></radialGradient>`)}
  ${shadow(p, 200, 446, 170)}
  <path d="M60 300 L340 300 L320 440 L80 440 Z" fill="#C8955A"/>${[0, 1, 2].map((i) => `<path d="M${70 + i * 3} ${330 + i * 36} H${330 - i * 3}" stroke="#9C6B36" stroke-width="5"/>`).join('')}
  <circle cx="130" cy="270" r="58" fill="url(#${p}a)"/><circle cx="270" cy="270" r="58" fill="url(#${p}a)"/><circle cx="200" cy="240" r="62" fill="url(#${p}b)"/>
  <path d="M200 180 q4 -20 18 -26" stroke="#5A3B2A" stroke-width="5" fill="none"/><path d="M216 160 q30 -10 40 8 q-24 10 -40 -8 Z" fill="${leaf}"/>
  <path d="M130 214 q2 -14 12 -18" stroke="#5A3B2A" stroke-width="4" fill="none"/>`;
export const bread = (c = '#D9A05B') => (p) => `${def(p, grad(p, 'c', c, 35, -35, 0, 1))}
  ${shadow(p, 200, 430, 170)}
  <path d="M50 380 Q40 250 200 236 Q360 250 350 380 Q340 420 200 420 Q60 420 50 380 Z" fill="url(#${p}c)"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${110 + i * 56} 270 q24 40 6 90" stroke="${shade(c, 40)}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>`).join('')}`;
export const bottle = (c = '#7A1F2B', name = 'TINTO', glass = '#1E3B2A') => (p) => `${def(p, grad(p, 'g', glass, 40, -20))}
  ${shadow(p, 200, 446, 90)}
  <path d="M176 60 L224 60 L224 170 Q262 196 262 250 L262 430 Q262 442 250 442 L150 442 Q138 442 138 430 L138 250 Q138 196 176 170 Z" fill="url(#${p}g)"/>
  <rect x="172" y="44" width="56" height="40" rx="4" fill="${c}"/>
  <rect x="150" y="278" width="100" height="110" rx="3" fill="#F5EFE3"/>
  <text x="200" y="326" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="${c}">${name}</text>
  <text x="200" y="346" text-anchor="middle" font-family="Arial" font-size="8" letter-spacing="2" fill="#6B5D52">750 ml</text>
  <rect x="150" y="190" width="10" height="230" rx="5" fill="#fff" opacity=".2"/>`;
export const can = (c = '#D7263D', name = 'COLA') => (p) => `${def(p, grad(p, 'c', c, 40, -30))}
  ${shadow(p, 200, 446, 100)}
  <rect x="130" y="120" width="140" height="320" rx="18" fill="url(#${p}c)"/>
  <ellipse cx="200" cy="124" rx="68" ry="14" fill="#C9CED4"/><ellipse cx="200" cy="124" rx="54" ry="9" fill="#A9B0B8"/>
  <rect x="130" y="420" width="140" height="18" rx="8" fill="#B8BEC6"/>
  <text x="200" y="300" text-anchor="middle" font-family="Arial" font-weight="900" font-size="38" fill="#fff" transform="rotate(-8 200 290)">${name}</text>
  <rect x="146" y="140" width="10" height="270" rx="5" fill="#fff" opacity=".3"/>`;
export const pack = (c = '#F2C94C', name = 'ARROZ', sub = 'TIPO 1 · 5 kg', ink = '#5A3B12') => (p) => `${def(p, grad(p, 'c', c, 30, -25))}
  ${shadow(p, 200, 446, 140)}
  <path d="M100 100 Q200 84 300 100 L310 430 Q200 446 90 430 Z" fill="url(#${p}c)"/>
  <path d="M100 100 Q200 84 300 100 L300 120 Q200 106 100 120 Z" fill="${shade(c, -25)}"/>
  <rect x="130" y="210" width="140" height="100" rx="50" fill="#FBF7F0"/>
  <text x="200" y="262" text-anchor="middle" font-family="Arial" font-weight="900" font-size="28" fill="${ink}">${name}</text>
  <text x="200" y="284" text-anchor="middle" font-family="Arial" font-size="9" letter-spacing="1.5" fill="${ink}">${sub}</text>`;

/* ----------------------------- ACESSÓRIOS ----------------------------- */
export const sunglasses = (frame = '#1E1A17', lens = '#3B4A3F') => (p) => `${def(p, lg(`${p}l`, [[0, shade(lens, 40)], [1, shade(lens, -20)]], 1, 1))}
  ${shadow(p, 200, 400, 160, 0.16)}
  <path d="M40 220 Q20 210 22 190 M360 220 Q380 210 378 190" stroke="${frame}" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M40 210 Q40 330 120 330 Q180 330 186 250 L186 210 Z" fill="url(#${p}l)" stroke="${frame}" stroke-width="12"/>
  <path d="M360 210 Q360 330 280 330 Q220 330 214 250 L214 210 Z" fill="url(#${p}l)" stroke="${frame}" stroke-width="12"/>
  <path d="M186 222 Q200 206 214 222" stroke="${frame}" stroke-width="10" fill="none"/>
  <path d="M70 230 L120 300 M250 230 L300 300" stroke="#fff" stroke-width="10" opacity=".18" stroke-linecap="round"/>`;
export const analogWatch = (strap = '#5A3B2A', face = '#F5F1E8', metal = '#C9A24A') => (p) => `${def(p, grad(p, 's', strap, 25, -20), )}
  ${shadow(p, 200, 452, 100)}
  <rect x="156" y="30" width="88" height="150" rx="14" fill="url(#${p}s)"/><rect x="156" y="320" width="88" height="150" rx="14" fill="url(#${p}s)"/>
  ${[0, 1, 2, 3].map((i) => `<circle cx="200" cy="${360 + i * 24}" r="4" fill="${shade(strap, -40)}"/>`).join('')}
  <circle cx="200" cy="250" r="100" fill="${metal}"/><circle cx="200" cy="250" r="86" fill="${face}"/>
  ${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<line x1="${200 + Math.sin(a) * 70}" y1="${250 - Math.cos(a) * 70}" x2="${200 + Math.sin(a) * 78}" y2="${250 - Math.cos(a) * 78}" stroke="#2A2420" stroke-width="${i % 3 ? 2 : 4}"/>`; }).join('')}
  <line x1="200" y1="250" x2="200" y2="196" stroke="#2A2420" stroke-width="6" stroke-linecap="round"/>
  <line x1="200" y1="250" x2="244" y2="268" stroke="#2A2420" stroke-width="4" stroke-linecap="round"/>
  <circle cx="200" cy="250" r="6" fill="${metal}"/><rect x="298" y="240" width="16" height="22" rx="3" fill="${metal}"/>`;
export const necklace = (metal = '#D4AF37', stone = '#2F6B4F') => (p) => `${def(p)}
  ${shadow(p, 200, 446, 80, 0.12)}
  <path d="M90 80 Q90 330 200 350 Q310 330 310 80" fill="none" stroke="${metal}" stroke-width="5" stroke-dasharray="2 6" stroke-linecap="round"/>
  <path d="M90 80 Q90 330 200 350 Q310 330 310 80" fill="none" stroke="${shade(metal, -30)}" stroke-width="1.5"/>
  <path d="M200 350 L170 380 L200 440 L230 380 Z" fill="${stone}" stroke="${metal}" stroke-width="6"/>
  <path d="M182 380 L200 362 L206 380 Z" fill="#fff" opacity=".35"/>`;
export const wallet = (c = '#6B3E26') => (p) => `${def(p, grad(p, 'c', c, 30, -30, 1, 1))}
  ${shadow(p, 200, 430, 160)}
  <rect x="50" y="160" width="300" height="250" rx="22" fill="url(#${p}c)"/>
  <path d="M50 230 L350 230 L350 330 L240 330 Q220 330 220 310 L220 250 Q220 230 240 230" fill="${shade(c, -15)}"/>
  <rect x="64" y="174" width="272" height="222" rx="14" fill="none" stroke="${shade(c, 45)}" stroke-width="2" stroke-dasharray="6 6"/>
  <circle cx="300" cy="280" r="12" fill="#C9A24A"/>`;
export const cap = (c = '#1F3A5F', visor = '#16263D') => (p) => `${def(p, grad(p, 'c', c, 35, -25, 1, 1))}
  ${shadow(p, 200, 420, 170)}
  <path d="M70 320 Q70 150 210 150 Q320 154 330 300 Z" fill="url(#${p}c)"/>
  <path d="M70 320 Q200 290 330 300 Q380 310 380 350 Q260 360 70 350 Z" fill="${visor}"/>
  <path d="M206 150 L200 310 M140 166 Q120 240 130 314 M270 166 Q296 240 290 306" stroke="${shade(c, -30)}" stroke-width="3" fill="none"/>
  <circle cx="208" cy="152" r="10" fill="${shade(c, -20)}"/>
  <text x="140" y="270" font-family="Arial" font-weight="900" font-size="30" fill="#fff" opacity=".85">BR</text>`;
export const earrings = (metal = '#D4AF37') => (p) => `${def(p)}
  ${shadow(p, 200, 446, 120, 0.12)}
  ${[130, 270].map((x) => `<path d="M${x} 100 q-10 -24 10 -28" stroke="${metal}" stroke-width="5" fill="none"/><circle cx="${x}" cy="230" r="80" fill="none" stroke="${metal}" stroke-width="12"/><circle cx="${x}" cy="230" r="80" fill="none" stroke="#fff" stroke-width="3" opacity=".35" stroke-dasharray="60 400"/><path d="M${x} 104 L${x} 150" stroke="${metal}" stroke-width="5"/>`).join('')}`;

/* ----------------------------- AUTOPEÇAS ----------------------------- */
export const tire = () => (p) => `${def(p, `<radialGradient id="${p}r"><stop offset=".55" stop-color="#3A3F46"/><stop offset="1" stop-color="#16181B"/></radialGradient>`)}
  ${shadow(p, 200, 450, 150)}
  <circle cx="200" cy="260" r="180" fill="#1A1C1F"/>
  ${Array.from({ length: 24 }, (_, i) => `<rect x="194" y="82" width="12" height="26" rx="2" fill="#2E3237" transform="rotate(${i * 15} 200 260)"/>`).join('')}
  <circle cx="200" cy="260" r="120" fill="url(#${p}r)"/><circle cx="200" cy="260" r="100" fill="#C9CED4"/>
  ${Array.from({ length: 5 }, (_, i) => `<path d="M200 260 L190 168 Q200 160 210 168 Z" fill="#8F969E" transform="rotate(${i * 72} 200 260)"/>`).join('')}
  <circle cx="200" cy="260" r="26" fill="#6E757D"/><circle cx="200" cy="260" r="10" fill="#2E3237"/>`;
export const oilCan = (c = '#F2C94C', name = 'MOTOR', sub = '5W-30 · SINTÉTICO') => (p) => `${def(p, grad(p, 'c', c, 30, -30))}
  ${shadow(p, 200, 446, 130)}
  <path d="M100 130 L250 130 L300 180 L300 430 Q300 442 288 442 L112 442 Q100 442 100 430 Z" fill="url(#${p}c)"/>
  <path d="M250 130 L300 180 L250 180 Z" fill="${shade(c, -25)}"/>
  <rect x="120" y="94" width="50" height="40" rx="6" fill="#1E1A17"/>
  <path d="M250 150 Q280 140 290 170" stroke="${shade(c, -40)}" stroke-width="10" fill="none"/>
  <rect x="118" y="230" width="164" height="140" rx="6" fill="#1E1A17"/>
  <text x="200" y="290" text-anchor="middle" font-family="Arial" font-weight="900" font-size="30" fill="${c}">${name}</text>
  <text x="200" y="316" text-anchor="middle" font-family="Arial" font-size="11" letter-spacing="1" fill="#fff">${sub}</text>
  <text x="200" y="350" text-anchor="middle" font-family="Arial" font-size="11" fill="#9AA2AC">1 litro</text>`;
export const sparkPlug = () => (p) => `${def(p, lg(`${p}m`, [[0, '#E9EBEE'], [0.5, '#A9B0B8'], [1, '#6E757D']], 1, 0))}
  ${shadow(p, 200, 452, 70)}
  <rect x="180" y="40" width="40" height="30" rx="6" fill="#A9B0B8"/>
  <path d="M168 70 L232 70 L228 220 L172 220 Z" fill="#F5F5F2"/>${[0, 1, 2, 3].map((i) => `<rect x="166" y="${90 + i * 28}" width="68" height="8" rx="4" fill="#E2E2DE"/>`).join('')}
  <path d="M150 220 L250 220 L262 250 L250 280 L150 280 L138 250 Z" fill="url(#${p}m)"/>
  <rect x="170" y="280" width="60" height="120" fill="url(#${p}m)"/>${Array.from({ length: 8 }, (_, i) => `<path d="M170 ${290 + i * 14} L230 ${298 + i * 14}" stroke="#6E757D" stroke-width="3"/>`).join('')}
  <path d="M200 400 L200 430 M184 430 L218 430 L218 416" stroke="#8F969E" stroke-width="6" fill="none"/>`;
export const brakeDisc = (caliper = '#D7263D') => (p) => `${def(p, `<radialGradient id="${p}d"><stop offset=".2" stop-color="#6E757D"/><stop offset=".6" stop-color="#C9CED4"/><stop offset="1" stop-color="#8F969E"/></radialGradient>`)}
  ${shadow(p, 200, 450, 150)}
  <circle cx="200" cy="260" r="170" fill="url(#${p}d)"/>
  ${Array.from({ length: 30 }, (_, i) => `<circle cx="${200 + Math.cos(i / 30 * 6.283) * 130}" cy="${260 + Math.sin(i / 30 * 6.283) * 130}" r="5" fill="#5A6068"/>`).join('')}
  <circle cx="200" cy="260" r="76" fill="#5A6068"/><circle cx="200" cy="260" r="30" fill="#2E3237"/>
  ${Array.from({ length: 5 }, (_, i) => `<circle cx="${200 + Math.cos(i * 1.2566) * 50}" cy="${260 + Math.sin(i * 1.2566) * 50}" r="9" fill="#2E3237"/>`).join('')}
  <path d="M300 120 Q380 180 380 260 Q380 300 360 330 L320 300 Q340 270 330 220 Q320 170 280 150 Z" fill="${caliper}"/>
  <text x="352" y="250" font-family="Arial" font-weight="900" font-size="16" fill="#fff" transform="rotate(75 352 250)">FREIO</text>`;
export const battery = (c = '#1E1A17', accent = '#2F80ED') => (p) => `${def(p, grad(p, 'c', c, 40, -10))}
  ${shadow(p, 200, 448, 170)}
  <rect x="50" y="170" width="300" height="270" rx="16" fill="url(#${p}c)"/>
  <rect x="50" y="170" width="300" height="50" rx="16" fill="${shade(c, 30)}"/>
  <rect x="90" y="140" width="40" height="34" rx="4" fill="#C9CED4"/><rect x="270" y="140" width="40" height="34" rx="4" fill="#C9CED4"/>
  <text x="110" y="208" text-anchor="middle" font-family="Arial" font-weight="900" font-size="26" fill="#E64A3B">+</text><text x="290" y="206" text-anchor="middle" font-family="Arial" font-weight="900" font-size="30" fill="#fff">–</text>
  <rect x="80" y="270" width="240" height="110" rx="8" fill="${accent}"/>
  <text x="200" y="322" text-anchor="middle" font-family="Arial" font-weight="900" font-size="36" fill="#fff">60Ah</text>
  <text x="200" y="352" text-anchor="middle" font-family="Arial" font-size="11" letter-spacing="2" fill="#fff" opacity=".85">12V · SELADA</text>`;
export const oilFilter = (c = '#2F80ED') => (p) => `${def(p, grad(p, 'c', c, 35, -30))}
  ${shadow(p, 200, 446, 110)}
  <rect x="110" y="150" width="180" height="290" rx="20" fill="url(#${p}c)"/>
  <ellipse cx="200" cy="150" rx="90" ry="20" fill="#A9B0B8"/><ellipse cx="200" cy="150" rx="40" ry="9" fill="#5A6068"/>
  ${Array.from({ length: 6 }, (_, i) => `<rect x="${126 + i * 28}" y="400" width="16" height="36" rx="3" fill="${shade(c, -30)}"/>`).join('')}
  <text x="200" y="290" text-anchor="middle" font-family="Arial" font-weight="900" font-size="28" fill="#fff">FILTRO</text>
  <text x="200" y="314" text-anchor="middle" font-family="Arial" font-size="11" letter-spacing="2" fill="#fff" opacity=".85">DE ÓLEO</text>`;
export const wiper = () => (p) => `${def(p)}
  ${shadow(p, 200, 420, 170, 0.15)}
  <path d="M40 360 L360 150" stroke="#1E1A17" stroke-width="16" stroke-linecap="round"/>
  <path d="M46 372 L366 162" stroke="#3A3F46" stroke-width="6" stroke-linecap="round"/>
  ${[0, 1, 2].map((i) => `<path d="M${90 + i * 100} ${330 - i * 66} l20 -30" stroke="#1E1A17" stroke-width="10" stroke-linecap="round"/>`).join('')}
  <path d="M110 300 L310 168" stroke="#1E1A17" stroke-width="8"/><rect x="190" y="210" width="40" height="26" rx="4" fill="#5A6068" transform="rotate(-33 210 223)"/>`;
export const headlight = () => (p) => `${def(p, `<radialGradient id="${p}g" cx=".4" cy=".4"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#C9D6E4"/></radialGradient>`)}
  ${shadow(p, 200, 440, 160)}
  <path d="M40 200 Q60 130 200 130 Q340 130 360 220 L340 380 Q200 400 60 370 Z" fill="#2E3237"/>
  <path d="M60 210 Q76 152 200 150 Q320 152 340 222 L326 360 Q200 378 76 352 Z" fill="url(#${p}g)"/>
  <circle cx="140" cy="250" r="56" fill="#E9EEF4" stroke="#A9B0B8" stroke-width="6"/><circle cx="140" cy="250" r="22" fill="#fff"/>
  <circle cx="262" cy="250" r="46" fill="#E9EEF4" stroke="#A9B0B8" stroke-width="6"/><circle cx="262" cy="250" r="16" fill="#fff"/>
  <path d="M90 330 Q200 344 310 330" stroke="#F2A93B" stroke-width="10" stroke-linecap="round"/>`;

/* -------------------------------- PET -------------------------------- */
export const petFood = (c = '#E5572F', name = 'CÃES', sub = 'ADULTO · 15 kg') => (p) => `${def(p, grad(p, 'c', c, 30, -30))}
  ${shadow(p, 200, 446, 140)}
  <path d="M100 90 Q200 76 300 90 L316 430 Q200 450 84 430 Z" fill="url(#${p}c)"/>
  <path d="M100 90 Q200 76 300 90 L298 116 Q200 100 102 116 Z" fill="${shade(c, -30)}"/>
  <g transform="translate(200 230)"><ellipse cx="0" cy="20" rx="34" ry="28" fill="#fff"/>${[[-38, -16], [-14, -40], [14, -40], [38, -16]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="17" fill="#fff"/>`).join('')}</g>
  <text x="200" y="340" text-anchor="middle" font-family="Arial" font-weight="900" font-size="30" fill="#fff">${name}</text>
  <text x="200" y="366" text-anchor="middle" font-family="Arial" font-size="11" letter-spacing="2" fill="#fff" opacity=".9">${sub}</text>`;
export const bowl = (c = '#2BA6A0') => (p) => `${def(p, grad(p, 'c', c, 35, -30))}
  ${shadow(p, 200, 436, 170)}
  <ellipse cx="200" cy="290" rx="160" ry="34" fill="${shade(c, -40)}"/>
  <ellipse cx="200" cy="290" rx="134" ry="24" fill="#8A5A34"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${100 + (i % 7) * 32}" cy="${280 + Math.floor(i / 7) * 12}" r="9" fill="${i % 2 ? '#A36B3D' : '#7A4A2A'}"/>`).join('')}
  <path d="M40 290 Q60 420 200 424 Q340 420 360 290 Q330 324 200 324 Q70 324 40 290 Z" fill="url(#${p}c)"/>
  <ellipse cx="200" cy="330" rx="40" ry="14" fill="#fff" opacity=".25"/>`;
export const bone = (c = '#F2A93B') => (p) => `${def(p, grad(p, 'c', c, 40, -25, 1, 1))}
  ${shadow(p, 200, 400, 150)}
  <g transform="rotate(-24 200 260)"><rect x="110" y="230" width="180" height="60" rx="20" fill="url(#${p}c)"/>
  <circle cx="100" cy="226" r="40" fill="url(#${p}c)"/><circle cx="100" cy="294" r="40" fill="url(#${p}c)"/>
  <circle cx="300" cy="226" r="40" fill="url(#${p}c)"/><circle cx="300" cy="294" r="40" fill="url(#${p}c)"/>
  <rect x="130" y="240" width="140" height="10" rx="5" fill="#fff" opacity=".35"/></g>`;
export const collar = (c = '#7B4FD6') => (p) => `${def(p)}
  ${shadow(p, 200, 430, 150, 0.15)}
  <ellipse cx="200" cy="250" rx="150" ry="110" fill="none" stroke="${c}" stroke-width="34"/>
  <ellipse cx="200" cy="250" rx="150" ry="110" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 8" opacity=".55"/>
  <rect x="320" y="226" width="44" height="50" rx="6" fill="#C9CED4"/>
  <circle cx="200" cy="384" r="14" fill="none" stroke="#C9CED4" stroke-width="6"/>
  <circle cx="200" cy="420" r="26" fill="#D4AF37"/><text x="200" y="427" text-anchor="middle" font-family="Arial" font-weight="900" font-size="18" fill="#5A3B12">♥</text>`;
export const petBed = (c = '#8FA7B8', inner = '#F1ECE4') => (p) => `${def(p, grad(p, 'c', c, 30, -30, 0, 1))}
  ${shadow(p, 200, 440, 180)}
  <ellipse cx="200" cy="330" rx="180" ry="90" fill="url(#${p}c)"/>
  <ellipse cx="200" cy="320" rx="130" ry="56" fill="${inner}"/>
  <path d="M20 330 Q20 250 200 240 Q380 250 380 330" fill="none" stroke="${shade(c, 20)}" stroke-width="40" stroke-linecap="round"/>`;
export const scratcher = (c = '#C8955A', post = '#E9DCC4') => (p) => `${def(p, `<pattern id="${p}rope" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="${post}"/><path d="M0 8 L16 2" stroke="${shade(post, -40)}" stroke-width="2"/></pattern>`)}
  ${shadow(p, 200, 448, 160)}
  <rect x="60" y="400" width="280" height="40" rx="8" fill="${c}"/>
  <rect x="170" y="140" width="60" height="262" fill="url(#${p}rope)"/>
  <rect x="100" y="110" width="200" height="36" rx="8" fill="${c}"/>
  <circle cx="270" cy="200" r="16" fill="#E5572F"/><path d="M270 146 L270 184" stroke="#555" stroke-width="2"/>`;

/* ------------------------------- MÓVEIS ------------------------------- */
export const chair = (c = '#C8955A', seat = '#2F4A3A') => (p) => `${def(p, grad(p, 's', seat, 30, -25, 1, 1))}
  ${shadow(p, 200, 448, 140)}
  <path d="M120 300 L100 440 M280 300 L300 440 M140 300 L150 420 M260 300 L250 420" stroke="${c}" stroke-width="14" stroke-linecap="round"/>
  <path d="M110 90 Q200 70 290 90 L280 250 L120 250 Z" fill="url(#${p}s)"/>
  <path d="M90 260 Q200 240 310 260 L304 310 Q200 322 96 310 Z" fill="url(#${p}s)"/>
  <path d="M130 110 Q200 96 270 110" stroke="#fff" stroke-width="6" opacity=".2" fill="none" stroke-linecap="round"/>`;
export const lamp = (shadeC = '#F1E4CC', baseC = '#2A2420') => (p) => `${def(p, `<radialGradient id="${p}glow"><stop offset="0" stop-color="#FFE0A3" stop-opacity=".8"/><stop offset="1" stop-color="#FFE0A3" stop-opacity="0"/></radialGradient>`)}
  ${shadow(p, 200, 448, 110)}
  <circle cx="200" cy="200" r="150" fill="url(#${p}glow)"/>
  <path d="M130 90 L270 90 L320 230 L80 230 Z" fill="${shadeC}"/><path d="M130 90 L150 90 L110 230 L80 230 Z" fill="#fff" opacity=".35"/>
  <rect x="194" y="230" width="12" height="190" fill="${baseC}"/>
  <ellipse cx="200" cy="432" rx="70" ry="14" fill="${baseC}"/>`;
export const sofa = (c = '#B5835A') => (p) => `${def(p, grad(p, 'c', c, 30, -30, 0, 1))}
  ${shadow(p, 200, 440, 190)}
  <rect x="50" y="170" width="300" height="140" rx="30" fill="url(#${p}c)"/>
  <rect x="20" y="230" width="70" height="180" rx="26" fill="${shade(c, -15)}"/><rect x="310" y="230" width="70" height="180" rx="26" fill="${shade(c, -15)}"/>
  <rect x="80" y="290" width="240" height="90" rx="16" fill="${shade(c, 12)}"/><path d="M200 292 V378" stroke="${shade(c, -25)}" stroke-width="4"/>
  <rect x="60" y="410" width="12" height="30" fill="#2A2420"/><rect x="328" y="410" width="12" height="30" fill="#2A2420"/>`;
export const shelf = (wood = '#B07B4A') => (p) => `${def(p)}
  ${shadow(p, 200, 448, 160)}
  <rect x="70" y="60" width="16" height="388" fill="${shade(wood, -20)}"/><rect x="314" y="60" width="16" height="388" fill="${shade(wood, -20)}"/>
  ${[120, 220, 320, 420].map((y) => `<rect x="62" y="${y}" width="276" height="14" rx="2" fill="${wood}"/>`).join('')}
  <rect x="110" y="70" width="22" height="50" fill="#2F6B4F"/><rect x="134" y="80" width="18" height="40" fill="#E9C46A"/><rect x="154" y="66" width="20" height="54" fill="#D97C5B"/>
  <circle cx="260" cy="190" r="28" fill="#F1E4CC"/><path d="M110 220 L130 170 L150 220 Z" fill="#2F6B4F"/>
  <rect x="200" y="270" width="90" height="50" rx="4" fill="#C9D6CF"/><rect x="110" y="370" width="60" height="50" rx="30" fill="#D97C5B"/>`;
export const table = (wood = '#9C6B3D') => (p) => `${def(p, grad(p, 'w', wood, 25, -25, 0, 1))}
  ${shadow(p, 200, 448, 170)}
  <ellipse cx="200" cy="230" rx="170" ry="46" fill="url(#${p}w)"/><path d="M30 230 Q30 252 200 278 Q370 252 370 230 L370 240 Q370 266 200 288 Q30 266 30 240 Z" fill="${shade(wood, -30)}"/>
  <path d="M200 280 L200 410" stroke="${shade(wood, -35)}" stroke-width="26"/>
  <path d="M110 440 Q200 400 290 440" stroke="${shade(wood, -35)}" stroke-width="18" fill="none" stroke-linecap="round"/>
  <path d="M130 214 Q200 200 280 214" stroke="#fff" stroke-width="5" opacity=".2" fill="none" stroke-linecap="round"/>`;
export const rug = (c = '#C44E3B', c2 = '#F1E4CC') => (p) => `${def(p)}
  ${shadow(p, 200, 440, 180, 0.12)}
  <g transform="translate(200 260) scale(1 .62) rotate(45)"><rect x="-170" y="-170" width="340" height="340" rx="6" fill="${c}"/>
  <rect x="-140" y="-140" width="280" height="280" fill="none" stroke="${c2}" stroke-width="12"/>
  <rect x="-70" y="-70" width="140" height="140" fill="${c2}" transform="rotate(45)"/><rect x="-34" y="-34" width="68" height="68" fill="${c}" transform="rotate(45)"/></g>`;
