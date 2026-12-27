/* ==========================================================================
   가블리트 가블러즈 - 카툰 아트 & 이펙트 모듈 (art.js)
   ========================================================================== */
(function (global) {
  'use strict';

  const CHARS = [
    { id: 'gobbler', name: '가블러' },
    { id: 'chick',   name: '병아리' },
    { id: 'duck',    name: '오리' },
    { id: 'cat',     name: '고양이' },
    { id: 'rabbit',  name: '토끼' }
  ];

  const COLORS = {
    teal:     { id: 'teal',     name: '청록', main: '#3CA4B2', light: '#7CD1DB', dark: '#236F7B', accent: '#F29B38' },
    orange:   { id: 'orange',   name: '주황', main: '#F08C3A', light: '#F8BA7D', dark: '#BE5C16', accent: '#4EBAC9' },
    yellow:   { id: 'yellow',   name: '버터', main: '#F4C94D', light: '#FCE38A', dark: '#C49018', accent: '#E87A5D' },
    pink:     { id: 'pink',     name: '벚꽃', main: '#E9839E', light: '#F6B6C7', dark: '#B54E68', accent: '#FCE068' },
    green:    { id: 'green',    name: '초원', main: '#65BA79', light: '#9BD9A9', dark: '#3A824D', accent: '#FCE068' },
    lavender: { id: 'lavender', name: '보라', main: '#9A82D1', light: '#C4B3EB', dark: '#6A52A3', accent: '#F8C66E' }
  };

  const THEME_META_COLORS = {
    morning: '#C8813D',
    day: '#C8813D',
    sunset: '#B86A30',
    night: '#5B391E'
  };

  function getThemeIconSVG(setting, resolved) {
    const t = resolved || 'day';
    const autoBadge = setting === 'auto'
      ? '<circle cx="19" cy="19" r="4.8" fill="#4A2B13"/><text x="19" y="21.3" text-anchor="middle" font-size="7" font-weight="800" fill="#FFFDF7" font-family="sans-serif">A</text>'
      : '';
    if (t === 'morning') return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4.5 16 H19.5" stroke="#4A2B13" stroke-width="2" stroke-linecap="round"/><path d="M7.5 16 A4.5 4.5 0 0 1 16.5 16" fill="#FDE058" stroke="#4A2B13" stroke-width="1.8"/><path d="M12 5.5 V8 M6.5 9 L8 10.5 M17.5 9 L16 10.5" stroke="#4A2B13" stroke-width="1.8" stroke-linecap="round"/>${autoBadge}</svg>`;
    if (t === 'sunset') return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="5" fill="#F28A30" stroke="#4A2B13" stroke-width="1.8"/><path d="M4 17.2 H20" stroke="#4A2B13" stroke-width="2" stroke-linecap="round"/>${autoBadge}</svg>`;
    if (t === 'night') return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15.5 5 A7.2 7.2 0 1 0 18.8 16.6 A5.5 5.5 0 1 1 15.5 5 Z" fill="#FDE058" stroke="#4A2B13" stroke-width="1.8" stroke-linejoin="round"/>${autoBadge}</svg>`;
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4.6" fill="#FDE058" stroke="#4A2B13" stroke-width="1.8"/><path d="M12 2.8 V5 M12 19 V21.2 M2.8 12 H5 M19 12 H21.2 M5.4 5.4 L7 7 M17 17 L18.6 18.6 M18.6 5.4 L17 7 M7 17 L5.4 18.6" stroke="#4A2B13" stroke-width="1.8" stroke-linecap="round"/>${autoBadge}</svg>`;
  }

  function getBgmIconSVG(on) {
    return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path d="M9 17 V7 L18 5 V15" stroke="#4A2B13" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="7" cy="17" r="2.6" fill="${on ? '#65BA79' : '#D8CFC2'}" stroke="#4A2B13" stroke-width="1.8"/>
      <circle cx="16" cy="15" r="2.6" fill="${on ? '#65BA79' : '#D8CFC2'}" stroke="#4A2B13" stroke-width="1.8"/>
      ${on ? '' : '<path d="M4 4 L20 20" stroke="#D94832" stroke-width="2.2" stroke-linecap="round"/>'}
    </svg>`;
  }

  function getSoundIconSVG(on) {
    return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path d="M5 9.8 H8.5 L13.5 5.8 V18.2 L8.5 14.2 H5 Z" fill="${on ? '#F08C3A' : '#D8CFC2'}" stroke="#4A2B13" stroke-width="1.9" stroke-linejoin="round"/>
      ${on ? '<path d="M16.5 9.2 C18 10.6 18 13.4 16.5 14.8 M19 6.8 C21.2 9.4 21.2 14.6 19 17.2" stroke="#4A2B13" stroke-width="1.8" stroke-linecap="round"/>'
           : '<path d="M16 9.5 L20.5 14.5 M20.5 9.5 L16 14.5" stroke="#D94832" stroke-width="2" stroke-linecap="round"/>'}
    </svg>`;
  }

  function getStarPipSVG(filled) {
    return `<svg width="14" height="14" viewBox="0 0 20 20" fill="none">
      <path d="M10 2 L12.4 7 L18 7.8 L14 11.7 L14.9 17.2 L10 14.6 L5.1 17.2 L6 11.7 L2 7.8 L7.6 7 Z"
        fill="${filled ? '#FFE052' : 'rgba(255,253,245,0.45)'}" stroke="#4A2B13" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>`;
  }

  /* ==================== BOLD CEL-SHADED CARTOON CHARACTERS ==================== */
  function createCharacterSVG(charId, colorId, expr) {
    const c = COLORS[colorId] || COLORS.teal;
    const e = expr || 'idle';
    const ink = '#3D2210';

    const winArms = (e === 'win')
      ? `<path d="M19 66 C7 58 3 49 7 44 C11 40 18 48 22 57 Z" fill="${c.main}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
         <path d="M81 66 C93 58 97 49 93 44 C89 40 82 48 78 57 Z" fill="${c.main}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>`
      : '';

    let topFeature = '';
    if (charId === 'gobbler') {
      topFeature = `<path d="M51 22 C54 7 69 2 74 11 C77 16 69 21 63 21 C68 23 65 28 57 25 Z" fill="${c.accent}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M56 17 C60 11 66 9 69 12" stroke="#FFFDF5" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>`;
    } else if (charId === 'chick') {
      topFeature = `<path d="M41 21 C38 8 47 6 50 15 C53 6 62 8 59 21" fill="${c.main}" stroke="${ink}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (charId === 'duck') {
      topFeature = `<path d="M47 20 C45 7 58 6 56 19" fill="${c.main}" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`;
    } else if (charId === 'cat') {
      topFeature = `<path d="M24 33 L19 8 L41 22 Z" fill="${c.main}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M76 33 L81 8 L59 22 Z" fill="${c.main}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M26 27 L23 14 L36 22 Z" fill="#F8B0C2"/>
        <path d="M74 27 L77 14 L64 22 Z" fill="#F8B0C2"/>`;
    } else if (charId === 'rabbit') {
      topFeature = `<ellipse cx="36" cy="15" rx="8" ry="15" transform="rotate(-11 36 15)" fill="${c.main}" stroke="${ink}" stroke-width="2.8"/>
        <ellipse cx="64" cy="15" rx="8" ry="15" transform="rotate(11 64 15)" fill="${c.main}" stroke="${ink}" stroke-width="2.8"/>
        <ellipse cx="36" cy="16" rx="3.8" ry="9" transform="rotate(-11 36 16)" fill="#F8B0C2"/>
        <ellipse cx="64" cy="16" rx="3.8" ry="9" transform="rotate(11 64 16)" fill="#F8B0C2"/>`;
    }

    let eyes = '';
    if (e === 'sleep') {
      eyes = `<path d="M33 49 Q40 55 47 49" stroke="${ink}" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path d="M53 49 Q60 55 67 49" stroke="${ink}" stroke-width="3" stroke-linecap="round" fill="none"/>
        <circle cx="68" cy="59" r="5.5" fill="#DDF4FF" stroke="${ink}" stroke-width="1.8" opacity="0.92"/>`;
    } else if (e === 'win') {
      eyes = `<path d="M38 35 L41 42.5 L49 43.5 L43 49 L44.8 57 L38 52.8 L31.2 57 L33 49 L27 43.5 L35 42.5 Z" fill="#FFE45E" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M62 35 L65 42.5 L73 43.5 L67 49 L68.8 57 L62 52.8 L55.2 57 L57 49 L51 43.5 L59 42.5 Z" fill="#FFE45E" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>`;
    } else if (e === 'dizzy') {
      eyes = `<circle cx="39" cy="47" r="8.5" fill="#FFFDF5" stroke="${ink}" stroke-width="2.4"/>
        <circle cx="61" cy="47" r="8.5" fill="#FFFDF5" stroke="${ink}" stroke-width="2.4"/>
        <path d="M39 47 m-1 0 a1.5 1.5 0 1 1 3 0 a3.5 3.5 0 1 1 -6.5 0 a5.5 5.5 0 1 1 9 2" stroke="${ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M61 47 m-1 0 a1.5 1.5 0 1 1 3 0 a3.5 3.5 0 1 1 -6.5 0 a5.5 5.5 0 1 1 9 2" stroke="${ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    } else if (e === 'lose') {
      eyes = `<path d="M32 47 L45 51 M68 47 L55 51" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
        <path d="M35 53 V79 M42 53 V77 M58 53 V77 M65 53 V79" stroke="#7ED4F7" stroke-width="4.5" stroke-linecap="round" opacity="0.9"/>`;
    } else if (charId === 'gobbler') {
      eyes = `<path d="M28 48 C28 36 39 33 48 40 C51 32 67 31 71 44 C73 53 64 58 53 56 C49 58 30 58 28 48 Z" fill="#FFFDF5" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="42.5" cy="48" r="4.4" fill="${ink}"/>
        <circle cx="58.5" cy="47" r="4.4" fill="${ink}"/>
        <circle cx="44" cy="46.2" r="1.7" fill="#FFFDF5"/>
        <circle cx="60" cy="45.2" r="1.7" fill="#FFFDF5"/>`;
    } else {
      eyes = `<ellipse cx="39" cy="47" rx="6.2" ry="7.2" fill="#FFFDF5" stroke="${ink}" stroke-width="2.3"/>
        <ellipse cx="61" cy="47" rx="6.2" ry="7.2" fill="#FFFDF5" stroke="${ink}" stroke-width="2.3"/>
        <circle cx="40.5" cy="47.5" r="3.4" fill="${ink}"/>
        <circle cx="59.5" cy="47.5" r="3.4" fill="${ink}"/>
        <circle cx="41.8" cy="45.6" r="1.5" fill="#FFFDF5"/>
        <circle cx="60.8" cy="45.6" r="1.5" fill="#FFFDF5"/>`;
    }

    let mouth = '';
    if (e === 'gobble') {
      mouth = `<ellipse cx="50" cy="70" rx="19" ry="15.5" fill="${ink}"/>
        <ellipse cx="50" cy="78" rx="12" ry="6" fill="#E8748C"/>
        ${charId === 'gobbler' ? '<rect x="44" y="55.5" width="11" height="9" rx="2.2" fill="#FFFDF5" stroke="#3D2210" stroke-width="1.6"/>' : ''}`;
    } else if (e === 'yawn') {
      mouth = `<ellipse cx="50" cy="68" rx="8" ry="10" fill="${ink}"/>
        <ellipse cx="50" cy="73.5" rx="5" ry="3.5" fill="#E8748C"/>`;
    } else if (e === 'scared') {
      mouth = `<path d="M35 76 C36 63 44 60 50 60 C56 60 64 63 65 76 C60 72 40 72 35 76 Z" fill="${ink}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
        <ellipse cx="50" cy="71" rx="7" ry="3.2" fill="#E8748C"/>
        <path d="M78 36 C78 36 84 44 84 47.5 A6 6 0 1 1 72 47.5 C72 44 78 36 78 36 Z" fill="#8FE0FF" stroke="${ink}" stroke-width="1.8"/>`;
    } else if (e === 'dizzy') {
      mouth = `<path d="M35 78 C36 63 44 60 50 60 C56 60 64 63 65 78 C58 74 42 74 35 78 Z" fill="${ink}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
        <ellipse cx="50" cy="73" rx="8" ry="3.5" fill="#E8748C"/>`;
    } else if (charId === 'gobbler' || e === 'win') {
      mouth = `<path d="M30 59 Q50 56 70 59 C71 80 61 88 50 88 C39 88 29 80 30 59 Z" fill="${ink}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M36 77 Q50 70 64 77 C60 85 40 85 36 77 Z" fill="#E8748C"/>
        <rect x="43.5" y="57.5" width="11.5" height="9" rx="2.2" fill="#FFFDF5" stroke="${ink}" stroke-width="1.8"/>`;
    } else if (charId === 'chick') {
      mouth = `<path d="M42 58 L50 67 L58 58 Z" fill="#FA9E24" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>`;
    } else if (charId === 'duck') {
      mouth = `<ellipse cx="50" cy="62" rx="13.5" ry="6.2" fill="#FA9E24" stroke="${ink}" stroke-width="2.2"/>
        <path d="M40 62 Q50 66 60 62" stroke="${ink}" stroke-width="1.6" fill="none"/>`;
    } else if (charId === 'cat') {
      mouth = `<path d="M42 60 Q46 66 50 60 Q54 66 58 60" stroke="${ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M20 57 L31 59 M21 64 L31 63 M80 57 L69 59 M79 64 L69 63" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>`;
    } else {
      mouth = `<path d="M43 61 Q46.5 66 50 61 Q53.5 66 57 61" stroke="${ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    }

    return `<svg width="100" height="112" class="w-full h-full block overflow-visible" viewBox="0 0 100 112" fill="none">
      ${winArms}
      ${topFeature}
      <path d="M16 101 C17 44 25 18 50 18 C75 18 83 44 84 101 C84 106 76 109 50 109 C24 109 16 106 16 101 Z" fill="${c.main}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M68 24 C77 35 81 60 82 100 C82 104 75 106 62 107 C71 95 73 56 68 24 Z" fill="${c.dark}" opacity="0.34"/>
      <path d="M25 39 C28 27 37 22 47 22" stroke="${c.light}" stroke-width="4.5" stroke-linecap="round" opacity="0.82"/>
      <path d="M22 102 Q50 107 78 102" stroke="${c.dark}" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
      <ellipse cx="29" cy="59" rx="5.8" ry="3.4" fill="#F48096" opacity="0.58"/>
      <ellipse cx="71" cy="59" rx="5.8" ry="3.4" fill="#F48096" opacity="0.58"/>
      ${eyes}
      ${mouth}
    </svg>`;
  }

  /* ==================== ROPE-TIED 2.5D PERSPECTIVE CARTOON BOARD ==================== */
  function ropeKnotSVG(x, y, scale) {
    const r = (scale || 1) * 7.2;
    return `<g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
      <line x1="${(-r).toFixed(1)}" y1="${(-r).toFixed(1)}" x2="${r.toFixed(1)}" y2="${r.toFixed(1)}" stroke="#4A2B13" stroke-width="5.6" stroke-linecap="round"/>
      <line x1="${(-r).toFixed(1)}" y1="${(-r).toFixed(1)}" x2="${r.toFixed(1)}" y2="${r.toFixed(1)}" stroke="#DFC08A" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="${r.toFixed(1)}" y1="${(-r).toFixed(1)}" x2="${(-r).toFixed(1)}" y2="${r.toFixed(1)}" stroke="#4A2B13" stroke-width="5.6" stroke-linecap="round"/>
      <line x1="${r.toFixed(1)}" y1="${(-r).toFixed(1)}" x2="${(-r).toFixed(1)}" y2="${r.toFixed(1)}" stroke="#EBD09D" stroke-width="2.8" stroke-linecap="round"/>
    </g>`;
  }

  function renderPerspBoardSVG(svg, PERSP, projectUV, board, activeSize, fromIdx, hoverCell, canPlaceFn) {
    const pTL = projectUV(0, 0), pTR = projectUV(1, 0), pBR = projectUV(1, 1), pBL = projectUV(0, 1);
    const fTL = { x: pTL.x - 16, y: pTL.y - 12 }, fTR = { x: pTR.x + 16, y: pTR.y - 12 };
    const fBR = { x: pBR.x + 18, y: pBR.y + 14 }, fBL = { x: pBL.x - 18, y: pBL.y + 14 };

    const v1T = projectUV(1 / 3, 0.01), v1B = projectUV(1 / 3, 0.99);
    const v2T = projectUV(2 / 3, 0.01), v2B = projectUV(2 / 3, 0.99);
    const h1L = projectUV(0.01, PERSP.vStops[1]), h1R = projectUV(0.99, PERSP.vStops[1]);
    const h2L = projectUV(0.01, PERSP.vStops[2]), h2R = projectUV(0.99, PERSP.vStops[2]);

    const k11 = projectUV(1 / 3, PERSP.vStops[1]);
    const k21 = projectUV(2 / 3, PERSP.vStops[1]);
    const k12 = projectUV(1 / 3, PERSP.vStops[2]);
    const k22 = projectUV(2 / 3, PERSP.vStops[2]);

    let highlightPolys = '';
    if (activeSize > 0) {
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const idx = r * 3 + c;
          if (!canPlaceFn(activeSize, idx, fromIdx)) continue;
          const isHover = hoverCell === idx;
          const isGob = board[idx].length > 0;
          const q0 = projectUV(PERSP.uStops[c] + 0.016, PERSP.vStops[r] + 0.016);
          const q1 = projectUV(PERSP.uStops[c + 1] - 0.016, PERSP.vStops[r] + 0.016);
          const q2 = projectUV(PERSP.uStops[c + 1] - 0.016, PERSP.vStops[r + 1] - 0.016);
          const q3 = projectUV(PERSP.uStops[c] + 0.016, PERSP.vStops[r + 1] - 0.016);
          const fill = isGob
            ? (isHover ? 'rgba(250,174,72,0.62)' : 'rgba(250,174,72,0.28)')
            : (isHover ? 'rgba(164,238,118,0.62)' : 'rgba(164,238,118,0.26)');
          const stroke = isHover ? (isGob ? '#D66C1E' : '#3E913A') : 'none';
          highlightPolys += `<polygon points="${q0.x},${q0.y} ${q1.x},${q1.y} ${q2.x},${q2.y} ${q3.x},${q3.y}" fill="${fill}" stroke="${stroke}" stroke-width="2.6"/>`;
        }
      }
    }

    svg.innerHTML = `
      <polygon points="${fBL.x + 2},${fBL.y + 18} ${fBR.x - 2},${fBR.y + 18} ${fBR.x + 4},${fBR.y + 24} ${fBL.x - 4},${fBL.y + 24}" fill="rgba(34, 62, 16, 0.28)"/>
      <polygon points="${fBL.x},${fBL.y} ${fBR.x},${fBR.y} ${fBR.x},${fBR.y + 14} ${fBL.x},${fBL.y + 14}" fill="#8A4B1B" stroke="#4A2B13" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="${fTL.x},${fTL.y} ${fTR.x},${fTR.y} ${fBR.x},${fBR.y} ${fBL.x},${fBL.y}" fill="#CE8540" stroke="#4A2B13" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="${pTL.x},${pTL.y} ${pTR.x},${pTR.y} ${pBR.x},${pBR.y} ${pBL.x},${pBL.y}" fill="#7BC238" stroke="#4A2B13" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M${pTL.x + 24} ${pTL.y + 28} l3 -6 l3 6 M${pTR.x - 32} ${pTR.y + 26} l3 -6 l3 6 M${pBL.x + 30} ${pBL.y - 24} l4 -7 l4 7 M${pBR.x - 38} ${pBR.y - 22} l4 -7 l4 7" stroke="#5A9A22" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${pTL.x + 14}" cy="${pTL.y + 12}" r="3.4" fill="#FFFDF5" stroke="#4A2B13" stroke-width="1.2"/><circle cx="${pTL.x + 14}" cy="${pTL.y + 12}" r="1.3" fill="#F8C83E"/>
      <circle cx="${pTR.x - 14}" cy="${pTR.y + 12}" r="3.4" fill="#FFFDF5" stroke="#4A2B13" stroke-width="1.2"/><circle cx="${pTR.x - 14}" cy="${pTR.y + 12}" r="1.3" fill="#F8C83E"/>
      <circle cx="${pBL.x + 18}" cy="${pBL.y - 12}" r="4.2" fill="#FFFDF5" stroke="#4A2B13" stroke-width="1.3"/><circle cx="${pBL.x + 18}" cy="${pBL.y - 12}" r="1.6" fill="#F8C83E"/>
      <circle cx="${pBR.x - 18}" cy="${pBR.y - 12}" r="4.2" fill="#FFFDF5" stroke="#4A2B13" stroke-width="1.3"/><circle cx="${pBR.x - 18}" cy="${pBR.y - 12}" r="1.6" fill="#F8C83E"/>
      ${highlightPolys}
      <line x1="${v1T.x}" y1="${v1T.y}" x2="${v1B.x}" y2="${v1B.y}" stroke="#4A2B13" stroke-width="12.5" stroke-linecap="round"/>
      <line x1="${v1T.x}" y1="${v1T.y}" x2="${v1B.x}" y2="${v1B.y}" stroke="#468E9B" stroke-width="7.8" stroke-linecap="round"/>
      <line x1="${v1T.x - 1.6}" y1="${v1T.y + 2}" x2="${v1B.x - 1.6}" y2="${v1B.y - 2}" stroke="#83CCD6" stroke-width="2.1" stroke-linecap="round" opacity="0.75"/>
      <line x1="${v2T.x}" y1="${v2T.y}" x2="${v2B.x}" y2="${v2B.y}" stroke="#4A2B13" stroke-width="12.5" stroke-linecap="round"/>
      <line x1="${v2T.x}" y1="${v2T.y}" x2="${v2B.x}" y2="${v2B.y}" stroke="#468E9B" stroke-width="7.8" stroke-linecap="round"/>
      <line x1="${v2T.x - 1.6}" y1="${v2T.y + 2}" x2="${v2B.x - 1.6}" y2="${v2B.y - 2}" stroke="#83CCD6" stroke-width="2.1" stroke-linecap="round" opacity="0.75"/>
      <line x1="${h1L.x}" y1="${h1L.y}" x2="${h1R.x}" y2="${h1R.y}" stroke="#4A2B13" stroke-width="12" stroke-linecap="round"/>
      <line x1="${h1L.x}" y1="${h1L.y}" x2="${h1R.x}" y2="${h1R.y}" stroke="#E6692B" stroke-width="7.4" stroke-linecap="round"/>
      <line x1="${h1L.x + 2}" y1="${h1L.y - 1.7}" x2="${h1R.x - 2}" y2="${h1R.y - 1.7}" stroke="#F9A86C" stroke-width="2.1" stroke-linecap="round" opacity="0.8"/>
      <line x1="${h2L.x}" y1="${h2L.y}" x2="${h2R.x}" y2="${h2R.y}" stroke="#4A2B13" stroke-width="13.5" stroke-linecap="round"/>
      <line x1="${h2L.x}" y1="${h2L.y}" x2="${h2R.x}" y2="${h2R.y}" stroke="#E6692B" stroke-width="8.4" stroke-linecap="round"/>
      <line x1="${h2L.x + 2}" y1="${h2L.y - 1.9}" x2="${h2R.x - 2}" y2="${h2R.y - 1.9}" stroke="#F9A86C" stroke-width="2.3" stroke-linecap="round" opacity="0.8"/>
      ${ropeKnotSVG(k11.x, k11.y, 0.92)}
      ${ropeKnotSVG(k21.x, k21.y, 0.92)}
      ${ropeKnotSVG(k12.x, k12.y, 1.04)}
      ${ropeKnotSVG(k22.x, k22.y, 1.04)}
    `;
  }

  /* ==================== SPECTACULAR 3-IN-A-ROW WINNING EFFECT ==================== */
  function clearWinningEffects() {
    ['perspWinBeamSvg', 'flatWinBeamSvg'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) { el.innerHTML = ''; el.classList.add('hidden'); }
    });
    ['perspShockwaveLayer', 'flatShockwaveLayer'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.innerHTML = '';
    });
    const banner = document.getElementById('winBannerOverlay');
    if (banner) banner.classList.add('hidden');
    const confetti = document.getElementById('winConfettiLayer');
    if (confetti) confetti.innerHTML = '';
  }

  function buildSwirlingRibbonPath(pStart, pEnd, amp, waves, phaseSign) {
    const dx = pEnd.x - pStart.x;
    const dy = pEnd.y - pStart.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    let d = `M ${pStart.x.toFixed(1)} ${pStart.y.toFixed(1)}`;
    const steps = waves * 2;
    for (let i = 0; i < steps; i++) {
      const t1 = (i + 0.5) / steps;
      const t2 = (i + 1) / steps;
      const dir = ((i % 2 === 0) ? 1 : -1) * phaseSign;
      const cx = pStart.x + dx * t1 + nx * amp * dir;
      const cy = pStart.y + dy * t1 + ny * amp * dir;
      const ex = pStart.x + dx * t2;
      const ey = pStart.y + dy * t2;
      d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    }
    return d;
  }

  function spawnConfettiBurst() {
    const layer = document.getElementById('winConfettiLayer');
    if (!layer) return;
    layer.innerHTML = '';
    const palette = ['#FFE052', '#F58231', '#3CA4B2', '#F26B8A', '#7AD151', '#FFFDF5'];
    for (let i = 0; i < 28; i++) {
      const c = document.createElement('div');
      c.className = 'confetti-piece';
      const w = 7 + Math.random() * 6;
      const h = 10 + Math.random() * 7;
      c.style.width = w + 'px';
      c.style.height = h + 'px';
      c.style.background = palette[i % palette.length];
      c.style.left = (8 + Math.random() * 84) + '%';
      c.style.top = (8 + Math.random() * 26) + '%';
      c.style.setProperty('--dx1', ((Math.random() - 0.5) * 90).toFixed(0) + 'px');
      c.style.setProperty('--dx2', ((Math.random() - 0.5) * 160).toFixed(0) + 'px');
      c.style.animationDuration = (1.1 + Math.random() * 0.9).toFixed(2) + 's';
      c.style.animationDelay = (Math.random() * 0.28).toFixed(2) + 's';
      layer.appendChild(c);
    }
  }

  function renderWinningEffect(isPersp, line, PERSP_ANCHORS) {
    if (!line || line.length !== 3) return;
    clearWinningEffects();

    const banner = document.getElementById('winBannerOverlay');
    if (banner) banner.classList.remove('hidden');

    spawnConfettiBurst();

    const shockLayer = document.getElementById(isPersp ? 'perspShockwaveLayer' : 'flatShockwaveLayer');
    if (shockLayer) {
      line.forEach(function (idx) {
        let leftPct, topPct, wPct, hPct;
        if (isPersp) {
          const a = PERSP_ANCHORS[idx];
          leftPct = a.xPct;
          topPct = a.yPct;
          wPct = 25 * a.scale;
          hPct = wPct * 0.48 * (400 / 320);
        } else {
          const r = Math.floor(idx / 3), c = idx % 3;
          leftPct = 6.11 + (c + 0.5) * 29.26;
          topPct = 6.11 + (r + 0.5) * 29.26 + 5;
          wPct = 24;
          hPct = 14;
        }
        [false, true].forEach(function (isDelay) {
          const ring = document.createElement('div');
          ring.className = 'shockwave-ring' + (isDelay ? ' delay' : '');
          ring.style.left = leftPct + '%';
          ring.style.top = topPct + '%';
          ring.style.width = wPct + '%';
          ring.style.height = hPct + '%';
          shockLayer.appendChild(ring);
        });
      });
    }

    const svg = document.getElementById(isPersp ? 'perspWinBeamSvg' : 'flatWinBeamSvg');
    if (!svg) return;

    function getPt(idx) {
      if (isPersp) {
        const a = PERSP_ANCHORS[idx];
        return { x: a.x, y: a.y - 28 * a.scale };
      } else {
        const r = Math.floor(idx / 3), c = idx % 3;
        return { x: 22 + (c + 0.5) * (316 / 3), y: 20 + (r + 0.5) * (316 / 3) };
      }
    }

    const pts = line.map(getPt);
    const waveA = buildSwirlingRibbonPath(pts[0], pts[2], 14, 3, 1);
    const waveB = buildSwirlingRibbonPath(pts[0], pts[2], 11, 3, -1);

    const mainStars = pts.map(function (pt, i) {
      return `<g class="win-beam-sparkle" style="animation-delay:${(i * 0.12).toFixed(2)}s">
        <path d="M${pt.x} ${pt.y - 20} L${pt.x + 5.2} ${pt.y - 5.2} L${pt.x + 20} ${pt.y} L${pt.x + 5.2} ${pt.y + 5.2} L${pt.x} ${pt.y + 20} L${pt.x - 5.2} ${pt.y + 5.2} L${pt.x - 20} ${pt.y} L${pt.x - 5.2} ${pt.y - 5.2} Z"
          fill="#FFFDF5" stroke="#E8921A" stroke-width="2"/>
        <circle cx="${pt.x}" cy="${pt.y}" r="4.5" fill="#FFE052"/>
      </g>`;
    }).join('');

    let dustMarkup = '';
    const dx = pts[2].x - pts[0].x;
    const dy = pts[2].y - pts[0].y;
    for (let k = 0; k < 14; k++) {
      const t = (k + 0.5) / 14;
      const jitterX = Math.sin(k * 2.7) * 24;
      const jitterY = Math.cos(k * 3.1) * 22;
      const sx = pts[0].x + dx * t + jitterX;
      const sy = pts[0].y + dy * t + jitterY;
      if (k % 3 === 0) {
        const s = 7 + (k % 4);
        dustMarkup += `<path class="win-beam-sparkle" style="animation-delay:${(0.15 + k * 0.04).toFixed(2)}s"
          d="M${sx} ${sy - s} L${sx + s * 0.28} ${sy - s * 0.28} L${sx + s} ${sy} L${sx + s * 0.28} ${sy + s * 0.28} L${sx} ${sy + s} L${sx - s * 0.28} ${sy + s * 0.28} L${sx - s} ${sy} L${sx - s * 0.28} ${sy - s * 0.28} Z"
          fill="#FFE869" stroke="#C86D14" stroke-width="1"/>`;
      } else {
        dustMarkup += `<circle class="win-dust-dot" style="animation-delay:${(k * 0.07).toFixed(2)}s"
          cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${(2.2 + (k % 3) * 0.9).toFixed(1)}" fill="#FFFDF5" opacity="0.92"/>`;
      }
    }

    svg.innerHTML = `
      <defs>
        <filter id="beamGlowCartoon" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <line x1="${pts[0].x}" y1="${pts[0].y}" x2="${pts[2].x}" y2="${pts[2].y}" stroke="#FFE052" stroke-width="24" stroke-linecap="round" opacity="0.52" filter="url(#beamGlowCartoon)" class="win-beam-line"/>
      <line x1="${pts[0].x}" y1="${pts[0].y}" x2="${pts[2].x}" y2="${pts[2].y}" stroke="#F7A62B" stroke-width="12.5" stroke-linecap="round" opacity="0.88" class="win-beam-line"/>
      <path d="${waveA}" stroke="#FFE46B" stroke-width="4.5" stroke-linecap="round" fill="none" filter="url(#beamGlowCartoon)" class="win-beam-ribbon"/>
      <path d="${waveB}" stroke="#FFF7C2" stroke-width="3.2" stroke-linecap="round" fill="none" class="win-beam-ribbon"/>
      <line x1="${pts[0].x}" y1="${pts[0].y}" x2="${pts[2].x}" y2="${pts[2].y}" stroke="#FFFDF7" stroke-width="5.5" stroke-linecap="round" class="win-beam-line"/>
      ${dustMarkup}
      ${mainStars}
    `;
    svg.classList.remove('hidden');
  }

  /* ==================== MINI 3x3 WINNING BOARD THUMBNAIL (RESULT MODAL) ==================== */
  function renderMiniWinningBoardSVG(board, winLine, profiles) {
    const winSet = new Set(winLine || []);
    let cellsMarkup = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const idx = r * 3 + c;
        const x = 18 + c * 38;
        const y = 14 + r * 26;
        const isWinCell = winSet.has(idx);
        cellsMarkup += `<rect x="${x}" y="${y}" width="34" height="22" rx="4" fill="${isWinCell ? '#FFF2B2' : '#EED9AE'}" stroke="#7E4C20" stroke-width="1.3"/>`;
        const st = board[idx];
        const top = st && st.length ? st[st.length - 1] : null;
        if (top) {
          const prof = profiles[top.owner] || { color: 'teal' };
          const col = (COLORS[prof.color] || COLORS.teal).main;
          const cx = x + 17;
          const cy = y + 18;
          const rw = top.size === 3 ? 11 : top.size === 2 ? 9 : 7;
          const rh = top.size === 3 ? 16 : top.size === 2 ? 13 : 10;
          cellsMarkup += `
            <path d="M${cx - rw} ${cy} C${cx - rw} ${cy - rh * 1.15} ${cx + rw} ${cy - rh * 1.15} ${cx + rw} ${cy} Z" fill="${col}" stroke="#4A2B13" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="${cx - rw * 0.34}" cy="${cy - rh * 0.55}" r="1.7" fill="#FFFDF5"/>
            <circle cx="${cx + rw * 0.34}" cy="${cy - rh * 0.55}" r="1.7" fill="#FFFDF5"/>`;
        }
      }
    }

    let lineMarkup = '';
    if (winLine && winLine.length === 3) {
      function mid(idx) {
        const r = Math.floor(idx / 3), c = idx % 3;
        return { x: 18 + c * 38 + 17, y: 14 + r * 26 + 11 };
      }
      const p0 = mid(winLine[0]), p2 = mid(winLine[2]);
      lineMarkup = `<line x1="${p0.x}" y1="${p0.y}" x2="${p2.x}" y2="${p2.y}" stroke="#F7A62B" stroke-width="4.5" stroke-linecap="round" opacity="0.72"/>
        <line x1="${p0.x}" y1="${p0.y}" x2="${p2.x}" y2="${p2.y}" stroke="#FFFDF5" stroke-width="2" stroke-linecap="round"/>`;
    }

    return `<svg width="148" height="106" viewBox="0 0 148 106" fill="none" class="mx-auto block overflow-visible">
      <rect x="10" y="10" width="128" height="88" rx="10" fill="#A8662B" stroke="#4A2B13" stroke-width="2.2"/>
      <rect x="10" y="6" width="128" height="86" rx="10" fill="#CE8844" stroke="#4A2B13" stroke-width="2.2"/>
      ${cellsMarkup}
      ${lineMarkup}
      ${winLine ? '<text x="20" y="14" font-family="Jua, sans-serif" font-size="13" fill="#FDB833" stroke="#4A2B13" stroke-width="2.6" paint-order="stroke fill" transform="rotate(-8 20 14)">WIN!</text>' : ''}
    </svg>`;
  }

  global.GobbletArt = {
    CHARS: CHARS,
    COLORS: COLORS,
    THEME_META_COLORS: THEME_META_COLORS,
    getThemeIconSVG: getThemeIconSVG,
    getBgmIconSVG: getBgmIconSVG,
    getSoundIconSVG: getSoundIconSVG,
    getStarPipSVG: getStarPipSVG,
    createCharacterSVG: createCharacterSVG,
    renderPerspBoardSVG: renderPerspBoardSVG,
    clearWinningEffects: clearWinningEffects,
    renderWinningEffect: renderWinningEffect,
    renderMiniWinningBoardSVG: renderMiniWinningBoardSVG
  };
})(window);
