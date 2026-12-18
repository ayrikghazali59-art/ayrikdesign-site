/**
 * Converts the Great Vibes TTF into the JSON typeface format used by Three.js TextGeometry.
 * Run with: node scripts/build-typeface.cjs
 */
const fs = require('fs');
const path = require('path');
const opentype = require('opentype.js');

const fontPath = path.join(__dirname, '..', 'public', 'fonts', 'GreatVibes-Regular.ttf');
const outPath = path.join(__dirname, '..', 'public', 'models', 'ayrik-typeface.json');
const font = opentype.loadSync(fontPath);
const resolution = font.unitsPerEm || 1000;

const num = (n) => Number(n.toFixed(2));

function glyphPath(glyph) {
  // y is flipped because OpenType uses a y-down coordinate system.
  const p = glyph.getPath(0, 0, resolution);
  const parts = [];
  for (const c of p.commands) {
    if (c.type === 'M') parts.push('m', num(c.x), num(-c.y));
    else if (c.type === 'L') parts.push('l', num(c.x), num(-c.y));
    else if (c.type === 'Q') parts.push('q', num(c.x1), num(-c.y1), num(c.x), num(-c.y));
    else if (c.type === 'C') parts.push('b', num(c.x1), num(-c.y1), num(c.x2), num(-c.y2), num(c.x), num(-c.y));
    else if (c.type === 'Z') parts.push('l', 0, 0);
  }
  return parts.join(' ');
}

const glyphs = {};
for (let i = 32; i < 127; i++) {
  const ch = String.fromCharCode(i);
  const g = font.charToGlyph(ch);
  const bb = g.getBoundingBox();
  glyphs[ch] = {
    x_min: num(bb.x1),
    x_max: num(bb.x2),
    ha: num(g.advanceWidth || resolution * 0.4),
    o: glyphPath(g),
  };
}

const ascender = font.ascender;
const descender = font.descender;
const data = {
  glyphs,
  familyName: 'Great Vibes',
  ascender,
  descender,
  underlinePosition: -100,
  underlineThickness: 50,
  boundingBox: {
    xMin: -200,
    xMax: resolution * 1.4,
    yMin: descender,
    yMax: ascender,
  },
  resolution,
  original_font_information: {
    format: 0,
    fontFamily: 'Great Vibes',
    fontSubfamily: 'Regular',
    fullName: 'Great Vibes',
    postScriptName: 'GreatVibes-Regular',
  },
};

fs.writeFileSync(outPath, JSON.stringify(data));
console.log(`Typeface written to ${outPath} (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
