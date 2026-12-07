// Regenerates public/og.png, favicon-32.png and apple-touch-icon.png from SVG.
// Run with: node scripts/generate-images.mjs
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const favicon = await readFile(new URL('../public/favicon.svg', import.meta.url));
await sharp(favicon, { density: 300 }).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp(favicon, { density: 600 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g" cx="85%" cy="10%" r="70%">
      <stop offset="0" stop-color="#5eead4" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#5eead4" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a0c10"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="80" y="80" width="72" height="72" rx="16" fill="#5eead4"/>
  <text x="116" y="128" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="30" fill="#04201c">MV</text>
  <text x="80" y="330" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="96" letter-spacing="-3" fill="#e8ebf1">Marvin Veliz</text>
  <text x="80" y="400" font-family="Arial, Helvetica, sans-serif" font-size="44" fill="#9aa3b2">WordPress Developer</text>
  <text x="80" y="530" font-family="Courier New, monospace" font-size="26" fill="#5eead4">Security · Malware recovery · Performance · Care</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og.png');
console.log('Images generated.');
