// Gera SVGs estilizados como cartas Yu-Gi-Oh para servir de placeholder.
// Uso: node tools/generate-placeholders.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(__dirname, '..', 'src', 'assets', 'images', 'cards');
const iconsDir = resolve(__dirname, '..', 'src', 'assets', 'images', 'icons');
mkdirSync(outDir, { recursive: true });
mkdirSync(iconsDir, { recursive: true });

const CARDS = [
  ['blue-eyes-white-dragon','Blue-Eyes White Dragon','Normal Monster','LIGHT',8,3000,2500],
  ['dark-magician','Dark Magician','Normal Monster','DARK',7,2500,2100],
  ['dark-magician-girl','Dark Magician Girl','Effect Monster','DARK',6,2000,1700],
  ['red-eyes-black-dragon','Red-Eyes Black Dragon','Normal Monster','DARK',7,2400,2000],
  ['ten-thousand-dragon','Ten Thousand Dragon','Normal Monster','WIND',10,10000,10000],
  ['cyber-dragon','Cyber Dragon','Effect Monster','LIGHT',5,2100,1600],
  ['elemental-hero-neos','Elemental HERO Neos','Normal Monster','LIGHT',7,2500,2000],
  ['exodia-the-forbidden-one','Exodia the Forbidden One','Effect Monster','DARK',3,1000,1000],
  ['exodia-necross','Exodia Necross','Effect Monster','DARK',8,1800,0],
  ['time-wizard','Time Wizard','Effect Monster','LIGHT',2,500,400],
  ['gaia-the-fierce-knight','Gaia The Fierce Knight','Normal Monster','EARTH',7,2300,2100],
  ['flame-swordsman','Flame Swordsman','Fusion Monster','FIRE',5,1800,1600],
  ['summoned-skull','Summoned Skull','Effect Monster','DARK',6,2500,1200],
  ['celtic-guardian','Celtic Guardian','Normal Monster','EARTH',4,1400,1200],
  ['kuriboh','Kuriboh','Effect Monster','DARK',1,300,200],
  ['mystical-elf','Mystical Elf','Normal Monster','LIGHT',4,800,2000],
  ['curse-of-dragon','Curse of Dragon','Normal Monster','DARK',5,2000,1500],
  ['pot-of-greed','Pot of Greed','Spell Card','—',null,null,null],
  ['mirror-force','Mirror Force','Trap Card','—',null,null,null],
  ['monster-reborn','Monster Reborn','Spell Card','—',null,null,null],
  ['raigeki','Raigeki','Spell Card','—',null,null,null],
  ['jinzo','Jinzo','Effect Monster','DARK',6,2400,1500],
  ['relinquished','Relinquished','Ritual Monster','DARK',1,0,0],
  ['thousand-eyes-restrict','Thousand-Eyes Restrict','Fusion Monster','DARK',1,0,0],
  ['gate-guardian','Gate Guardian','Effect Monster','DARK',11,3750,3400],
  ['black-luster-soldier','Black Luster Soldier','Ritual Monster','EARTH',8,3000,2500],
  ['elemental-hero-flame-wingman','Elemental HERO Flame Wingman','Fusion Monster','FIRE',6,2100,1200],
  ['elemental-hero-sparkman','Elemental HERO Sparkman','Normal Monster','LIGHT',4,1600,1400],
  ['summoned-skull-2','Summoned Skull (Alt)','Effect Monster','DARK',6,2500,1200],
  ['exodia-necross-2','Exodia Necross (Alt)','Effect Monster','DARK',8,1800,0]
];

const TYPE_COLORS = {
  'Normal Monster':   { main: '#C8A36B', accent: '#7E5A2F' },
  'Effect Monster':   { main: '#C16E3A', accent: '#6F3416' },
  'Fusion Monster':   { main: '#8255A4', accent: '#3F1F5C' },
  'Ritual Monster':   { main: '#4A7DBE', accent: '#1F3F73' },
  'Synchro Monster':  { main: '#E8E8E8', accent: '#7A7A7A' },
  'Xyz Monster':      { main: '#1C1C1C', accent: '#000000' },
  'Spell Card':       { main: '#1F9D7A', accent: '#0D4F3E' },
  'Trap Card':        { main: '#BD3661', accent: '#5C1129' }
};

const ATTR_COLORS = {
  LIGHT: '#E6C24A',
  DARK:  '#3A2660',
  FIRE:  '#C8302F',
  WATER: '#2D6FB1',
  EARTH: '#6E4A22',
  WIND:  '#3E8C57',
  '—':   '#444'
};

function escapeXml(s) {
  return String(s).replace(/[<>&'"]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;',"'":'&apos;','"':'&quot;'}[c]));
}

function fitName(name) {
  // quebra em até 2 linhas se necessário
  if (name.length <= 22) return [name];
  const words = name.split(' ');
  const half = Math.ceil(words.length / 2);
  return [words.slice(0, half).join(' '), words.slice(half).join(' ')];
}

function svgCard(slug, name, type, attribute, level, atk, def) {
  const W = 421, H = 614;
  const tc = TYPE_COLORS[type];
  const ac = ATTR_COLORS[attribute] || '#444';
  const isMonster = type.includes('Monster');
  const initials = name.split(/\s+/).filter(Boolean).slice(0,3).map(w => w[0]).join('').toUpperCase();
  const lines = fitName(name);

  const stars = isMonster && level
    ? Array.from({ length: Math.min(level, 12) }, (_, i) => {
        const cx = W - 30 - i * 22;
        return `<circle cx="${cx}" cy="118" r="8" fill="#E89B2A" stroke="#5A2A06" stroke-width="1.2"/>`;
      }).join('')
    : '';

  const stats = isMonster
    ? `
      <g font-family="Georgia, serif" fill="#fff" font-weight="700">
        <rect x="40" y="${H-90}" width="${W-80}" height="46" fill="#000" opacity="0.55" rx="4"/>
        <text x="60" y="${H-58}" font-size="22">ATK / ${atk}</text>
        <text x="${W-60}" y="${H-58}" font-size="22" text-anchor="end">DEF / ${def}</text>
      </g>`
    : '';

  const typeLine = `[ ${type.toUpperCase()} ]`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escapeXml(name)}">
  <defs>
    <linearGradient id="border" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%"  stop-color="#F4D068"/>
      <stop offset="50%" stop-color="#B7892A"/>
      <stop offset="100%" stop-color="#F4D068"/>
    </linearGradient>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"  stop-color="${tc.main}"/>
      <stop offset="100%" stop-color="${tc.accent}"/>
    </linearGradient>
    <radialGradient id="art" cx="50%" cy="45%" r="65%">
      <stop offset="0%"  stop-color="rgba(255,255,255,0.35)"/>
      <stop offset="60%" stop-color="rgba(255,255,255,0.05)"/>
      <stop offset="100%" stop-color="rgba(0,0,0,0.55)"/>
    </radialGradient>
    <pattern id="noise" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="4" fill="#000" opacity="0"/>
      <circle cx="1" cy="1" r="0.4" fill="#000" opacity="0.18"/>
      <circle cx="3" cy="3" r="0.4" fill="#fff" opacity="0.10"/>
    </pattern>
  </defs>

  <!-- moldura externa dourada -->
  <rect x="0" y="0" width="${W}" height="${H}" rx="18" ry="18" fill="url(#border)"/>
  <!-- fundo da carta (cor do tipo) -->
  <rect x="14" y="14" width="${W-28}" height="${H-28}" rx="10" ry="10" fill="url(#bg)"/>
  <rect x="14" y="14" width="${W-28}" height="${H-28}" rx="10" ry="10" fill="url(#noise)"/>

  <!-- nome da carta -->
  <g font-family="Georgia, 'Times New Roman', serif" font-weight="700" fill="#1a1208">
    ${lines.length === 1
      ? `<text x="34" y="62" font-size="${name.length > 18 ? 22 : 26}">${escapeXml(lines[0])}</text>`
      : `<text x="34" y="50" font-size="22">${escapeXml(lines[0])}</text>
         <text x="34" y="76" font-size="22">${escapeXml(lines[1])}</text>`
    }
  </g>

  <!-- símbolo do atributo -->
  <g>
    <circle cx="${W-44}" cy="56" r="26" fill="${ac}" stroke="#FFE9A8" stroke-width="2.5"/>
    <text x="${W-44}" y="63" font-family="Georgia, serif" font-size="18" font-weight="700"
          fill="#FFEFC4" text-anchor="middle">${escapeXml(attribute)}</text>
  </g>

  <!-- estrelas (level) -->
  ${stars}

  <!-- janela de arte -->
  <g>
    <rect x="36" y="${isMonster ? 140 : 104}" width="${W-72}" height="280" fill="#0a0a0a" stroke="#7E5A2F" stroke-width="3"/>
    <rect x="36" y="${isMonster ? 140 : 104}" width="${W-72}" height="280" fill="url(#art)"/>
    <text x="${W/2}" y="${isMonster ? 320 : 284}" font-family="Georgia, serif" font-size="120" font-weight="900"
          fill="rgba(255,255,255,0.85)" text-anchor="middle" letter-spacing="4">${escapeXml(initials)}</text>
    <text x="${W/2}" y="${isMonster ? 360 : 324}" font-family="Georgia, serif" font-size="14"
          fill="rgba(255,255,255,0.6)" text-anchor="middle" letter-spacing="2">YugiTCG · PROOF</text>
  </g>

  <!-- linha de tipo -->
  <g>
    <rect x="36" y="438" width="${W-72}" height="28" fill="#1b120a" opacity="0.55" rx="3"/>
    <text x="${W/2}" y="457" font-family="Georgia, serif" font-size="14" font-weight="700"
          fill="#FFEFC4" text-anchor="middle" letter-spacing="2">${escapeXml(typeLine)}</text>
  </g>

  <!-- caixa de descrição -->
  <g>
    <rect x="36" y="474" width="${W-72}" height="${isMonster ? 70 : 116}" fill="#f4e3b6" stroke="#7E5A2F" stroke-width="1"/>
    <text x="50" y="496" font-family="Georgia, serif" font-size="11" fill="#1a1208">
      <tspan x="50" dy="0">Carta artística em tamanho aumentado.</tspan>
      <tspan x="50" dy="14">Impressão premium · Acabamento dourado.</tspan>
      <tspan x="50" dy="14" font-style="italic" opacity="0.7">YugiTCG · réplica para colecionador.</tspan>
    </text>
  </g>

  ${stats}

  <!-- assinatura inferior -->
  <text x="${W-30}" y="${H-20}" font-family="Georgia, serif" font-size="9"
        fill="#1a1208" opacity="0.7" text-anchor="end">YugiTCG · ${slug}</text>
</svg>`;
}

for (const [slug, name, type, attribute, level, atk, def] of CARDS) {
  const svg = svgCard(slug, name, type, attribute, level, atk, def);
  writeFileSync(resolve(outDir, `${slug}.svg`), svg, 'utf8');
}

// Logo YGO
const logo = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%"  stop-color="#F4D068"/>
      <stop offset="50%" stop-color="#B7892A"/>
      <stop offset="100%" stop-color="#F4D068"/>
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="92" fill="#0b0b14" stroke="url(#g)" stroke-width="6"/>
  <!-- pirâmide do milênio estilizada -->
  <polygon points="100,38 168,160 32,160" fill="none" stroke="url(#g)" stroke-width="5" stroke-linejoin="round"/>
  <!-- olho do milênio -->
  <ellipse cx="100" cy="118" rx="34" ry="20" fill="#0b0b14" stroke="url(#g)" stroke-width="3"/>
  <circle cx="100" cy="118" r="10" fill="url(#g)"/>
  <circle cx="100" cy="118" r="4"  fill="#0b0b14"/>
  <!-- raios -->
  <g stroke="url(#g)" stroke-width="3" stroke-linecap="round">
    <line x1="100" y1="92" x2="100" y2="78"/>
    <line x1="60"  y1="118" x2="48"  y2="118"/>
    <line x1="140" y1="118" x2="152" y2="118"/>
    <line x1="100" y1="138" x2="100" y2="150"/>
  </g>
  <text x="100" y="186" font-family="Georgia, serif" font-size="14" font-weight="700"
        fill="url(#g)" text-anchor="middle" letter-spacing="3">YUGITCG</text>
</svg>`;
writeFileSync(resolve(iconsDir, 'yugioh-logo.svg'), logo, 'utf8');

console.log(`Gerados ${CARDS.length} cartas + 1 logo em ${outDir}`);
