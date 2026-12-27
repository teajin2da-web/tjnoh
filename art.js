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
    teal:     { id: 'teal',     name: '청록', main: '#3DA5B5', light: '#89DCE6', dark: '#226C78', rim: '#5EC3D1', accent: '#F49D37', accentHi: '#FFD082' },
    orange:   { id: 'orange',   name: '주황', main: '#F29132', light: '#FFC980', dark: '#BD5A14', rim: '#F8B05C', accent: '#44B5C4', accentHi: '#95E3ED' },
    yellow:   { id: 'yellow',   name: '버터', main: '#F5C942', light: '#FFF09C', dark: '#C08A14', rim: '#FBE07A', accent: '#EB7852', accentHi: '#FFB396' },
    pink:     { id: 'pink',     name: '벚꽃', main: '#EB829E', light: '#FFC2D2', dark: '#B34966', rim: '#F5A5BB', accent: '#FCE068', accentHi: '#FFF2B2' },
    green:    { id: 'green',    name: '초원', main: '#65BC78', light: '#A8E6B4', dark: '#387F49', rim: '#87D197', accent: '#FCE068', accentHi: '#FFF2B2' },
    lavender: { id: 'lavender', name: '보라', main: '#9B82D4', light: '#CEC0F2', dark: '#674FA1', rim: '#B7A2E6', accent: '#F8C668', accentHi: '#FFE6A8' }
  };

  const THEME_META_COLORS = {
    morning: '#BC7C41',
    day: '#BA7B42',
    sunset: '#AE6B35',
    night: '#8F5A2E'
  };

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

  /* ==================== HIGH-DETAIL CEL-SHADED CARTOON CHARACTERS ==================== */
  function createCharacterSVG(charId, colorId, expr) {
    const c = COLORS[colorId] || COLORS.teal;
    const e = expr || 'idle';
    const ink = '#3A1F0E';

    let sideLimbs = '';
    if (e === 'win') {
      sideLimbs = `
        <path d="M18 68 C6 58 2 47 7 41 C12 36 19 45 23 56 Z" fill="${c.main}" stroke="${ink}" stroke-width="2.9" stroke-linejoin="round"/>
        <path d="M10 46 C12 45 16 49 18 55" stroke="${c.light}" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>
        <path d="M82 68 C94 58 98 47 93 41 C88 36 81 45 77 56 Z" fill="${c.main}" stroke="${ink}" stroke-width="2.9" stroke-linejoin="round"/>
        <path d="M90 46 C88 45 84 49 82 55" stroke="${c.light}" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>`;
    } else if (charId === 'chick' || charId === 'duck') {
      sideLimbs = `
        <path d="M18 68 C10 66 9 79 16 84" fill="${c.main}" stroke="${ink}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M82 68 C90 66 91 79 84 84" fill="${c.dark}" stroke="${ink}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>`;
    }

    let topFeature = '';
    if (charId === 'gobbler') {
      topFeature = `
        <path d="M49 22 C52 7 68 1 75 9 C79 14 72 20 65 20 C72 21 70 28 60 26 L51 25 Z" fill="${c.accent}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M55 17 C59 10 66 7 71 10" stroke="${c.accentHi}" stroke-width="2.6" stroke-linecap="round" opacity="0.9"/>
        <path d="M59 20 C62 19 65 19 67 20" stroke="${ink}" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>`;
    } else if (charId === 'chick') {
      topFeature = `
        <path d="M41 22 C36 9 45 5 50 15 C52 4 63 7 59 22 Z" fill="${c.main}" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M43 16 C43 12 46 11 48 15" stroke="${c.light}" stroke-width="2" stroke-linecap="round" opacity="0.85"/>`;
    } else if (charId === 'duck') {
      topFeature = `
        <path d="M45 21 C42 7 55 3 60 11 C62 14 58 18 55 18 C59 19 58 23 53 23 Z" fill="${c.main}" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M48 15 C49 10 54 8 57 11" stroke="${c.light}" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>`;
    } else if (charId === 'cat') {
      topFeature = `
        <path d="M23 35 L18 7 L43 22 Z" fill="${c.main}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M77 35 L82 7 L57 22 Z" fill="${c.main}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M25 29 L22 14 L37 22 Z" fill="#F8A8BC" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M75 29 L78 14 L63 22 Z" fill="#F8A8BC" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>`;
    } else if (charId === 'rabbit') {
      topFeature = `
        <ellipse cx="36" cy="14" rx="8.5" ry="15.5" transform="rotate(-10 36 14)" fill="${c.main}" stroke="${ink}" stroke-width="3"/>
        <ellipse cx="36" cy="15.5" rx="4" ry="9.5" transform="rotate(-10 36 15.5)" fill="#F9B0C4"/>
        <path d="M31 9 C30 13 31 18 32 21" stroke="${c.light}" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
        <ellipse cx="65" cy="15" rx="8.5" ry="15.5" transform="rotate(17 65 15)" fill="${c.main}" stroke="${ink}" stroke-width="3"/>
        <ellipse cx="65" cy="16.5" rx="4" ry="9.5" transform="rotate(17 65 16.5)" fill="#F9B0C4"/>`;
    }

    const faceMarkings = (charId === 'cat')
      ? `<path d="M43 21 Q45 27 44 31 M50 20 Q50 27 50 32 M57 21 Q55 27 56 31" stroke="${c.dark}" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`
      : '';

    let brows = '';
    if (e === 'gobble') {
      brows = `<path d="M31 35 L46 40 M69 35 L54 40" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>`;
    } else if (e === 'scared') {
      brows = `<path d="M30 39 Q37 33 45 36 M70 39 Q63 33 55 36" stroke="${ink}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
    } else if (e === 'happy') {
      brows = `<path d="M32 34 Q39 30 45 34 M55 34 Q61 30 68 34" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
    }

    let eyes = '';
    if (e === 'sleep') {
      eyes = `
        <path d="M32 49 Q39.5 55.5 47 49" stroke="${ink}" stroke-width="3.1" stroke-linecap="round" fill="none"/>
        <path d="M53 49 Q60.5 55.5 68 49" stroke="${ink}" stroke-width="3.1" stroke-linecap="round" fill="none"/>
        <circle cx="70" cy="59" r="6" fill="#DDF4FF" stroke="${ink}" stroke-width="1.9" opacity="0.94"/>
        <circle cx="68.3" cy="57.2" r="1.8" fill="#FFFFFF"/>`;
    } else if (e === 'win') {
      eyes = `
        <path d="M38 34 L41.2 42 L49.5 43 L43.2 48.8 L45 57 L38 52.6 L31 57 L32.8 48.8 L26.5 43 L34.8 42 Z" fill="#FFE658" stroke="${ink}" stroke-width="2.3" stroke-linejoin="round"/>
        <circle cx="36.5" cy="43.5" r="2" fill="#FFFDF5"/>
        <path d="M62 34 L65.2 42 L73.5 43 L67.2 48.8 L69 57 L62 52.6 L55 57 L56.8 48.8 L50.5 43 L58.8 42 Z" fill="#FFE658" stroke="${ink}" stroke-width="2.3" stroke-linejoin="round"/>
        <circle cx="60.5" cy="43.5" r="2" fill="#FFFDF5"/>`;
    } else if (e === 'dizzy') {
      eyes = `
        <circle cx="38.5" cy="47" r="9" fill="#FFFDF5" stroke="${ink}" stroke-width="2.5"/>
        <circle cx="61.5" cy="47" r="9" fill="#FFFDF5" stroke="${ink}" stroke-width="2.5"/>
        <path d="M38.5 47 m-1 0 a1.6 1.6 0 1 1 3.2 0 a3.8 3.8 0 1 1 -7 0 a5.8 5.8 0 1 1 9.5 2.2" stroke="${ink}" stroke-width="1.9" fill="none" stroke-linecap="round"/>
        <path d="M61.5 47 m-1 0 a1.6 1.6 0 1 1 3.2 0 a3.8 3.8 0 1 1 -7 0 a5.8 5.8 0 1 1 9.5 2.2" stroke="${ink}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;
    } else if (e === 'lose') {
      eyes = `
        <path d="M31 46 L45 51 M69 46 L55 51" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M34 53 V80 M41 53 V78 M59 53 V78 M66 53 V80" stroke="#7ED6FA" stroke-width="4.6" stroke-linecap="round" opacity="0.92"/>
        <path d="M34 56 V74 M66 56 V74" stroke="#E0F7FF" stroke-width="1.6" stroke-linecap="round"/>`;
    } else if (e === 'scared') {
      eyes = `
        <ellipse cx="38.5" cy="47" rx="8.2" ry="9.5" fill="#FFFDF5" stroke="${ink}" stroke-width="2.6"/>
        <ellipse cx="61.5" cy="47" rx="8.2" ry="9.5" fill="#FFFDF5" stroke="${ink}" stroke-width="2.6"/>
        <circle cx="39.5" cy="47.5" r="2.6" fill="${ink}"/>
        <circle cx="60.5" cy="47.5" r="2.6" fill="${ink}"/>
        <circle cx="40.5" cy="46.2" r="1.1" fill="#FFFDF5"/>
        <circle cx="61.5" cy="46.2" r="1.1" fill="#FFFDF5"/>`;
    } else if (charId === 'gobbler') {
      eyes = `
        <path d="M27 48 C27 35 39 32 48.5 39.5 C52 31.5 68 31 72 44.5 C74 54 64 59 52.5 56.5 C48.5 59 29 59 27 48 Z" fill="#FFFDF5" stroke="${ink}" stroke-width="2.7" stroke-linejoin="round"/>
        <path d="M30 43 C34 36 42 36 47 41 M53 40 C58 35 66 36 69 43" stroke="#CDE5EE" stroke-width="3.2" stroke-linecap="round" opacity="0.72"/>
        <circle cx="42" cy="48.5" r="4.8" fill="${ink}"/>
        <circle cx="58.5" cy="47.5" r="4.8" fill="${ink}"/>
        <circle cx="43.8" cy="46.4" r="1.9" fill="#FFFDF5"/>
        <circle cx="40.3" cy="50.4" r="0.9" fill="#FFFDF5"/>
        <circle cx="60.3" cy="45.4" r="1.9" fill="#FFFDF5"/>
        <circle cx="56.8" cy="49.4" r="0.9" fill="#FFFDF5"/>`;
    } else {
      eyes = `
        <ellipse cx="38.5" cy="47" rx="6.8" ry="8" fill="#FFFDF5" stroke="${ink}" stroke-width="2.5"/>
        <ellipse cx="61.5" cy="47" rx="6.8" ry="8" fill="#FFFDF5" stroke="${ink}" stroke-width="2.5"/>
        <path d="M33.5 43.5 Q38.5 40 43.5 43.5 M56.5 43.5 Q61.5 40 66.5 43.5" stroke="#D5EAF2" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
        <circle cx="40" cy="48" r="4.1" fill="${ink}"/>
        <circle cx="60" cy="48" r="4.1" fill="${ink}"/>
        <circle cx="41.6" cy="46" r="1.8" fill="#FFFDF5"/>
        <circle cx="38.6" cy="50" r="0.85" fill="#FFFDF5"/>
        <circle cx="61.6" cy="46" r="1.8" fill="#FFFDF5"/>
        <circle cx="58.6" cy="50" r="0.85" fill="#FFFDF5"/>`;
    }

    let mouth = '';
    if (e === 'gobble') {
      mouth = `
        <ellipse cx="50" cy="72" rx="20.5" ry="16.5" fill="${ink}" stroke="${ink}" stroke-width="2"/>
        <path d="M36 79 Q50 69 64 79 C60 88 40 88 36 79 Z" fill="#EC6E89"/>
        <path d="M43 79 Q50 75 57 79" stroke="#FFA5B9" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
        ${charId === 'gobbler' ? '<rect x="43.5" y="56.5" width="12.5" height="9.5" rx="2.5" fill="#FFFDF5" stroke="#3A1F0E" stroke-width="1.9"/>' : ''}`;
    } else if (e === 'yawn') {
      mouth = `
        <ellipse cx="50" cy="69" rx="8.5" ry="10.5" fill="${ink}"/>
        <ellipse cx="50" cy="75" rx="5.5" ry="3.8" fill="#EC6E89"/>`;
    } else if (e === 'scared') {
      mouth = `
        <path d="M34 78 C36 64 43 61 50 61 C57 61 64 64 66 78 C59 73.5 41 73.5 34 78 Z" fill="${ink}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="50" cy="72" rx="7.5" ry="3.4" fill="#EC6E89"/>
        <path d="M80 34 C80 34 87 43.5 87 47.5 A7 7 0 1 1 73 47.5 C73 43.5 80 34 80 34 Z" fill="#7AD8FF" stroke="${ink}" stroke-width="2"/>
        <path d="M77.5 45 C77.5 43 78.8 40.5 80 39" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>`;
    } else if (e === 'dizzy') {
      mouth = `
        <path d="M35 78 C37 64 44 61 50 61 C56 61 63 64 65 78 C58 74 42 74 35 78 Z" fill="${ink}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="50" cy="73" rx="8" ry="3.5" fill="#EC6E89"/>`;
    } else if (charId === 'gobbler' || e === 'win') {
      mouth = `
        <path d="M29 60 Q50 56 71 60 C72 82 61 90 50 90 C39 90 28 82 29 60 Z" fill="${ink}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M36 79 Q50 71 64 79 C60 87.5 40 87.5 36 79 Z" fill="#EC6E89"/>
        <path d="M43 79 Q50 76 57 79" stroke="#FFA5B9" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
        <rect x="43" y="58" width="12.5" height="9.5" rx="2.5" fill="#FFFDF5" stroke="${ink}" stroke-width="2"/>
        <line x1="46" y1="60.5" x2="52" y2="60.5" stroke="#E0EEF5" stroke-width="1.5" stroke-linecap="round"/>`;
    } else if (charId === 'chick') {
      mouth = `
        <path d="M41 58 Q50 55 59 58 L50 70 Z" fill="#FC9F22" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M44 59.5 L50 61.5 L55 59.5" stroke="#FFE082" stroke-width="1.8" stroke-linecap="round" fill="none"/>`;
    } else if (charId === 'duck') {
      mouth = `
        <path d="M35 62 C35 55 43 54 50 54 C57 54 65 55 65 62 C65 69 57 71 50 71 C43 71 35 69 35 62 Z" fill="#FB9C20" stroke="${ink}" stroke-width="2.5"/>
        <path d="M40 58.5 Q50 56 60 58.5" stroke="#FFE088" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        <circle cx="46" cy="60.5" r="1.2" fill="${ink}"/><circle cx="54" cy="60.5" r="1.2" fill="${ink}"/>
        <path d="M38 64 Q50 68.5 62 64" stroke="${ink}" stroke-width="1.9" stroke-linecap="round" fill="none"/>`;
    } else if (charId === 'cat') {
      mouth = `
        <polygon points="46.5,57 53.5,57 50,61" fill="#F4829A" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M41 64 Q45.5 70 50 63.5 Q54.5 70 59 64" stroke="${ink}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M18 57 L30 59.5 M19 64.5 L30 63.5 M82 57 L70 59.5 M81 64.5 L70 63.5" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`;
    } else {
      mouth = `
        <polygon points="47,57 53,57 50,60.5" fill="#F4829A" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>
        <rect x="46.5" y="64" width="7" height="6" rx="1.6" fill="#FFFDF5" stroke="${ink}" stroke-width="1.6"/>
        <path d="M41 63 Q45.5 68 50 62.5 Q54.5 68 59 63" stroke="${ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    }

    const winSparkles = (e === 'win')
      ? `<path d="M13 24 L15.5 29.5 L21 32 L15.5 34.5 L13 40 L10.5 34.5 L5 32 L10.5 29.5 Z" fill="#FFE658" stroke="${ink}" stroke-width="1.3"/>
         <path d="M87 22 L89 26.5 L93.5 28.5 L89 30.5 L87 35 L85 30.5 L80.5 28.5 L85 26.5 Z" fill="#FFFDF5" stroke="#D97C18" stroke-width="1.2"/>`
      : '';

    return `<svg width="100" height="114" class="w-full h-full block overflow-visible" viewBox="0 0 100 114" fill="none">
      ${sideLimbs}
      ${topFeature}
      <path d="M14 102 C15 44 24 18 50 18 C76 18 85 44 86 102 C86 108 77 111 50 111 C23 111 14 108 14 102 Z" fill="${c.main}" stroke="${ink}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M67 23 C77 35 82 60 83.5 101 C83.5 106 75 108.5 58 109.2 C69 96 72 56 67 23 Z" fill="${c.dark}" opacity="0.34"/>
      <path d="M77 45 C80 62 81 82 80.5 98" stroke="${c.rim}" stroke-width="2.4" stroke-linecap="round" opacity="0.52"/>
      <path d="M23 44 C26 29 35 23 46 22.5" stroke="${c.light}" stroke-width="5.2" stroke-linecap="round" opacity="0.88"/>
      <circle cx="21.5" cy="53" r="2.3" fill="${c.light}" opacity="0.82"/>
      <path d="M17.5 98 Q50 104 82.5 98" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" opacity="0.32"/>
      <path d="M22 103.5 Q50 108.5 78 103.5" stroke="${c.dark}" stroke-width="2.4" stroke-linecap="round" opacity="0.38"/>
      ${faceMarkings}
      <ellipse cx="27.5" cy="60" rx="6.2" ry="3.7" fill="#F47A92" opacity="0.62"/>
      <ellipse cx="72.5" cy="60" rx="6.2" ry="3.7" fill="#F47A92" opacity="0.62"/>
      ${brows}
      ${eyes}
      ${mouth}
      ${winSparkles}
    </svg>`;
  }

  /* ==================== ROPE-TIED 2.5D WOOD-GRAINED PERSPECTIVE BOARD ==================== */
  function ropeKnotSVG(x, y, scale) {
    const r = (scale || 1) * 7.8;
    return `<g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
      <line x1="${(-r).toFixed(1)}" y1="${(-r).toFixed(1)}" x2="${r.toFixed(1)}" y2="${r.toFixed(1)}" stroke="#3F220E" stroke-width="6.4" stroke-linecap="round"/>
      <line x1="${(-r).toFixed(1)}" y1="${(-r).toFixed(1)}" x2="${r.toFixed(1)}" y2="${r.toFixed(1)}" stroke="#D8B376" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="${(-r*0.75).toFixed(1)}" y1="${(-r*0.85).toFixed(1)}" x2="${(r*0.75).toFixed(1)}" y2="${(r*0.65).toFixed(1)}" stroke="#F5DFB0" stroke-width="1.2" stroke-linecap="round"/>
      <line x1="${r.toFixed(1)}" y1="${(-r).toFixed(1)}" x2="${(-r).toFixed(1)}" y2="${r.toFixed(1)}" stroke="#3F220E" stroke-width="6.4" stroke-linecap="round"/>
      <line x1="${r.toFixed(1)}" y1="${(-r).toFixed(1)}" x2="${(-r).toFixed(1)}" y2="${r.toFixed(1)}" stroke="#E6C58B" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="${(r*0.75).toFixed(1)}" y1="${(-r*0.85).toFixed(1)}" x2="${(-r*0.75).toFixed(1)}" y2="${(r*0.65).toFixed(1)}" stroke="#FFF0C8" stroke-width="1.2" stroke-linecap="round"/>
    </g>`;
  }

  function renderPerspBoardSVG(svg, PERSP, projectUV, board, activeSize, fromIdx, hoverCell, canPlaceFn) {
    const pTL = projectUV(0, 0), pTR = projectUV(1, 0), pBR = projectUV(1, 1), pBL = projectUV(0, 1);
    const fTL = { x: pTL.x - 17, y: pTL.y - 13 }, fTR = { x: pTR.x + 17, y: pTR.y - 13 };
    const fBR = { x: pBR.x + 19, y: pBR.y + 15 }, fBL = { x: pBL.x - 19, y: pBL.y + 15 };

    const v1T = projectUV(1 / 3, 0.01), v1B = projectUV(1 / 3, 0.99);
    const v2T = projectUV(2 / 3, 0.01), v2B = projectUV(2 / 3, 0.99);
    const h1L = projectUV(0.01, PERSP.vStops[1]), h1R = projectUV(0.99, PERSP.vStops[1]);
    const h2L = projectUV(0.01, PERSP.vStops[2]), h2R = projectUV(0.99, PERSP.vStops[2]);

    const k11 = projectUV(1 / 3, PERSP.vStops[1]);
    const k21 = projectUV(2 / 3, PERSP.vStops[1]);
    const k12 = projectUV(1 / 3, PERSP.vStops[2]);
    const k22 = projectUV(2 / 3, PERSP.vStops[2]);

    let grassTiles = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if ((r + c) % 2 === 0) {
          const q0 = projectUV(PERSP.uStops[c], PERSP.vStops[r]);
          const q1 = projectUV(PERSP.uStops[c + 1], PERSP.vStops[r]);
          const q2 = projectUV(PERSP.uStops[c + 1], PERSP.vStops[r + 1]);
          const q3 = projectUV(PERSP.uStops[c], PERSP.vStops[r + 1]);
          grassTiles += `<polygon points="${q0.x},${q0.y} ${q1.x},${q1.y} ${q2.x},${q2.y} ${q3.x},${q3.y}" fill="rgba(164, 219, 86, 0.28)"/>`;
        }
      }
    }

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
            ? (isHover ? 'rgba(252,178,72,0.62)' : 'rgba(252,178,72,0.28)')
            : (isHover ? 'rgba(176,246,120,0.62)' : 'rgba(176,246,120,0.26)');
          const stroke = isHover ? (isGob ? '#D66C1E' : '#3E913A') : 'none';
          highlightPolys += `<polygon points="${q0.x},${q0.y} ${q1.x},${q1.y} ${q2.x},${q2.y} ${q3.x},${q3.y}" fill="${fill}" stroke="${stroke}" stroke-width="2.6"/>`;
        }
      }
    }

    svg.innerHTML = `
      <defs>
        <linearGradient id="pWoodTop" x1="200" y1="${fTL.y}" x2="200" y2="${fBL.y}" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#D9944C"/>
          <stop offset="55%" stop-color="#C67D38"/>
          <stop offset="100%" stop-color="#B06828"/>
        </linearGradient>
        <linearGradient id="pWoodSide" x1="200" y1="${fBL.y}" x2="200" y2="${fBL.y + 16}" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#9A5620"/>
          <stop offset="100%" stop-color="#743C14"/>
        </linearGradient>
      </defs>
      <polygon points="${fBL.x + 2},${fBL.y + 18} ${fBR.x - 2},${fBR.y + 18} ${fBR.x + 6},${fBR.y + 27} ${fBL.x - 6},${fBL.y + 27}" fill="rgba(28, 56, 14, 0.30)"/>
      <polygon points="${fBL.x},${fBL.y} ${fBR.x},${fBR.y} ${fBR.x},${fBR.y + 16} ${fBL.x},${fBL.y + 16}" fill="url(#pWoodSide)" stroke="#4A2B13" stroke-width="2.7" stroke-linejoin="round"/>
      <path d="M${fBL.x + 16} ${fBL.y + 6} H${fBR.x - 24} M${fBL.x + 48} ${fBL.y + 11} H${fBR.x - 62}" stroke="rgba(68,34,12,0.42)" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M${fBL.x + 110} ${fBL.y} V${fBL.y + 16} M${fBR.x - 110} ${fBR.y} V${fBR.y + 16}" stroke="rgba(68,34,12,0.35)" stroke-width="1.5"/>
      <polygon points="${fTL.x},${fTL.y} ${fTR.x},${fTR.y} ${fBR.x},${fBR.y} ${fBL.x},${fBL.y}" fill="url(#pWoodTop)" stroke="#4A2B13" stroke-width="2.8" stroke-linejoin="round"/>
      <line x1="${fTL.x + 5}" y1="${fTL.y + 3}" x2="${fTR.x - 5}" y2="${fTR.y + 3}" stroke="#F5C987" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>
      <path d="M${fTL.x + 18} ${fTL.y + 7} Q200 ${fTL.y + 4} ${fTR.x - 22} ${fTR.y + 8} M${fBL.x + 28} ${fBL.y - 6} Q200 ${fBL.y - 9} ${fBR.x - 26} ${fBR.y - 5}" stroke="#8C4E1D" stroke-width="1.6" stroke-linecap="round" opacity="0.48" fill="none"/>
      <line x1="${fTL.x}" y1="${fTL.y}" x2="${pTL.x}" y2="${pTL.y}" stroke="#5C3315" stroke-width="1.8" opacity="0.6"/>
      <line x1="${fTR.x}" y1="${fTR.y}" x2="${pTR.x}" y2="${pTR.y}" stroke="#5C3315" stroke-width="1.8" opacity="0.6"/>
      <line x1="${fBL.x}" y1="${fBL.y}" x2="${pBL.x}" y2="${pBL.y}" stroke="#5C3315" stroke-width="1.8" opacity="0.6"/>
      <line x1="${fBR.x}" y1="${fBR.y}" x2="${pBR.x}" y2="${pBR.y}" stroke="#5C3315" stroke-width="1.8" opacity="0.6"/>
      <polygon points="${pTL.x},${pTL.y} ${pTR.x},${pTR.y} ${pBR.x},${pBR.y} ${pBL.x},${pBL.y}" fill="#7CC43A" stroke="#4A2B13" stroke-width="2.4" stroke-linejoin="round"/>
      ${grassTiles}
      <path d="M${pTL.x + 24} ${pTL.y + 28} l3 -6 l3 6 M${pTR.x - 32} ${pTR.y + 26} l3 -6 l3 6 M${pBL.x + 30} ${pBL.y - 24} l4 -7 l4 7 M${pBR.x - 38} ${pBR.y - 22} l4 -7 l4 7" stroke="#589820" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${pTL.x + 14}" cy="${pTL.y + 12}" r="3.4" fill="#FFFDF5" stroke="#4A2B13" stroke-width="1.2"/><circle cx="${pTL.x + 14}" cy="${pTL.y + 12}" r="1.4" fill="#F8C83E"/>
      <circle cx="${pTR.x - 14}" cy="${pTR.y + 12}" r="3.4" fill="#FFFDF5" stroke="#4A2B13" stroke-width="1.2"/><circle cx="${pTR.x - 14}" cy="${pTR.y + 12}" r="1.4" fill="#F8C83E"/>
      <circle cx="${pBL.x + 18}" cy="${pBL.y - 12}" r="4.2" fill="#FFFDF5" stroke="#4A2B13" stroke-width="1.3"/><circle cx="${pBL.x + 18}" cy="${pBL.y - 12}" r="1.7" fill="#F8C83E"/>
      <circle cx="${pBR.x - 18}" cy="${pBR.y - 12}" r="4.2" fill="#FFFDF5" stroke="#4A2B13" stroke-width="1.3"/><circle cx="${pBR.x - 18}" cy="${pBR.y - 12}" r="1.7" fill="#F8C83E"/>
      ${highlightPolys}
      <line x1="${v1T.x}" y1="${v1T.y}" x2="${v1B.x}" y2="${v1B.y}" stroke="#3F220E" stroke-width="13.2" stroke-linecap="round"/>
      <line x1="${v1T.x}" y1="${v1T.y}" x2="${v1B.x}" y2="${v1B.y}" stroke="#418A98" stroke-width="8.4" stroke-linecap="round"/>
      <line x1="${v1T.x - 1.7}" y1="${v1T.y + 2}" x2="${v1B.x - 1.7}" y2="${v1B.y - 2}" stroke="#8ED8E0" stroke-width="2.3" stroke-linecap="round" opacity="0.82"/>
      <line x1="${v2T.x}" y1="${v2T.y}" x2="${v2B.x}" y2="${v2B.y}" stroke="#3F220E" stroke-width="13.2" stroke-linecap="round"/>
      <line x1="${v2T.x}" y1="${v2T.y}" x2="${v2B.x}" y2="${v2B.y}" stroke="#418A98" stroke-width="8.4" stroke-linecap="round"/>
      <line x1="${v2T.x - 1.7}" y1="${v2T.y + 2}" x2="${v2B.x - 1.7}" y2="${v2B.y - 2}" stroke="#8ED8E0" stroke-width="2.3" stroke-linecap="round" opacity="0.82"/>
      <line x1="${h1L.x}" y1="${h1L.y}" x2="${h1R.x}" y2="${h1R.y}" stroke="#3F220E" stroke-width="12.6" stroke-linecap="round"/>
      <line x1="${h1L.x}" y1="${h1L.y}" x2="${h1R.x}" y2="${h1R.y}" stroke="#E6692B" stroke-width="7.8" stroke-linecap="round"/>
      <line x1="${h1L.x + 2}" y1="${h1L.y - 1.8}" x2="${h1R.x - 2}" y2="${h1R.y - 1.8}" stroke="#FFBA7A" stroke-width="2.3" stroke-linecap="round" opacity="0.85"/>
      <line x1="${h2L.x}" y1="${h2L.y}" x2="${h2R.x}" y2="${h2R.y}" stroke="#3F220E" stroke-width="14.2" stroke-linecap="round"/>
      <line x1="${h2L.x}" y1="${h2L.y}" x2="${h2R.x}" y2="${h2R.y}" stroke="#E6692B" stroke-width="8.8" stroke-linecap="round"/>
      <line x1="${h2L.x + 2}" y1="${h2L.y - 2}" x2="${h2R.x - 2}" y2="${h2R.y - 2}" stroke="#FFBA7A" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>
      ${ropeKnotSVG(k11.x, k11.y, 0.94)}
      ${ropeKnotSVG(k21.x, k21.y, 0.94)}
      ${ropeKnotSVG(k12.x, k12.y, 1.06)}
      ${ropeKnotSVG(k22.x, k22.y, 1.06)}
    `;
  }

  /* ==================== CLEAN 1-SECOND 3-PIECE JOY CELEBRATION (NO CONNECTING LINE) ==================== */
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

  function renderWinningEffect(isPersp, line, PERSP_ANCHORS) {
    if (!line || line.length !== 3) return;
    clearWinningEffects();

    const shockLayer = document.getElementById(isPersp ? 'perspShockwaveLayer' : 'flatShockwaveLayer');
    if (shockLayer) {
      line.forEach(function (idx, i) {
        let leftPct, topPct, wPct, hPct;
        if (isPersp) {
          const a = PERSP_ANCHORS[idx];
          leftPct = a.xPct;
          topPct = a.yPct;
          wPct = 24 * a.scale;
          hPct = wPct * 0.44 * (400 / 320);
        } else {
          const r = Math.floor(idx / 3), c = idx % 3;
          leftPct = 6.11 + (c + 0.5) * 29.26;
          topPct = 6.11 + (r + 0.5) * 29.26 + 6;
          wPct = 23;
          hPct = 13;
        }
        const halo = document.createElement('div');
        halo.className = 'win-halo-ring';
        halo.style.left = leftPct + '%';
        halo.style.top = topPct + '%';
        halo.style.width = wPct + '%';
        halo.style.height = hPct + '%';
        halo.style.animationDelay = (i * 0.08).toFixed(2) + 's';
        shockLayer.appendChild(halo);
      });
    }

    const svg = document.getElementById(isPersp ? 'perspWinBeamSvg' : 'flatWinBeamSvg');
    if (!svg) return;

    let sparklesMarkup = '';
    line.forEach(function (idx, i) {
      let cx, cy, sc;
      if (isPersp) {
        const a = PERSP_ANCHORS[idx];
        cx = a.x;
        cy = a.y - 34 * a.scale;
        sc = a.scale;
      } else {
        const r = Math.floor(idx / 3), c = idx % 3;
        cx = 22 + (c + 0.5) * (316 / 3);
        cy = 18 + (r + 0.5) * (316 / 3);
        sc = 0.95;
      }
      const d = (i * 0.09).toFixed(2);
      const pts = [
        { x: cx - 24 * sc, y: cy - 20 * sc, s: 10.5 * sc, fill: '#FFE658', del: i * 0.08 },
        { x: cx + 25 * sc, y: cy - 16 * sc, s: 9.0 * sc,  fill: '#FFFDF5', del: i * 0.08 + 0.1 },
        { x: cx + 2 * sc,  y: cy - 34 * sc, s: 8.0 * sc,  fill: '#FFC43D', del: i * 0.08 + 0.16 }
      ];
      pts.forEach(function (p) {
        sparklesMarkup += `<path class="win-mini-sparkle" style="animation-delay:${p.del.toFixed(2)}s"
          d="M${p.x.toFixed(1)} ${(p.y - p.s).toFixed(1)} L${(p.x + p.s * 0.28).toFixed(1)} ${(p.y - p.s * 0.28).toFixed(1)} L${(p.x + p.s).toFixed(1)} ${p.y.toFixed(1)} L${(p.x + p.s * 0.28).toFixed(1)} ${(p.y + p.s * 0.28).toFixed(1)} L${p.x.toFixed(1)} ${(p.y + p.s).toFixed(1)} L${(p.x - p.s * 0.28).toFixed(1)} ${(p.y + p.s * 0.28).toFixed(1)} L${(p.x - p.s).toFixed(1)} ${p.y.toFixed(1)} L${(p.x - p.s * 0.28).toFixed(1)} ${(p.y - p.s * 0.28).toFixed(1)} Z"
          fill="${p.fill}" stroke="#4A2B13" stroke-width="1.35" stroke-linejoin="round"/>`;
      });
      sparklesMarkup += `<circle class="win-mini-sparkle" style="animation-delay:${(Number(d) + 0.12).toFixed(2)}s" cx="${(cx - 18 * sc).toFixed(1)}" cy="${(cy + 4 * sc).toFixed(1)}" r="${(3 * sc).toFixed(1)}" fill="#FFF6B8" stroke="#4A2B13" stroke-width="1"/>`;
    });

    svg.innerHTML = sparklesMarkup;
    svg.classList.remove('hidden');
  }

  /* ==================== MINI 3x3 WINNING BOARD THUMBNAIL (NO CONNECTING LINE) ==================== */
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
    renderPerspBoardSVG: renderPerspBoardSVG,
    clearWinningEffects: clearWinningEffects,
    renderWinningEffect: renderWinningEffect,
    renderMiniWinningBoardSVG: renderMiniWinningBoardSVG
  };
})(window);
