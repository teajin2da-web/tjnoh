/* ==========================================================================
   가블리트 가블러즈 - 고해상도 카툰 에셋 & 이펙트 모듈 (art.js)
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
    teal:     { id: 'teal',     name: '청록', main: '#3DA5B5', light: '#89DCE6', dark: '#226C78', rim: '#5EC3D1', accent: '#F49D37', accentHi: '#FFD082' },
    orange:   { id: 'orange',   name: '주황', main: '#F29132', light: '#FFC980', dark: '#BD5A14', rim: '#F8B05C', accent: '#44B5C4', accentHi: '#95E3ED' },
    yellow:   { id: 'yellow',   name: '버터', main: '#F5C942', light: '#FFF09C', dark: '#C08A14', rim: '#FBE07A', accent: '#EB7852', accentHi: '#FFB396' },
    pink:     { id: 'pink',     name: '벚꽃', main: '#EB829E', light: '#FFC2D2', dark: '#B34966', rim: '#F5A5BB', accent: '#FCE068', accentHi: '#FFF2B2' },
    green:    { id: 'green',    name: '초원', main: '#65BC78', light: '#A8E6B4', dark: '#387F49', rim: '#87D197', accent: '#FCE068', accentHi: '#FFF2B2' },
    lavender: { id: 'lavender', name: '보라', main: '#9B82D4', light: '#CEC0F2', dark: '#674FA1', rim: '#B7A2E6', accent: '#F8C668', accentHi: '#FFE6A8' }
  };

  const THEME_META_COLORS = {
    morning: '#BC7C41',
    day:     '#BA7B42',
    sunset:  '#AE6B35',
    night:   '#6E4427'
  };

  /* ==================== SPRITE PATH & PRELOAD CACHE ==================== */
  const VALID_CHARS = { gobbler: 1, chick: 1, duck: 1, cat: 1, rabbit: 1 };
  const VALID_COLORS = { teal: 1, orange: 1, yellow: 1, pink: 1, green: 1, lavender: 1 };
  const preloadedUrls = {};

  function resolveSpriteExpr(expr) {
    if (expr === 'gobble') return 'gobble';
    if (expr === 'win') return 'win';
    if (expr === 'scared' || expr === 'dizzy' || expr === 'lose') return 'scared';
    return 'idle';
  }

  function getCharSpritePath(charId, colorId, expr) {
    const ch = VALID_CHARS[charId] ? charId : 'gobbler';
    const col = VALID_COLORS[colorId] ? colorId : 'teal';
    const ex = resolveSpriteExpr(expr);
    return `./assets/chars/${ch}_${ex}_${col}.webp`;
  }

  function preloadUrl(url) {
    if (preloadedUrls[url]) return;
    preloadedUrls[url] = true;
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
  }

  function preloadCharacterSet(charId, colorId) {
    ['idle', 'gobble', 'scared', 'win'].forEach(function (ex) {
      preloadUrl(getCharSpritePath(charId, colorId, ex));
    });
  }

  // Silently preload common defaults & stage images after first paint
  function warmAssetCache() {
    preloadCharacterSet('gobbler', 'teal');
    preloadCharacterSet('gobbler', 'orange');
    CHARS.forEach(function (ch) {
      preloadUrl(getCharSpritePath(ch.id, 'teal', 'idle'));
      preloadUrl(getCharSpritePath(ch.id, 'orange', 'idle'));
    });
    ['morning', 'day', 'sunset', 'night'].forEach(function (th) {
      preloadUrl(`./assets/stages/bg_${th}.webp`);
      preloadUrl(`./assets/stages/board25d_${th}.webp`);
      preloadUrl(`./assets/stages/flat_${th}.webp`);
    });
  }
  if (typeof window !== 'undefined') {
    if (document.readyState === 'complete') setTimeout(warmAssetCache, 200);
    else window.addEventListener('load', function () { setTimeout(warmAssetCache, 250); });
  }

  function getThemeIconSVG(setting, resolved) {
    const t = resolved || 'day';
    const autoBadge = setting === 'auto'
      ? '<circle cx="19.2" cy="19.2" r="4.8" fill="#4A2B13" stroke="#FFF8E2" stroke-width="1.1"/><text x="19.2" y="21.5" text-anchor="middle" font-size="6.8" font-weight="900" fill="#FFFDF7" font-family="sans-serif">A</text>'
      : '';
    if (t === 'morning') return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 16.5 H20" stroke="#4A2B13" stroke-width="2.1" stroke-linecap="round"/><path d="M7 16.5 A5 5 0 0 1 17 16.5" fill="#FECA40" stroke="#4A2B13" stroke-width="2"/><path d="M9.2 14.5 A3 3 0 0 1 12.8 12.8" stroke="#FFF7C2" stroke-width="1.5" stroke-linecap="round"/><path d="M12 5 V7.8 M6.2 8.6 L7.9 10.3 M17.8 8.6 L16.1 10.3" stroke="#4A2B13" stroke-width="2" stroke-linecap="round"/>${autoBadge}</svg>`;
    if (t === 'sunset') return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="5.3" fill="#F48A30" stroke="#4A2B13" stroke-width="2"/><circle cx="10.4" cy="10.3" r="1.6" fill="#FFD38A"/><path d="M3.8 17.6 H20.2" stroke="#4A2B13" stroke-width="2.1" stroke-linecap="round"/>${autoBadge}</svg>`;
    if (t === 'night') return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15.4 4.8 A7.3 7.3 0 1 0 18.8 16.6 A5.6 5.6 0 1 1 15.4 4.8 Z" fill="#FECA40" stroke="#4A2B13" stroke-width="2" stroke-linejoin="round"/><path d="M11.6 7.4 A5 5 0 0 0 8.5 13" stroke="#FFF7C2" stroke-width="1.5" stroke-linecap="round"/><path d="M16.5 7 L17.1 8.4 L18.5 9 L17.1 9.6 L16.5 11 L15.9 9.6 L14.5 9 L15.9 8.4 Z" fill="#FFFDF5" stroke="#4A2B13" stroke-width="0.9"/>${autoBadge}</svg>`;
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4.9" fill="#FECA40" stroke="#4A2B13" stroke-width="2"/><circle cx="10.5" cy="10.5" r="1.5" fill="#FFF7C2"/><path d="M12 2.6 V4.9 M12 19.1 V21.4 M2.6 12 H4.9 M19.1 12 H21.4 M5.3 5.3 L6.9 6.9 M17.1 17.1 L18.7 18.7 M18.7 5.3 L17.1 6.9 M6.9 17.1 L5.3 18.7" stroke="#4A2B13" stroke-width="2" stroke-linecap="round"/>${autoBadge}</svg>`;
  }

  function getBgmIconSVG(on) {
    return `<svg width="19" height="19" viewBox="0 0 24 24" fill="none">
      <path d="M9.5 17.2 V6.8 L18.5 4.8 V15.2" stroke="#4A2B13" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9.5 10.2 L18.5 8.2" stroke="#4A2B13" stroke-width="1.9"/>
      <ellipse cx="7.2" cy="17.3" rx="3" ry="2.4" transform="rotate(-14 7.2 17.3)" fill="${on ? '#6AC472' : '#D5C9B6'}" stroke="#4A2B13" stroke-width="1.9"/>
      <ellipse cx="16.2" cy="15.3" rx="3" ry="2.4" transform="rotate(-14 16.2 15.3)" fill="${on ? '#6AC472' : '#D5C9B6'}" stroke="#4A2B13" stroke-width="1.9"/>
      ${on ? '' : '<path d="M4.2 4.2 L19.8 19.8" stroke="#D94530" stroke-width="2.4" stroke-linecap="round"/>'}
    </svg>`;
  }

  function getSoundIconSVG(on) {
    return `<svg width="19" height="19" viewBox="0 0 24 24" fill="none">
      <path d="M4.6 9.5 H8.4 L13.8 5.2 V18.8 L8.4 14.5 H4.6 Q3.8 14.5 3.8 13.7 V10.3 Q3.8 9.5 4.6 9.5 Z" fill="${on ? '#F29234' : '#D5C9B6'}" stroke="#4A2B13" stroke-width="2" stroke-linejoin="round"/>
      <path d="M9.5 10.2 L12.2 8" stroke="#FFD699" stroke-width="1.4" stroke-linecap="round" opacity="${on ? '0.85' : '0'}"/>
      ${on ? '<path d="M16.4 9.1 C18.1 10.7 18.1 13.3 16.4 14.9 M19 6.6 C21.4 9.5 21.4 14.5 19 17.4" stroke="#4A2B13" stroke-width="2" stroke-linecap="round"/>'
           : '<path d="M16.2 9.4 L20.6 14.6 M20.6 9.4 L16.2 14.6" stroke="#D94530" stroke-width="2.2" stroke-linecap="round"/>'}
    </svg>`;
  }

  function getStarPipSVG(filled) {
    return `<svg width="14" height="14" viewBox="0 0 20 20" fill="none">
      <path d="M10 1.8 L12.5 6.9 L18.2 7.7 L14.1 11.7 L15 17.3 L10 14.6 L5 17.3 L5.9 11.7 L1.8 7.7 L7.5 6.9 Z"
        fill="${filled ? '#FFDC48' : 'rgba(255,253,245,0.45)'}" stroke="#4A2B13" stroke-width="1.6" stroke-linejoin="round"/>
      ${filled ? '<path d="M10 4.2 L11.2 7.2 L14.2 7.8" stroke="#FFFDF5" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>' : ''}
    </svg>`;
  }

  /* ==================== HIGH-RESOLUTION CARTOON CHARACTER SPRITES ==================== */
  function createCharacterSVG(charId, colorId, expr) {
    const ch = VALID_CHARS[charId] ? charId : 'gobbler';
    const col = VALID_COLORS[colorId] ? colorId : 'teal';
    const ex = resolveSpriteExpr(expr);
    preloadCharacterSet(ch, col);
    const src = `./assets/chars/${ch}_${ex}_${col}.webp`;
    const exprClass = 'char-expr-' + (expr || 'idle');
    return `<img src="${src}" alt="${ch}" class="char-sprite-img ${exprClass}" draggable="false" decoding="async" />`;
  }

  /* ==================== 2.5D INTERACTIVE CELL HIGHLIGHTS OVER HD BOARD ==================== */
  function renderPerspBoardSVG(svg, PERSP, projectUV, board, activeSize, fromIdx, hoverCell, canPlaceOnCell) {
    if (!svg) return;
    let out = '';
    if (activeSize > 0) {
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const idx = r * 3 + c;
          if (!canPlaceOnCell(activeSize, idx, fromIdx)) continue;
          const padU = 0.048, padV = 0.048;
          const u0 = PERSP.uStops[c] + padU, u1 = PERSP.uStops[c + 1] - padU;
          const v0 = PERSP.vStops[r] + padV, v1 = PERSP.vStops[r + 1] - padV;
          const q0 = projectUV(u0, v0), q1 = projectUV(u1, v0), q2 = projectUV(u1, v1), q3 = projectUV(u0, v1);
          const isHover = hoverCell === idx;
          const isGobble = board[idx].length > 0;
          const fill = isHover
            ? (isGobble ? 'rgba(255, 166, 56, 0.56)' : 'rgba(148, 240, 114, 0.56)')
            : (isGobble ? 'rgba(255, 174, 72, 0.28)' : 'rgba(182, 248, 138, 0.28)');
          const stroke = isHover
            ? (isGobble ? 'rgba(218, 92, 16, 0.96)' : 'rgba(46, 148, 36, 0.95)')
            : (isGobble ? 'rgba(220, 108, 24, 0.62)' : 'rgba(64, 156, 46, 0.55)');
          const sw = isHover ? 3.2 : 1.9;
          out += `<polygon points="${q0.x.toFixed(1)},${q0.y.toFixed(1)} ${q1.x.toFixed(1)},${q1.y.toFixed(1)} ${q2.x.toFixed(1)},${q2.y.toFixed(1)} ${q3.x.toFixed(1)},${q3.y.toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
        }
      }
    }
    svg.innerHTML = out;
  }

  /* ==================== SUBTLE 3-IN-A-ROW CELEBRATION (NO CONNECTING LINE) ==================== */
  function clearWinningEffects() {
    const pSvg = document.getElementById('perspWinBeamSvg');
    const fSvg = document.getElementById('flatWinBeamSvg');
    if (pSvg) { pSvg.innerHTML = ''; pSvg.classList.add('hidden'); }
    if (fSvg) { fSvg.innerHTML = ''; fSvg.classList.add('hidden'); }
    const banner = document.getElementById('winBannerOverlay');
    if (banner) banner.classList.add('hidden');
  }

  function renderWinningEffect(isPersp, line, PERSP_ANCHORS) {
    if (!line || line.length !== 3) return;
    const svg = document.getElementById(isPersp ? 'perspWinBeamSvg' : 'flatWinBeamSvg');
    if (!svg) return;

    const pts = line.map(function (idx) {
      if (isPersp) {
        const a = PERSP_ANCHORS[idx];
        return { x: a.x, y: a.y, scale: a.scale };
      }
      const r = Math.floor(idx / 3), c = idx % 3;
      return { x: 22 + (c + 0.5) * 105.33, y: 22 + (r + 0.5) * 105.33, scale: 1 };
    });

    let sparklesMarkup = '';
    pts.forEach(function (p, i) {
      const rx = (isPersp ? 30 * p.scale : 32).toFixed(1);
      const ry = (isPersp ? 13 * p.scale : 14).toFixed(1);
      const d = (i * 0.09).toFixed(2);
      const sc = p.scale || 1;
      const cx = p.x, cy = p.y - (isPersp ? 46 * sc : 32);

      sparklesMarkup += `<ellipse class="win-cell-halo" style="animation-delay:${d}s" cx="${p.x.toFixed(1)}" cy="${(p.y + (isPersp ? 1 : 12)).toFixed(1)}" rx="${rx}" ry="${ry}" fill="rgba(255, 224, 96, 0.55)" stroke="#F59E0B" stroke-width="2.2"/>`;
      sparklesMarkup += `<path class="win-mini-sparkle" style="animation-delay:${d}s" d="M${(cx + 18 * sc).toFixed(1)} ${(cy - 12 * sc).toFixed(1)} L${(cx + 20.5 * sc).toFixed(1)} ${(cy - 5.5 * sc).toFixed(1)} L${(cx + 27 * sc).toFixed(1)} ${(cy - 3 * sc).toFixed(1)} L${(cx + 20.5 * sc).toFixed(1)} ${(cy - 0.5 * sc).toFixed(1)} L${(cx + 18 * sc).toFixed(1)} ${(cy + 6 * sc).toFixed(1)} L${(cx + 15.5 * sc).toFixed(1)} ${(cy - 0.5 * sc).toFixed(1)} L${(cx + 9 * sc).toFixed(1)} ${(cy - 3 * sc).toFixed(1)} L${(cx + 15.5 * sc).toFixed(1)} ${(cy - 5.5 * sc).toFixed(1)} Z" fill="#FFE45E" stroke="#4A2B13" stroke-width="1.2" stroke-linejoin="round"/>`;
      sparklesMarkup += `<circle class="win-mini-sparkle" style="animation-delay:${(Number(d) + 0.12).toFixed(2)}s" cx="${(cx - 18 * sc).toFixed(1)}" cy="${(cy + 4 * sc).toFixed(1)}" r="${(3 * sc).toFixed(1)}" fill="#FFF6B8" stroke="#4A2B13" stroke-width="1"/>`;
    });

    svg.innerHTML = sparklesMarkup;
    svg.classList.remove('hidden');
  }

  /* ==================== MINI 3x3 WINNING BOARD THUMBNAIL ==================== */
  function renderMiniWinningBoardSVG(board, winLine, profiles) {
    const winSet = new Set(winLine || []);
    let cellsMarkup = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const idx = r * 3 + c;
        const x = 18 + c * 38;
        const y = 14 + r * 26;
        const isWinCell = winSet.has(idx);
        cellsMarkup += `<rect x="${x}" y="${y}" width="34" height="22" rx="4.5" fill="${isWinCell ? '#FFF0A6' : '#EED9AE'}" stroke="${isWinCell ? '#D68218' : '#7E4C20'}" stroke-width="${isWinCell ? '1.8' : '1.3'}"/>`;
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
          if (isWinCell) {
            cellsMarkup += `<circle cx="${cx + rw * 0.72}" cy="${cy - rh * 0.92}" r="2.2" fill="#FFE052" stroke="#4A2B13" stroke-width="0.9"/>`;
          }
        }
      }
    }

    return `<svg width="148" height="106" viewBox="0 0 148 106" fill="none" class="mx-auto block overflow-visible">
      <rect x="10" y="10" width="128" height="88" rx="10" fill="#9E5B24" stroke="#4A2B13" stroke-width="2.2"/>
      <rect x="10" y="6" width="128" height="86" rx="10" fill="#CE8844" stroke="#4A2B13" stroke-width="2.2"/>
      ${cellsMarkup}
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
    getCharSpritePath: getCharSpritePath,
    preloadCharacterSet: preloadCharacterSet,
    renderPerspBoardSVG: renderPerspBoardSVG,
    clearWinningEffects: clearWinningEffects,
    renderWinningEffect: renderWinningEffect,
    renderMiniWinningBoardSVG: renderMiniWinningBoardSVG
  };
})(window);
