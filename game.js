/* ==========================================================================
   가블리트 가블러즈 - 게임 엔진 & 멀티플레이어 모듈 (game.js)
   ========================================================================== */
(function () {
      'use strict';

      /* ==================== CONSTANTS & PALETTES ==================== */
      const WIN_LINES = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
      ];

      const Art = window.GobbletArt;
      const CHARS = Art.CHARS;
      const COLORS = Art.COLORS;
      const TIME_THEMES = ['auto', 'morning', 'day', 'sunset', 'night'];
      const THEME_LABELS = { auto: '자동', morning: '아침 안개', day: '햇살 낮', sunset: '황금 노을', night: '반딧불 별밤' };
      const THEME_META_COLORS = Art.THEME_META_COLORS;

      const TARGET_OPTIONS = [
        { val: 1, label: '1승' },
        { val: 2, label: '2선승' },
        { val: 3, label: '3선승' },
        { val: 5, label: '5선승' },
        { val: 0, label: '무제한' }
      ];

      const AI_PERSONAS = [
        { id: 'balanced', name: '밸런스', desc: '균형 잡힌 수', bubbles: ['좋은 수네!', '어디에 둘까~', '재미있는 대결이야!'] },
        { id: 'greedy',   name: '먹보 AI', desc: '공격적 꿀꺽', bubbles: ['꿀꺽할 시간이다!', '배고파~ 이거 먹어야지!', '맛있겠다!'] },
        { id: 'cautious', name: '신중 AI', desc: '수비·아끼기', bubbles: ['함정일 수도 있어...', '큰 말은 아껴둘래', '일단 막고 보자!'] }
      ];

      const QUIRKS = [
        { cls: 'idle-sleep', badge: 'zZz',   expr: 'sleep' },
        { cls: 'idle-yawn',  badge: '하암~', expr: 'yawn' },
        { cls: 'idle-look',  badge: '? ♪',   expr: 'idle' },
        { cls: 'idle-hop',   badge: '♥',     expr: 'happy' }
      ];

      const EMOTES = {
        hurry: '빨리 둬~!',
        shock: '헐?!',
        tease: '메롱~',
        clap:  '짝짝!'
      };

      /* ==================== 10 VERIFIED 1-MOVE-TO-WIN PUZZLES ==================== */
      const PUZZLES = [
        {
          id: 1, title: '첫 번째 꿀꺽', diff: '입문',
          clue: '상대방의 작은 말을 큰 말로 덮어 윗줄을 완성하세요!',
          hint: '대기석의 큰 말(대)을 오른쪽 위(3번 칸)의 상대 말 위에 덮어보세요.',
          reserve1: [3],
          board: [[{owner:1,size:2}], [{owner:1,size:1}], [{owner:2,size:2}], [], [], [], [], [], []]
        },
        {
          id: 2, title: '대각선의 빈틈', diff: '입문',
          clue: '가운데 칸을 차지하면 대각선 3목이 완성됩니다!',
          hint: '대기석의 중간 말(중)을 정중앙(5번 칸)의 작은 상대 말 위에 놓아보세요.',
          reserve1: [2],
          board: [[{owner:1,size:3}], [{owner:2,size:3}], [{owner:2,size:2}], [], [{owner:2,size:1}], [], [], [], [{owner:1,size:1}]]
        },
        {
          id: 3, title: '보드 위 깜짝 이동', diff: '입문',
          clue: '대기석이 비어 있어요! 판 위의 내 말을 옮겨 이겨보세요.',
          hint: '왼쪽 아래(7번 칸)의 큰 말을 아래 가운데(8번 칸)로 옮겨 세로줄을 완성하세요.',
          reserve1: [],
          board: [[{owner:2,size:3}], [{owner:1,size:2}], [{owner:2,size:1}], [], [{owner:1,size:1}], [], [{owner:1,size:3}], [{owner:2,size:2}], []]
        },
        {
          id: 4, title: '내 말 아래 내 말', diff: '중급',
          clue: '내 말 아래에 또 다른 내 말이 숨어 있답니다!',
          hint: '왼쪽 위(1번 칸)의 큰 말을 오른쪽 위(3번 칸) 빈칸으로 옮겨보세요.',
          reserve1: [],
          board: [[{owner:1,size:1},{owner:1,size:3}], [{owner:1,size:2}], [], [], [{owner:2,size:3}], [], [], [], [{owner:2,size:2}]]
        },
        {
          id: 5, title: '위험한 뚜껑', diff: '중급',
          clue: '잘못된 큰 말을 들면 상대방의 3목이 드러나요! 안전한 말을 고르세요.',
          hint: '오른쪽 가운데(6번 칸) 아래엔 상대 말이 숨어 있어요! 왼쪽 아래(7번 칸)의 큰 말을 오른쪽 위(3번 칸)로 옮기세요.',
          reserve1: [],
          board: [[{owner:1,size:2}], [{owner:1,size:1}], [{owner:2,size:1}], [{owner:2,size:2}], [{owner:2,size:2}], [{owner:2,size:1},{owner:1,size:3}], [{owner:1,size:3}], [], []]
        },
        {
          id: 6, title: '대각선 탈출', diff: '중급',
          clue: '작은 말만 남았을 때는 보드 위의 내 말을 활용해 보세요.',
          hint: '왼쪽 위(1번 칸)의 중간 말을 오른쪽 아래(9번 칸)의 상대 말 위로 옮기면 1번 칸에 내 작은 말이 남아요!',
          reserve1: [1],
          board: [[{owner:1,size:1},{owner:1,size:2}], [], [{owner:2,size:3}], [], [{owner:1,size:3}], [], [{owner:2,size:2}], [], [{owner:2,size:1}]]
        },
        {
          id: 7, title: '3층 탑의 비밀', diff: '고수',
          clue: '중앙 3층 탑을 건드리면 상대가 즉시 이깁니다! 침착하게 세로줄을 보세요.',
          hint: '중앙 칸은 건드리지 말고, 대기석의 큰 말(대)을 아래 가운데(8번 칸)에 덮어 세로줄을 완성하세요.',
          reserve1: [3],
          board: [[], [{owner:1,size:2}], [], [{owner:2,size:3}], [{owner:1,size:1},{owner:2,size:2},{owner:1,size:3}], [{owner:2,size:1}], [], [{owner:2,size:2}], []]
        },
        {
          id: 8, title: '숨은 아군 깨우기', diff: '고수',
          clue: '아랫줄을 완성하려면 숨어 있는 아군을 깨워야 해요!',
          hint: '왼쪽 아래(7번 칸)의 큰 말을 오른쪽 아래(9번 칸)의 상대 말 위로 옮겨 아랫줄을 완성하세요.',
          reserve1: [],
          board: [[{owner:2,size:3}], [], [], [], [{owner:2,size:3}], [], [{owner:1,size:1},{owner:1,size:3}], [{owner:1,size:2}], [{owner:2,size:2}]]
        },
        {
          id: 9, title: '양날의 검', diff: '고수',
          clue: '오른쪽 위 큰 말은 상대의 3목을 막고 있어요. 왼쪽 세로줄을 노려보세요!',
          hint: '왼쪽 위(1번 칸)의 큰 말을 왼쪽 아래(7번 칸)의 상대 말 위로 옮기면 1번 칸에 내 말이 남으며 세로 3목이 완성됩니다.',
          reserve1: [],
          board: [[{owner:1,size:1},{owner:1,size:3}], [], [{owner:2,size:1},{owner:1,size:3}], [{owner:1,size:2}], [], [{owner:2,size:2}], [{owner:2,size:2}], [], [{owner:2,size:2}]]
        },
        {
          id: 10, title: '숲속 그랜드마스터', diff: '고수',
          clue: '판 위의 모든 내 말이 상대 3목을 막고 있어요! 단 하나의 필승 수를 찾으세요.',
          hint: '판 위의 말은 하나도 움직이면 안 됩니다! 대기석의 중간 말(중)을 오른쪽 아래(9번 칸)에 덮어 대각선을 완성하세요.',
          reserve1: [2],
          board: [[{owner:2,size:2},{owner:1,size:3}], [{owner:2,size:1}], [{owner:2,size:3}], [{owner:2,size:3}], [{owner:2,size:1},{owner:1,size:2}], [{owner:2,size:2}], [{owner:1,size:1}], [], [{owner:2,size:1}]]
        }
      ];

      /* ==================== CALIBRATED 2.5D PERSPECTIVE GEOMETRY ==================== */
      const PERSP = {
        vbW: 400, vbH: 320,
        topL: 58, topR: 342, topY: 18,
        botL: 16, botR: 384, botY: 300,
        uStops: [0, 1 / 3, 2 / 3, 1],
        vStops: [0, 0.305, 0.635, 1],
        rowScale: [0.89, 1.00, 1.11],
        footRels: [0.71, 0.74, 0.75],
        baseWPct: { 1: 11.4, 2: 15.8, 3: 20.8 }
      };

      function projectUV(u, v) {
        const y = PERSP.topY + (PERSP.botY - PERSP.topY) * v;
        const leftX = PERSP.topL + (PERSP.botL - PERSP.topL) * v;
        const rightX = PERSP.topR + (PERSP.botR - PERSP.topR) * v;
        return { x: leftX + (rightX - leftX) * u, y: y };
      }

      const PERSP_ANCHORS = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const uMid = (PERSP.uStops[c] + PERSP.uStops[c + 1]) * 0.5;
          const vFoot = PERSP.vStops[r] + (PERSP.vStops[r + 1] - PERSP.vStops[r]) * PERSP.footRels[r];
          const pt = projectUV(uMid, vFoot);
          PERSP_ANCHORS.push({
            idx: r * 3 + c, row: r, col: c,
            x: pt.x, y: pt.y,
            xPct: (pt.x / PERSP.vbW) * 100,
            yPct: (pt.y / PERSP.vbH) * 100,
            scale: PERSP.rowScale[r]
          });
        }
      };

      function projectUV(u, v) {
        const y = PERSP.topY + (PERSP.botY - PERSP.topY) * v;
        const leftX = PERSP.topL + (PERSP.botL - PERSP.topL) * v;
        const rightX = PERSP.topR + (PERSP.botR - PERSP.topR) * v;
        return { x: leftX + (rightX - leftX) * u, y: y };
      }

      const PERSP_ANCHORS = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const uMid = (PERSP.uStops[c] + PERSP.uStops[c + 1]) * 0.5;
          const vFoot = PERSP.vStops[r] + (PERSP.vStops[r + 1] - PERSP.vStops[r]) * PERSP.footRel;
          const pt = projectUV(uMid, vFoot);
          PERSP_ANCHORS.push({
            idx: r * 3 + c, row: r, col: c,
            x: pt.x, y: pt.y,
            xPct: (pt.x / PERSP.vbW) * 100,
            yPct: (pt.y / PERSP.vbH) * 100,
            scale: PERSP.rowScale[r]
          });
        }
      }

      /* ==================== GLOBAL STATE ==================== */
      const STORAGE_KEY = 'gobblet_ghibli_prefs_v2';
      const SESSION_KEY = 'gobblet_online_session_v2';

      const state = {
        screen: 'lobby',
        mode: 'ai', // 'ai' | 'local' | 'online' | 'puzzle'
        aiDiff: 'medium',
        aiPersona: 'balanced',
        soundOn: true,
        bgmOn: false,
        themeSetting: 'auto',
        appliedTheme: null,
        usePerspective: true,
        rotateOnTurn: false,
        clearedPuzzles: [],
        currentPuzzleId: null,
        puzzleLocked: false,

        prefs: {
          aiTarget: 3, localTarget: 3, onlineTarget: 3,
          aiP1: { char: 'gobbler', color: 'teal' },
          localP1: { char: 'gobbler', color: 'teal' },
          localP2: { char: 'duck', color: 'orange' },
          onlineMe: { char: 'gobbler', color: 'teal' },
          aiRules: { touchMove: false, blitz10: false, fogMemory: false },
          localRules: { touchMove: false, blitz10: false, fogMemory: false },
          onlineRules: { touchMove: false, blitz10: false, fogMemory: false }
        },

        profiles: {
          1: { char: 'gobbler', color: 'teal', name: '나' },
          2: { char: 'duck', color: 'orange', name: 'AI' }
        },

        targetWins: 3,
        rules: { touchMove: false, blitz10: false, fogMemory: false },
        roundNum: 1,
        p1Wins: 0,
        p2Wins: 0,
        draws: 0,
        firstPlayer: 1,

        board: [[], [], [], [], [], [], [], [], []],
        reserves: { 1: [3, 3, 2, 2, 1, 1], 2: [3, 3, 2, 2, 1, 1] },
        turn: 1,
        winner: null,
        winReason: '',
        winLine: null,
        selected: null,
        lockedTouchPiece: null,
        aiBusy: false,
        aiTimer: null,
        positionCounts: {},
        undoStack: [],
        moveHistory: [],
        lastMoveFx: null,

        blitzLeft: 10,
        blitzTimer: null,
        blitzPaused: false,

        replay: { active: false, idx: 0, timer: null, snapshots: [] },

        online: {
          roomCode: '',
          myRole: 1, // 1 = Host, 2 = Guest
          connected: false,
          heartbeatTimer: null,
          undoPending: false
        }
      };

      const drag = {
        active: false,
        moved: false,
        pointerId: null,
        startX: 0,
        startY: 0,
        lastX: 0,
        player: 1,
        source: 'reserve',
        index: 0,
        size: 1,
        hoverCell: -1
      };

      let peerInstance = null;
      let peerConn = null;
      let peerScriptPromise = null;
      let audioCtx = null;
      let bgmTimer = null;
      let bgmStep = 0;
      let toastTimer = null;

      /* ==================== STORAGE & PWA ==================== */
      function loadSavedPrefs() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return;
          const s = JSON.parse(raw);
          if (s.themeVersion === 2 && s.themeSetting && TIME_THEMES.includes(s.themeSetting)) {
            state.themeSetting = s.themeSetting;
          }
          if (typeof s.soundOn === 'boolean') state.soundOn = s.soundOn;
          if (typeof s.bgmOn === 'boolean') state.bgmOn = s.bgmOn;
          if (s.aiDiff) state.aiDiff = s.aiDiff;
          if (s.aiPersona) state.aiPersona = s.aiPersona;
          if (Array.isArray(s.clearedPuzzles)) state.clearedPuzzles = s.clearedPuzzles;
          if (s.prefs) Object.assign(state.prefs, s.prefs);
        } catch (e) {}
      }

      function savePrefs() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({
            themeVersion: 2,
            themeSetting: state.themeSetting,
            soundOn: state.soundOn,
            bgmOn: state.bgmOn,
            aiDiff: state.aiDiff,
            aiPersona: state.aiPersona,
            clearedPuzzles: state.clearedPuzzles,
            prefs: state.prefs
          }));
        } catch (e) {}
      }

      function saveOnlineSession() {
        if (state.mode !== 'online' || !state.online.roomCode) return;
        try {
          sessionStorage.setItem(SESSION_KEY, JSON.stringify({
            code: state.online.roomCode,
            role: state.online.myRole,
            profiles: state.profiles,
            targetWins: state.targetWins,
            rules: state.rules,
            roundNum: state.roundNum,
            p1Wins: state.p1Wins,
            p2Wins: state.p2Wins,
            draws: state.draws,
            firstPlayer: state.firstPlayer,
            turn: state.turn,
            board: state.board,
            reserves: state.reserves,
            savedAt: Date.now()
          }));
        } catch (e) {}
      }

      function getSavedOnlineSession() {
        try {
          const raw = sessionStorage.getItem(SESSION_KEY);
          if (!raw) return null;
          const s = JSON.parse(raw);
          if (!s || !s.code || Date.now() - (s.savedAt || 0) > 30 * 60 * 1000) {
            sessionStorage.removeItem(SESSION_KEY);
            return null;
          }
          return s;
        } catch (e) { return null; }
      }

      function clearOnlineSession() {
        try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
      }

      function initPWA() {
        try {
          const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="44" fill="#7CC6E6"/><circle cx="96" cy="148" r="78" fill="#6BB863"/><path d="M54 148 C54 88 64 56 96 56 C128 56 138 88 138 148 Z" fill="#3CA4B2" stroke="#4A3728" stroke-width="6"/><ellipse cx="106" cy="40" rx="14" ry="9" transform="rotate(-24 106 40)" fill="#F2A359" stroke="#4A3728" stroke-width="5"/><circle cx="84" cy="90" r="15" fill="#FFFDF5" stroke="#4A3728" stroke-width="4"/><circle cx="108" cy="90" r="15" fill="#FFFDF5" stroke="#4A3728" stroke-width="4"/><circle cx="86" cy="90" r="5" fill="#4A3728"/><circle cx="106" cy="90" r="5" fill="#4A3728"/><path d="M74 114 Q96 144 118 114 Z" fill="#4A3728"/><rect x="90" y="114" width="12" height="11" rx="2" fill="#FFFDF5"/></svg>`;
          const iconUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(iconSvg);
          const appleIcon = document.createElement('link');
          appleIcon.rel = 'apple-touch-icon';
          appleIcon.href = iconUrl;
          document.head.appendChild(appleIcon);

          const manifest = {
            name: '가블리트 가블러즈',
            short_name: '가블리트',
            display: 'standalone',
            background_color: '#7CC6E6',
            theme_color: '#7CC6E6',
            icons: [{ src: iconUrl, sizes: '192x192', type: 'image/svg+xml' }]
          };
          const blob = new Blob([JSON.stringify(manifest)], { type: 'application/json' });
          const link = document.createElement('link');
          link.rel = 'manifest';
          link.href = URL.createObjectURL(blob);
          document.head.appendChild(link);
        } catch (e) {}
      }

      /* ==================== AUDIO (WEB AUDIO API) ==================== */
      function unlockAudio() {
        try {
          if (!audioCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) audioCtx = new AC();
          }
          if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
        } catch (e) {}
      }

      function playSound(type) {
        if (!state.soundOn) return;
        try {
          unlockAudio();
          if (!audioCtx) return;
          const ctx = audioCtx;
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);

          if (type === 'select') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(680, now + 0.06);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            osc.start(now); osc.stop(now + 0.09);
          } else if (type === 'place') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(240, now);
            osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);
            gain.gain.setValueAtTime(0.18, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
            osc.start(now); osc.stop(now + 0.12);
          } else if (type === 'gobble') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.exponentialRampToValueAtTime(560, now + 0.11);
            osc.frequency.exponentialRampToValueAtTime(180, now + 0.24);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
            osc.start(now); osc.stop(now + 0.28);
          } else if (type === 'undo') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(320, now + 0.12);
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
            osc.start(now); osc.stop(now + 0.15);
          } else if (type === 'beam') {
            [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (freq, idx) {
              const o = ctx.createOscillator(), g = ctx.createGain();
              o.type = 'sine'; o.connect(g); g.connect(ctx.destination);
              const t = now + idx * 0.06;
              o.frequency.setValueAtTime(freq, t);
              g.gain.setValueAtTime(0.11, t);
              g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
              o.start(t); o.stop(t + 0.42);
            });
          } else if (type === 'win') {
            [523.25, 659.25, 783.99, 1046.5].forEach(function (freq, idx) {
              const o = ctx.createOscillator(), g = ctx.createGain();
              o.type = 'triangle'; o.connect(g); g.connect(ctx.destination);
              const t = now + idx * 0.09;
              o.frequency.setValueAtTime(freq, t);
              g.gain.setValueAtTime(0.14, t);
              g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
              o.start(t); o.stop(t + 0.36);
            });
          } else if (type === 'lose') {
            [392, 349.23, 311.13, 261.63].forEach(function (freq, idx) {
              const o = ctx.createOscillator(), g = ctx.createGain();
              o.type = 'sine'; o.connect(g); g.connect(ctx.destination);
              const t = now + idx * 0.13;
              o.frequency.setValueAtTime(freq, t);
              g.gain.setValueAtTime(0.12, t);
              g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
              o.start(t); o.stop(t + 0.32);
            });
          }
        } catch (e) {}
      }

      const WALTZ_NOTES = [
        523.25, 659.25, 783.99, 659.25, 783.99, 1046.5,
        880.00, 783.99, 659.25, 587.33, 659.25, 783.99,
        698.46, 587.33, 523.25, 493.88, 587.33, 783.99
      ];

      function startBGM() {
        stopBGM();
        if (!state.bgmOn) return;
        bgmTimer = setInterval(function () {
          if (!state.bgmOn) return;
          try {
            if (!audioCtx || audioCtx.state !== 'running') return;
            const now = audioCtx.currentTime;
            const freq = WALTZ_NOTES[bgmStep % WALTZ_NOTES.length];
            bgmStep++;
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(freq, now);
            g.gain.setValueAtTime(0.04, now);
            g.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
            o.connect(g); g.connect(audioCtx.destination);
            o.start(now); o.stop(now + 0.45);
          } catch (e) {}
        }, 420);
      }

      function stopBGM() {
        if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
      }

      /* ==================== ART DELEGATES (from art.js) ==================== */
      const getThemeIconSVG = Art.getThemeIconSVG;
      const getBgmIconSVG = Art.getBgmIconSVG;
      const getSoundIconSVG = Art.getSoundIconSVG;
      const getStarPipSVG = Art.getStarPipSVG;
      const createCharacterSVG = Art.createCharacterSVG;

      /* ==================== AUTO TIME-OF-DAY THEME & AMBIENT PARTICLES ==================== */
      function getAutoThemeByHour() {
        const h = new Date().getHours();
        if (h >= 6 && h < 9) return 'morning';
        if (h >= 9 && h < 17) return 'day';
        if (h >= 17 && h < 20) return 'sunset';
        return 'night';
      }

      function getResolvedTheme() {
        return state.themeSetting === 'auto' ? getAutoThemeByHour() : state.themeSetting;
      }

      function applyTimeTheme(forceParticles) {
        const resolved = getResolvedTheme();
        const themeChanged = state.appliedTheme !== resolved;
        state.appliedTheme = resolved;
        document.body.classList.remove('theme-morning', 'theme-day', 'theme-sunset', 'theme-night');
        document.body.classList.add('theme-' + resolved);
        syncViewModeClass();
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', THEME_META_COLORS[resolved] || '#68B8E0');
        updateHeaderIcons();
        if (state.screen === 'game' && isUsingPerspective()) renderPerspBoardSVG();
        if (!forceParticles && !themeChanged) return;
        const container = document.getElementById('ambientParticles');
        container.innerHTML = '';
        if (resolved === 'night') {
          for (let i = 0; i < 14; i++) {
            const f = document.createElement('div');
            f.className = 'firefly';
            f.style.left = (8 + Math.random() * 84) + '%';
            f.style.top = (16 + Math.random() * 72) + '%';
            f.style.animationDelay = (Math.random() * 4.5).toFixed(2) + 's';
            container.appendChild(f);
          }
        } else {
          const petalColor = resolved === 'sunset' ? '#FFE4B5' : '#FFFDF5';
          for (let i = 0; i < 9; i++) {
            const p = document.createElement('div');
            p.className = 'petal-float';
            const sz = 6 + Math.random() * 5;
            p.style.width = sz + 'px';
            p.style.height = sz + 'px';
            p.style.background = petalColor;
            p.style.left = (Math.random() * 96) + '%';
            p.style.animationDuration = (9 + Math.random() * 8).toFixed(1) + 's';
            p.style.animationDelay = (-Math.random() * 12).toFixed(1) + 's';
            container.appendChild(p);
          }
        }
      }

      function updateHeaderIcons() {
        const tSvg = getThemeIconSVG(state.themeSetting, getResolvedTheme());
        const bSvg = getBgmIconSVG(state.bgmOn);
        const sSvg = getSoundIconSVG(state.soundOn);
        ['btnLobbyTheme', 'btnGameTheme'].forEach(function (id) { const el = document.getElementById(id); if (el) el.innerHTML = tSvg; });
        ['btnLobbyBgm', 'btnGameBgm'].forEach(function (id) { const el = document.getElementById(id); if (el) el.innerHTML = bSvg; });
        ['btnLobbySound', 'btnGameSound'].forEach(function (id) { const el = document.getElementById(id); if (el) el.innerHTML = sSvg; });
      }

      function showToast(msg) {
        const box = document.getElementById('toastBox');
        box.textContent = msg;
        box.classList.add('show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { box.classList.remove('show'); }, 2300);
      }

      /* ==================== GAME LOGIC ==================== */
      function getTop(cellIdx, board) {
        const b = board || state.board;
        const st = b[cellIdx];
        return st && st.length > 0 ? st[st.length - 1] : null;
      }

      function cloneBoard(b) {
        return b.map(function (st) { return st.map(function (p) { return { owner: p.owner, size: p.size }; }); });
      }

      function cloneReserves(r) {
        return { 1: r[1].slice(), 2: r[2].slice() };
      }

      function serializePos(board, turn) {
        return turn + '|' + board.map(function (st) {
          return st.map(function (p) { return p.owner + '' + p.size; }).join('');
        }).join(',');
      }

      function checkWinnersOnBoard(board) {
        let p1Win = null, p2Win = null;
        for (let i = 0; i < WIN_LINES.length; i++) {
          const line = WIN_LINES[i];
          const t0 = getTop(line[0], board);
          if (!t0) continue;
          const t1 = getTop(line[1], board);
          const t2 = getTop(line[2], board);
          if (t1 && t2 && t0.owner === t1.owner && t1.owner === t2.owner) {
            if (t0.owner === 1 && !p1Win) p1Win = line;
            if (t0.owner === 2 && !p2Win) p2Win = line;
          }
        }
        return { p1Win: p1Win, p2Win: p2Win };
      }

      function canPlaceOnCell(size, toIdx, fromIdx, board) {
        if (fromIdx !== null && fromIdx === toIdx) return false;
        const top = getTop(toIdx, board);
        return !top || size > top.size;
      }

      function getLegalMoves(player, board, reserves) {
        const b = board || state.board;
        const r = reserves || state.reserves;
        const moves = [];
        const seenSizes = {};
        r[player].forEach(function (sz, idx) {
          if (seenSizes[sz]) return;
          seenSizes[sz] = true;
          for (let to = 0; to < 9; to++) {
            if (canPlaceOnCell(sz, to, null, b)) {
              moves.push({ player: player, source: 'reserve', index: idx, size: sz, to: to });
            }
          }
        });
        for (let from = 0; from < 9; from++) {
          const top = getTop(from, b);
          if (top && top.owner === player) {
            for (let to = 0; to < 9; to++) {
              if (canPlaceOnCell(top.size, to, from, b)) {
                moves.push({ player: player, source: 'board', index: from, size: top.size, to: to });
              }
            }
          }
        }
        return moves;
      }

      function isMyTurnInteractive() {
        if (state.winner || state.replay.active || state.puzzleLocked || state.aiBusy) return false;
        if (state.mode === 'ai' || state.mode === 'puzzle') return state.turn === 1;
        if (state.mode === 'online') return state.online.connected && state.turn === state.online.myRole;
        return true;
      }

      function getBottomPlayer() {
        if (state.mode === 'online' && state.online.myRole === 2) return 2;
        return 1;
      }

      function getTopPlayer() {
        return getBottomPlayer() === 1 ? 2 : 1;
      }

      function isUsingPerspective() {
        if (state.mode === 'local') return false;
        return state.usePerspective;
      }

      function syncViewModeClass() {
        const isGame = state.screen === 'game';
        const isFlat = isGame && !isUsingPerspective();
        document.body.classList.toggle('view-flat', isFlat);
        document.body.classList.toggle('view-game', isGame);
        document.body.classList.toggle('view-lobby', !isGame);
        document.body.classList.toggle('mode-local', isGame && state.mode === 'local');
      }

      function isGrandChampion() {
        if (state.targetWins <= 0 || state.mode === 'puzzle') return false;
        return state.p1Wins >= state.targetWins || state.p2Wins >= state.targetWins;
      }

      /* ==================== EXECUTE MOVE ==================== */
      function executeMove(move, isRemote) {
        if (state.winner || state.replay.active || state.puzzleLocked) return false;
        const player = move.player, source = move.source, index = move.index, size = move.size, to = move.to;
        if (player !== state.turn) return false;

        const fromIdx = source === 'board' ? index : null;
        if (!canPlaceOnCell(size, to, fromIdx, state.board)) return false;

        state.undoStack.push({
          board: cloneBoard(state.board),
          reserves: cloneReserves(state.reserves),
          turn: state.turn,
          positionCounts: Object.assign({}, state.positionCounts),
          moveHistoryLen: state.moveHistory.length
        });

        let pieceObj = null;
        let uncoveredCell = -1;
        let wasGobble = state.board[to].length > 0;
        let uncoverOppWin = null;

        if (source === 'reserve') {
          const rIdx = state.reserves[player].indexOf(size);
          if (rIdx === -1) { state.undoStack.pop(); return false; }
          state.reserves[player].splice(rIdx, 1);
          pieceObj = { owner: player, size: size };
        } else {
          const top = getTop(index);
          if (!top || top.owner !== player || top.size !== size) { state.undoStack.pop(); return false; }
          pieceObj = state.board[index].pop();
          if (state.board[index].length > 0) uncoveredCell = index;
          const midRes = checkWinnersOnBoard(state.board);
          const opp = player === 1 ? 2 : 1;
          uncoverOppWin = opp === 1 ? midRes.p1Win : midRes.p2Win;
        }

        state.board[to].push(pieceObj);
        state.selected = null;
        state.lockedTouchPiece = null;
        state.lastMoveFx = { to: to, gobble: wasGobble, uncovered: uncoveredCell };

        state.moveHistory.push({
          move: move,
          board: cloneBoard(state.board),
          reserves: cloneReserves(state.reserves)
        });

        if (wasGobble) {
          playSound('gobble');
          triggerBoardShake();
          spawnFloatText('꿀꺽!!', to, '#F08C3A');
        } else {
          playSound('place');
        }
        if (uncoveredCell !== -1) {
          spawnFloatText('뿅!', uncoveredCell, '#3CA4B2');
        }

        const endRes = checkWinnersOnBoard(state.board);
        const opp = player === 1 ? 2 : 1;
        const playerWin = player === 1 ? endRes.p1Win : endRes.p2Win;
        const oppWin = opp === 1 ? endRes.p1Win : endRes.p2Win;

        if (oppWin) {
          state.winner = opp;
          state.winLine = oppWin;
          state.winReason = uncoverOppWin ? '아래 숨어 있던 상대 3목이 드러났어요!' : '상대방 3목 완성!';
        } else if (playerWin) {
          state.winner = player;
          state.winLine = playerWin;
          state.winReason = '멋진 3목 완성!';
        } else {
          state.turn = opp;
          const posKey = serializePos(state.board, state.turn);
          state.positionCounts[posKey] = (state.positionCounts[posKey] || 0) + 1;
          if (state.positionCounts[posKey] >= 3) {
            state.winner = 'draw';
            state.winLine = null;
            state.winReason = '동일한 국면 3회 반복으로 무승부!';
          }
        }

        if (state.winner) {
          stopBlitzTimer();
          if (state.mode !== 'puzzle') {
            if (state.winner === 1) state.p1Wins++;
            else if (state.winner === 2) state.p2Wins++;
            else if (state.winner === 'draw') state.draws++;
          }
        } else {
          resetBlitzTimer();
        }

        renderGame();

        if (state.mode === 'online') {
          if (!isRemote) sendOnlinePacket({ type: 'move', move: move });
          saveOnlineSession();
        }

        if (state.mode === 'puzzle') {
          if (state.winner === 1 && state.winLine) {
            state.puzzleLocked = true;
            if (!state.clearedPuzzles.includes(state.currentPuzzleId)) {
              state.clearedPuzzles.push(state.currentPuzzleId);
              savePrefs();
              updateLobbyPuzzleBadge();
            }
            renderWinningBeam(state.winLine);
            setTimeout(function () { showResultModal(); }, 1050);
          } else {
            state.puzzleLocked = true;
            triggerBoardShake();
            playSound('lose');
            showToast(state.winner === 2 ? '함정에 걸렸어요! 상대 3목이 드러났습니다.' : '아쉬워요! 한 수에 3목이 완성되지 않았어요.');
            setTimeout(function () {
              state.puzzleLocked = false;
              startPuzzle(state.currentPuzzleId);
            }, 1150);
          }
          return true;
        }

        if (state.winner) {
          if (state.winLine) {
            renderWinningBeam(state.winLine);
            setTimeout(function () { showResultModal(); }, 1050);
          } else {
            setTimeout(function () { showResultModal(); }, 550);
          }
        } else if (state.mode === 'ai' && state.turn === 2) {
          scheduleAIMove();
        }
        return true;
      }

      /* ==================== UNDO LOGIC ==================== */
      function performUndo(plies) {
        if (state.undoStack.length < plies) return false;
        let snap = null;
        for (let i = 0; i < plies; i++) snap = state.undoStack.pop();
        if (!snap) return false;
        clearWinningBeams();
        state.board = snap.board;
        state.reserves = snap.reserves;
        state.turn = snap.turn;
        state.positionCounts = snap.positionCounts;
        state.moveHistory = state.moveHistory.slice(0, snap.moveHistoryLen);
        state.winner = null;
        state.winLine = null;
        state.selected = null;
        state.lockedTouchPiece = null;
        state.lastMoveFx = null;
        playSound('undo');
        resetBlitzTimer();
        renderGame();
        return true;
      }

      function handleUndoClick() {
        if (state.winner || state.replay.active || state.mode === 'puzzle') return;
        if (state.undoStack.length === 0) { showToast('무를 수 있는 이전 수가 없어요.'); return; }

        if (state.mode === 'ai') {
          if (state.aiBusy) {
            if (state.aiTimer) { clearTimeout(state.aiTimer); state.aiTimer = null; }
            state.aiBusy = false;
            performUndo(1);
            showToast('한 수 물렸어요!');
          } else if (state.turn === 1 && state.undoStack.length >= 2) {
            performUndo(2);
            showToast('내 직전 차례로 물렸어요!');
          } else {
            performUndo(1);
            showToast('한 수 물렸어요!');
          }
        } else if (state.mode === 'local') {
          performUndo(1);
          showToast('한 수 물렸어요!');
        } else if (state.mode === 'online') {
          if (!state.online.connected) return;
          if (state.online.undoPending) { showToast('이미 무르기 응답을 기다리고 있어요.'); return; }
          state.online.undoPending = true;
          state.blitzPaused = true;
          sendOnlinePacket({ type: 'undo_req' });
          showToast('상대방에게 무르기를 요청했어요...');
        }
      }

      /* ==================== AI ENGINE (MINIMAX + ALPHA-BETA + CACHE + PERSONA) ==================== */
      let aiCache = {};

      function evaluateBoard(board, reserves) {
        let score = 0;
        const p = state.aiPersona;
        const atkW = p === 'greedy' ? 62 : p === 'cautious' ? 42 : 48;
        const defW = p === 'cautious' ? 70 : p === 'greedy' ? 46 : 54;
        const ctrW = p === 'cautious' ? 24 : 18;

        for (let i = 0; i < WIN_LINES.length; i++) {
          const line = WIN_LINES[i];
          const tops = [getTop(line[0], board), getTop(line[1], board), getTop(line[2], board)];
          let c1 = 0, c2 = 0;
          tops.forEach(function (t) { if (t) { if (t.owner === 2) c2++; else c1++; } });
          if (c2 === 3) return 10000;
          if (c1 === 3) return -10000;
          if (c2 === 2 && c1 === 0) score += atkW;
          if (c1 === 2 && c2 === 0) score -= defW;
          if (c2 === 1 && c1 === 0) score += 8;
          if (c1 === 1 && c2 === 0) score -= 8;
        }
        const center = getTop(4, board);
        if (center) score += (center.owner === 2 ? ctrW : -ctrW) * center.size;

        if (p === 'greedy') {
          for (let i = 0; i < 9; i++) {
            const st = board[i];
            if (st.length > 1 && st[st.length - 1].owner === 2 && st[st.length - 2].owner === 1) score += 26;
          }
        } else if (p === 'cautious' && reserves) {
          score += reserves[2].filter(function (s) { return s === 3; }).length * 12;
        }
        return score;
      }

      function applyMoveSim(move, board, reserves) {
        const nb = cloneBoard(board);
        const nr = cloneReserves(reserves);
        let piece = null;
        if (move.source === 'reserve') {
          const idx = nr[move.player].indexOf(move.size);
          nr[move.player].splice(idx, 1);
          piece = { owner: move.player, size: move.size };
        } else {
          piece = nb[move.index].pop();
        }
        nb[move.to].push(piece);
        return { board: nb, reserves: nr };
      }

      function minimax(board, reserves, depth, alpha, beta, isMax) {
        const res = checkWinnersOnBoard(board);
        if (res.p2Win) return 10000 + depth * 10;
        if (res.p1Win) return -10000 - depth * 10;
        if (depth === 0) return evaluateBoard(board, reserves);

        const key = depth + '|' + (isMax ? '2' : '1') + '|' + serializePos(board, isMax ? 2 : 1);
        if (aiCache[key] !== undefined) return aiCache[key];

        const moves = getLegalMoves(isMax ? 2 : 1, board, reserves);
        if (moves.length === 0) return 0;

        let best = isMax ? -Infinity : Infinity;
        for (let i = 0; i < moves.length; i++) {
          const sim = applyMoveSim(moves[i], board, reserves);
          const val = minimax(sim.board, sim.reserves, depth - 1, alpha, beta, !isMax);
          if (isMax) {
            if (val > best) best = val;
            if (best > alpha) alpha = best;
          } else {
            if (val < best) best = val;
            if (best < beta) beta = best;
          }
          if (beta <= alpha) break;
        }
        aiCache[key] = best;
        return best;
      }

      function pickAIMove() {
        const moves = getLegalMoves(2, state.board, state.reserves);
        if (moves.length === 0) return null;
        if (state.aiDiff === 'easy') {
          if (Math.random() < 0.55) return moves[Math.floor(Math.random() * moves.length)];
        }
        aiCache = {};
        const depth = state.aiDiff === 'hard' ? 3 : state.aiDiff === 'medium' ? 2 : 1;
        let bestVal = -Infinity;
        let bestMoves = [];
        for (let i = 0; i < moves.length; i++) {
          const sim = applyMoveSim(moves[i], state.board, state.reserves);
          const val = minimax(sim.board, sim.reserves, depth - 1, -Infinity, Infinity, false);
          if (val > bestVal) { bestVal = val; bestMoves = [moves[i]]; }
          else if (val === bestVal) bestMoves.push(moves[i]);
        }
        return bestMoves[Math.floor(Math.random() * bestMoves.length)];
      }

      function showAISpeechBubble() {
        const pObj = AI_PERSONAS.find(function (p) { return p.id === state.aiPersona; }) || AI_PERSONAS[0];
        const msg = pObj.bubbles[Math.floor(Math.random() * pObj.bubbles.length)];
        const b = document.createElement('div');
        b.className = 'fx-emote-bubble font-title text-xs px-3 py-1.5 rounded-2xl border-2 border-[#4A3728] bg-[#FFFDF7] text-[#4A3728] shadow-lg';
        b.style.left = '50%';
        b.style.top = '19%';
        b.textContent = pObj.name + ': ' + msg;
        document.body.appendChild(b);
        setTimeout(function () { b.remove(); }, 1850);
      }

      function scheduleAIMove() {
        if (state.aiBusy || state.winner) return;
        state.aiBusy = true;
        renderTurnIndicators();
        if (state.aiTimer) clearTimeout(state.aiTimer);
        state.aiTimer = setTimeout(function () {
          state.aiTimer = null;
          state.aiBusy = false;
          if (state.screen !== 'game' || state.mode !== 'ai' || state.turn !== 2 || state.winner) return;
          const move = pickAIMove();
          if (move) {
            if (Math.random() < 0.55) showAISpeechBubble();
            executeMove(move);
          }
        }, 560);
      }

      /* ==================== BLITZ 10s TIMER ==================== */
      function stopBlitzTimer() {
        if (state.blitzTimer) { clearInterval(state.blitzTimer); state.blitzTimer = null; }
      }

      function resetBlitzTimer() {
        stopBlitzTimer();
        state.blitzPaused = false;
        if (!state.rules.blitz10 || state.winner || state.mode === 'puzzle') return;
        state.blitzLeft = 10;
        renderRuleBadges();
        state.blitzTimer = setInterval(function () {
          if (state.blitzPaused || state.winner || state.replay.active) return;
          state.blitzLeft--;
          renderRuleBadges();
          if (state.blitzLeft <= 0) {
            stopBlitzTimer();
            const legal = getLegalMoves(state.turn, state.board, state.reserves);
            if (legal.length > 0 && isMyTurnInteractive()) {
              showToast('시간 초과! 랜덤으로 수가 놓였어요.');
              executeMove(legal[Math.floor(Math.random() * legal.length)]);
            }
          }
        }, 1000);
      }

      /* ==================== SPECTACULAR 3-IN-A-ROW CELEBRATION FX ==================== */
      function clearWinningBeams() {
        Art.clearWinningEffects();
      }

      function renderWinningBeam(line) {
        if (!line || line.length !== 3) return;
        playSound('beam');
        Art.renderWinningEffect(isUsingPerspective(), line, PERSP_ANCHORS);
      }

      function triggerBoardShake() {
        const el = document.getElementById('boardStage');
        el.classList.remove('board-shake');
        void el.offsetWidth;
        el.classList.add('board-shake');
      }

      function spawnFloatText(text, cellIdx, color) {
        const stage = document.getElementById(isUsingPerspective() ? 'perspBoardWrap' : 'flatBoardShell');
        if (!stage) return;
        const rect = stage.getBoundingClientRect();
        let x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
        if (isUsingPerspective()) {
          const a = PERSP_ANCHORS[cellIdx];
          x = rect.left + (a.xPct / 100) * rect.width;
          y = rect.top + (a.yPct / 100) * rect.height - 34;
        } else {
          const r = Math.floor(cellIdx / 3), c = cellIdx % 3;
          const flatCenters = [58 / 360, 180 / 360, 302 / 360];
          x = rect.left + rect.width * flatCenters[c];
          y = rect.top + rect.height * flatCenters[r] - 22;
        }
        const div = document.createElement('div');
        div.className = 'fx-float-text font-title text-xl px-2.5 py-0.5 rounded-full bg-[#FFFDF7] border-2 border-[#4A3728] shadow';
        div.style.left = x + 'px';
        div.style.top = y + 'px';
        div.style.color = color || '#4A3728';
        div.textContent = text;
        document.body.appendChild(div);
        setTimeout(function () { div.remove(); }, 950);
      }

      function showEmoteBubble(emoteKey, fromTop) {
        const text = EMOTES[emoteKey] || emoteKey;
        const b = document.createElement('div');
        b.className = 'fx-emote-bubble font-title text-sm px-3.5 py-1.5 rounded-2xl border-2 border-[#4A3728] bg-[#FFFDF7] text-[#4A3728] shadow-lg';
        b.style.left = '50%';
        b.style.top = fromTop ? '22%' : '76%';
        b.textContent = text;
        document.body.appendChild(b);
        setTimeout(function () { b.remove(); }, 1850);
      }

      /* ==================== RENDERING ==================== */
      function renderPerspBoardSVG() {
        const svg = document.getElementById('perspBoardSvg');
        const activeSize = drag.active ? drag.size : (state.selected ? state.selected.size : 0);
        const fromIdx = drag.active ? (drag.source === 'board' ? drag.index : null) : (state.selected && state.selected.source === 'board' ? state.selected.index : null);
        Art.renderPerspBoardSVG(svg, PERSP, projectUV, state.board, activeSize, fromIdx, drag.active ? drag.hoverCell : -1, canPlaceOnCell);
      }

      function renderBoard() {
        const isPersp = isUsingPerspective();
        syncViewModeClass();
        const perspWrap = document.getElementById('perspBoardWrap');
        const flatShell = document.getElementById('flatBoardShell');

        const activeSize = drag.active ? drag.size : (state.selected ? state.selected.size : 0);
        const fromIdx = drag.active ? (drag.source === 'board' ? drag.index : null) : (state.selected && state.selected.source === 'board' ? state.selected.index : null);

        if (isPersp) {
          perspWrap.classList.remove('hidden');
          flatShell.classList.add('hidden');
          renderPerspBoardSVG();
          const layer = document.getElementById('perspPiecesLayer');
          layer.innerHTML = '';

          for (let idx = 0; idx < 9; idx++) {
            const a = PERSP_ANCHORS[idx];
            const st = state.board[idx];
            const top = st.length > 0 ? st[st.length - 1] : null;
            if (!top) continue;

            const isSelected = state.selected && state.selected.source === 'board' && state.selected.index === idx;
            const isBeingDragged = drag.active && drag.source === 'board' && drag.index === idx;
            const isScared = activeSize > top.size && fromIdx !== idx && !state.winner;

            const winPos = state.winLine ? state.winLine.indexOf(idx) : -1;
            const isWinCell = winPos !== -1;
            let expr = 'idle';
            if (isWinCell) expr = 'win';
            else if (state.winner === top.owner) expr = 'happy';
            else if (state.winner && state.winner !== 'draw' && state.winner !== top.owner) expr = 'dizzy';
            else if (isScared) expr = 'scared';
            else if (state.lastMoveFx && state.lastMoveFx.uncovered === idx) expr = 'dizzy';

            const wPct = PERSP.baseWPct[top.size] * a.scale;
            const hPct = wPct * 1.15 * (400 / 320);
            const prof = state.profiles[top.owner];

            // Ground Contact Shadow (stays on grass when piece lifts)
            const shW = wPct * 0.72;
            const shH = shW * 0.34 * (400 / 320);
            const shadowEl = document.createElement('div');
            shadowEl.style.position = 'absolute';
            shadowEl.style.left = a.xPct + '%';
            shadowEl.style.top = (a.yPct - 0.2) + '%';
            shadowEl.style.width = shW + '%';
            shadowEl.style.height = shH + '%';
            shadowEl.style.borderRadius = '50%';
            shadowEl.style.background = 'radial-gradient(ellipse at center, rgba(28, 56, 20, 0.42) 0%, rgba(28, 56, 20, 0.18) 56%, rgba(28, 56, 20, 0) 76%)';
            shadowEl.style.transform = isSelected ? 'translate(-50%, -50%) scale(0.84)' : 'translate(-50%, -50%)';
            shadowEl.style.opacity = isBeingDragged ? '0.2' : (isSelected ? '0.52' : '1');
            shadowEl.style.zIndex = String(8 + a.row * 10);
            shadowEl.style.pointerEvents = 'none';
            shadowEl.style.transition = 'transform 0.16s ease, opacity 0.16s ease';
            layer.appendChild(shadowEl);

            // Golden Ground Halo strictly BEHIND winning character (zIndex 9 < piece zIndex 10)
            if (isWinCell) {
              const haloEl = document.createElement('div');
              haloEl.className = 'win-ground-halo';
              haloEl.style.left = a.xPct + '%';
              haloEl.style.top = (a.yPct - 0.5) + '%';
              haloEl.style.width = (wPct * 1.06) + '%';
              haloEl.style.height = (wPct * 0.42 * (400 / 320)) + '%';
              haloEl.style.zIndex = String(9 + a.row * 10);
              haloEl.style.animationDelay = (winPos * 0.09).toFixed(2) + 's';
              layer.appendChild(haloEl);
            }

            const el = document.createElement('div');
            el.style.position = 'absolute';
            el.style.left = a.xPct + '%';
            el.style.top = a.yPct + '%';
            el.style.width = wPct + '%';
            el.style.height = hPct + '%';
            el.style.transform = 'translate(-50%, -98%)' + (isSelected ? ' translateY(-10%) scale(1.06)' : '');
            el.style.zIndex = String(10 + a.row * 10);
            el.style.opacity = isBeingDragged ? '0.25' : '1';
            el.style.pointerEvents = 'none';
            el.style.transition = 'transform 0.16s ease, opacity 0.16s ease';

            let fxCls = '';
            if (isWinCell) fxCls = 'piece-win-cheer';
            else if (isScared) fxCls = 'piece-scared';
            else if (state.lastMoveFx && state.lastMoveFx.to === idx && state.lastMoveFx.gobble) fxCls = 'piece-gobble-pop';
            else if (state.lastMoveFx && state.lastMoveFx.uncovered === idx) fxCls = 'piece-uncover-pop';

            const buriedDots = (!state.rules.fogMemory && st.length > 1)
              ? `<div style="position:absolute;bottom:-5px;left:50%;transform:translateX(-50%);display:flex;gap:3px;">${Array(st.length - 1).fill('<span style="width:5px;height:5px;border-radius:50%;background:#4A3728;opacity:0.65;"></span>').join('')}</div>`
              : '';

            const cheerDelay = isWinCell ? `animation-delay:${(winPos * 0.09).toFixed(2)}s;` : '';
            el.innerHTML = `<div class="w-full h-full ${fxCls}" style="${cheerDelay}filter:drop-shadow(0 1px 1px rgba(40,30,20,0.14));">${createCharacterSVG(prof.char, prof.color, expr)}</div>${buriedDots}`;
            layer.appendChild(el);
          }
        } else {
          perspWrap.classList.add('hidden');
          flatShell.classList.remove('hidden');
          if (state.mode === 'local' && state.rotateOnTurn && state.turn === 2) flatShell.classList.add('rotated-180');
          else flatShell.classList.remove('rotated-180');

          const grid = document.getElementById('flatBoardGrid');
          grid.innerHTML = '';

          for (let idx = 0; idx < 9; idx++) {
            const cell = document.createElement('div');
            cell.className = 'flat-cell';
            cell.dataset.cell = String(idx);

            if (activeSize > 0 && canPlaceOnCell(activeSize, idx, fromIdx)) {
              const isGob = state.board[idx].length > 0;
              if (drag.active && drag.hoverCell === idx) cell.classList.add(isGob ? 'cell-highlight-gobble' : 'cell-highlight-empty');
              else {
                cell.style.background = isGob ? 'rgba(247,166,76,0.22)' : 'rgba(130,214,118,0.20)';
                cell.style.borderRadius = '12px';
              }
            }

            const st = state.board[idx];
            const top = st.length > 0 ? st[st.length - 1] : null;
            if (top) {
              const isSelected = state.selected && state.selected.source === 'board' && state.selected.index === idx;
              const isBeingDragged = drag.active && drag.source === 'board' && drag.index === idx;
              const isScared = activeSize > top.size && fromIdx !== idx && !state.winner;

              const winPos = state.winLine ? state.winLine.indexOf(idx) : -1;
              const isWinCell = winPos !== -1;
              let expr = 'idle';
              if (isWinCell) expr = 'win';
              else if (state.winner === top.owner) expr = 'happy';
              else if (state.winner && state.winner !== 'draw' && state.winner !== top.owner) expr = 'dizzy';
              else if (isScared) expr = 'scared';
              else if (state.lastMoveFx && state.lastMoveFx.uncovered === idx) expr = 'dizzy';

              const pct = top.size === 3 ? 76 : top.size === 2 ? 60 : 45;
              const prof = state.profiles[top.owner];

              // Ground contact shadow centered neatly in the grass cell
              const shEl = document.createElement('div');
              shEl.className = 'flat-piece-shadow';
              shEl.style.width = (pct * 0.72) + '%';
              shEl.style.height = (pct * 0.22) + '%';
              shEl.style.opacity = isBeingDragged ? '0.2' : (isSelected ? '0.52' : '1');
              cell.appendChild(shEl);

              // Winning golden ground halo strictly BEHIND character (zIndex 1 < piece zIndex 2)
              if (isWinCell) {
                const haloEl = document.createElement('div');
                haloEl.className = 'win-ground-halo';
                haloEl.style.width = (pct * 1.02) + '%';
                haloEl.style.height = (pct * 0.34) + '%';
                haloEl.style.animationDelay = (winPos * 0.09).toFixed(2) + 's';
                cell.appendChild(haloEl);
              }

              const wrap = document.createElement('div');
              wrap.style.width = pct + '%';
              wrap.style.height = pct + '%';
              wrap.style.position = 'relative';
              wrap.style.zIndex = '2';
              wrap.style.opacity = isBeingDragged ? '0.25' : '1';
              wrap.style.transform = isSelected ? 'translateY(-8%) scale(1.07)' : 'translateY(-3%)';
              wrap.style.filter = 'drop-shadow(0 2px 2px rgba(34,26,16,0.18))';
              wrap.style.pointerEvents = 'none';
              wrap.style.transition = 'transform 0.16s ease, opacity 0.16s ease';

              let fxCls = '';
              if (isWinCell) fxCls = 'piece-win-cheer';
              else if (isScared) fxCls = 'piece-scared';
              else if (state.lastMoveFx && state.lastMoveFx.to === idx && state.lastMoveFx.gobble) fxCls = 'piece-gobble-pop';
              else if (state.lastMoveFx && state.lastMoveFx.uncovered === idx) fxCls = 'piece-uncover-pop';

              const buriedDots = (!state.rules.fogMemory && st.length > 1)
                ? `<div style="position:absolute;bottom:-5px;left:50%;transform:translateX(-50%);display:flex;gap:3px;">${Array(st.length - 1).fill('<span style="width:5px;height:5px;border-radius:50%;background:#4A3728;opacity:0.65;"></span>').join('')}</div>`
                : '';

              const cheerDelay = isWinCell ? ` style="animation-delay:${(winPos * 0.09).toFixed(2)}s;"` : '';
              wrap.innerHTML = `<div class="w-full h-full ${fxCls}"${cheerDelay}>${createCharacterSVG(prof.char, prof.color, expr)}</div>${buriedDots}`;
              cell.appendChild(wrap);
            }
            grid.appendChild(cell);
          }
        }
      }

      function renderReserveRow(containerId, player) {
        const row = document.getElementById(containerId);
        row.innerHTML = '';
        const list = state.reserves[player];
        const prof = state.profiles[player];
        const canInteract = isMyTurnInteractive() && state.turn === player && !state.lockedTouchPiece;
        const isBottom = containerId === 'bottomReserveRow';
        const vw = Math.min(window.innerWidth || 390, 440);

        let sizeMap;
        let fitScale = 1;
        if (state.mode === 'local') {
          sizeMap = { 3: 54, 2: 44, 1: 35 };
          fitScale = Math.min(1, (vw - 38) / 332);
        } else if (isBottom) {
          sizeMap = { 3: 60, 2: 49, 1: 39 };
          fitScale = Math.min(1, (vw - 36) / 362);
        } else {
          sizeMap = { 3: 44, 2: 36, 1: 28 };
          fitScale = Math.min(1, (vw - 44) / 280);
        }

        list.forEach(function (sz, idx) {
          const slot = document.createElement('div');
          const isSelected = state.selected && state.selected.source === 'reserve' && state.selected.player === player && state.selected.index === idx;
          const isDragged = drag.active && drag.source === 'reserve' && drag.player === player && drag.index === idx;

          slot.className = 'reserve-slot' + (isSelected ? ' selected' : '') + (!canInteract ? ' disabled' : '');
          const w = Math.round((sizeMap[sz] || 36) * fitScale);
          const h = Math.round(w * 1.12);
          slot.style.width = w + 'px';
          slot.style.height = h + 'px';
          slot.style.opacity = isDragged ? '0.25' : '';

          const q = QUIRKS[(idx + player) % QUIRKS.length];
          const expr = state.rules.blitz10 && state.turn === player && state.blitzLeft <= 3 ? 'scared' : q.expr;
          const badge = !isSelected && !isDragged && (idx % 2 === 0) ? `<span class="quirk-badge">${q.badge}</span>` : '';

          slot.innerHTML = `${badge}<div class="w-full h-full ${q.cls}" style="animation-delay:${(idx * 0.45).toFixed(2)}s">${createCharacterSVG(prof.char, prof.color, expr)}</div>`;

          slot.addEventListener('pointerdown', function (ev) {
            if (!canInteract) return;
            ev.preventDefault();
            unlockAudio();
            startPointerDrag(ev, player, 'reserve', idx, sz);
          });

          row.appendChild(slot);
        });
      }

      function renderTurnIndicators() {
        const botP = getBottomPlayer();
        const topP = getTopPlayer();
        const botProf = state.profiles[botP];
        const topProf = state.profiles[topP];

        document.getElementById('topPlayerDot').style.background = COLORS[topProf.color].main;
        document.getElementById('bottomPlayerDot').style.background = COLORS[botProf.color].main;
        document.getElementById('topPlayerName').textContent = topProf.name;
        document.getElementById('bottomPlayerName').textContent = botProf.name;

        const botW = botP === 1 ? state.p1Wins : state.p2Wins;
        const botL = botP === 1 ? state.p2Wins : state.p1Wins;
        const topW = topP === 1 ? state.p1Wins : state.p2Wins;
        const topL = topP === 1 ? state.p2Wins : state.p1Wins;

        document.getElementById('bottomPlayerRecord').textContent = botW + '승 ' + botL + '패';
        document.getElementById('topPlayerRecord').textContent = topW + '승 ' + topL + '패';

        function buildStars(wins) {
          if (state.targetWins <= 0 || state.mode === 'puzzle') return '';
          let html = '';
          for (let i = 0; i < state.targetWins; i++) html += getStarPipSVG(i < wins);
          return html;
        }
        document.getElementById('bottomPlayerStars').innerHTML = buildStars(botW);
        document.getElementById('topPlayerStars').innerHTML = buildStars(topW);

        const topArea = document.getElementById('topPlayerArea');
        if (state.mode === 'local') topArea.style.transform = 'rotate(180deg)';
        else topArea.style.transform = '';

        const topPill = document.getElementById('topTurnPill');
        const botPill = document.getElementById('bottomTurnPill');
        if (state.winner) {
          if (state.winner === topP) {
            topPill.textContent = '승리!';
            topPill.className = 'turn-ribbon-win';
            botPill.textContent = '종료';
            botPill.className = 'turn-ribbon-wait';
          } else if (state.winner === botP) {
            botPill.textContent = '승리!';
            botPill.className = 'turn-ribbon-win';
            topPill.textContent = '종료';
            topPill.className = 'turn-ribbon-wait';
          } else {
            topPill.textContent = '무승부';
            topPill.className = 'turn-ribbon-wait';
            botPill.textContent = '무승부';
            botPill.className = 'turn-ribbon-wait';
          }
        } else if (state.turn === topP) {
          topPill.textContent = state.aiBusy ? '고민 중...' : '내 차례';
          topPill.className = state.aiBusy ? 'turn-ribbon-thinking' : 'turn-ribbon-active';
          botPill.textContent = '대기 중';
          botPill.className = 'turn-ribbon-wait';
        } else {
          botPill.textContent = '내 차례';
          botPill.className = 'turn-ribbon-active';
          topPill.textContent = '대기 중';
          topPill.className = 'turn-ribbon-wait';
        }

        const statusEl = document.getElementById('gameStatusText');
        if (state.mode === 'puzzle') {
          statusEl.textContent = '단 한 수로 3목을 완성해 보세요!';
        } else if (state.winner) {
          statusEl.textContent = state.winReason;
        } else if (state.aiBusy) {
          statusEl.textContent = 'AI가 다음 수를 고민하고 있어요...';
        } else if (state.mode === 'online' && !state.online.connected) {
          statusEl.textContent = '친구와 연결을 기다리는 중...';
        } else {
          const turnName = state.profiles[state.turn].name;
          statusEl.textContent = turnName + '의 차례! 말을 끌어다 놓거나 탭하세요.';
        }
      }

      function renderRuleBadges() {
        const box = document.getElementById('activeRuleBadges');
        const items = [];
        if (state.rules.blitz10 && state.mode !== 'puzzle') {
          const urgent = state.blitzLeft <= 3;
          items.push(`<span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold border border-[#4A3728] ${urgent ? 'bg-[#E3655B] text-white' : 'bg-[#FCE7A2] text-[#4A3728]'}">남은 시간 ${state.blitzLeft}초</span>`);
        }
        if (state.rules.touchMove) items.push('<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFFDF7]/90 border border-[#4A3728]/35 text-[#4A3728]">터치 무브</span>');
        if (state.rules.fogMemory) items.push('<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFFDF7]/90 border border-[#4A3728]/35 text-[#4A3728]">안개 기억력</span>');
        box.innerHTML = items.join('');
      }

      function renderGame() {
        renderRuleBadges();
        renderTurnIndicators();
        renderReserveRow('bottomReserveRow', getBottomPlayer());
        if (state.mode !== 'puzzle') renderReserveRow('topReserveRow', getTopPlayer());
        renderBoard();
      }

      /* ==================== POINTER DRAG & DROP + TAP ==================== */
      function getBoardCellFromPoint(clientX, clientY) {
        if (isUsingPerspective()) {
          const wrap = document.getElementById('perspBoardWrap');
          const rect = wrap.getBoundingClientRect();
          const svgX = ((clientX - rect.left) / rect.width) * PERSP.vbW;
          const svgY = ((clientY - rect.top) / rect.height) * PERSP.vbH;
          const v = (svgY - PERSP.topY) / (PERSP.botY - PERSP.topY);
          if (v < -0.15 || v > 1.08) return -1;
          const vClamped = Math.max(0, Math.min(1, v));
          const leftX = PERSP.topL + (PERSP.botL - PERSP.topL) * vClamped;
          const rightX = PERSP.topR + (PERSP.botR - PERSP.topR) * vClamped;
          const u = (svgX - leftX) / (rightX - leftX);
          if (u < -0.08 || u > 1.08) return -1;
          const uClamped = Math.max(0, Math.min(0.9999, u));
          const row = vClamped < PERSP.vStops[1] ? 0 : (vClamped < PERSP.vStops[2] ? 1 : 2);
          const col = uClamped < PERSP.uStops[1] ? 0 : (uClamped < PERSP.uStops[2] ? 1 : 2);
          return row * 3 + col;
        } else {
          const grid = document.getElementById('flatBoardGrid');
          const rect = grid.getBoundingClientRect();
          if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return -1;
          let col = Math.floor(((clientX - rect.left) / rect.width) * 3);
          let row = Math.floor(((clientY - rect.top) / rect.height) * 3);
          col = Math.max(0, Math.min(2, col));
          row = Math.max(0, Math.min(2, row));
          if (state.mode === 'local' && state.rotateOnTurn && state.turn === 2) {
            col = 2 - col;
            row = 2 - row;
          }
          return row * 3 + col;
        }
      }

      function updateDragGhost(clientX, clientY, isTouch) {
        const ghost = document.getElementById('dragGhost');
        const liftY = isTouch ? 42 : 12;
        const dx = clientX - drag.lastX;
        const tilt = Math.max(-14, Math.min(14, dx * 0.9));
        drag.lastX = clientX;

        const w = drag.size === 3 ? 68 : drag.size === 2 ? 54 : 42;
        ghost.style.width = w + 'px';
        ghost.style.height = Math.round(w * 1.12) + 'px';
        ghost.style.left = clientX + 'px';
        ghost.style.top = (clientY - liftY) + 'px';
        ghost.style.transform = `translate(-50%, -85%) rotate(${tilt.toFixed(1)}deg)`;

        const hoverIdx = getBoardCellFromPoint(clientX, clientY - (isTouch ? 24 : 0));
        const fromIdx = drag.source === 'board' ? drag.index : null;
        const willGobble = hoverIdx !== -1 && canPlaceOnCell(drag.size, hoverIdx, fromIdx) && state.board[hoverIdx].length > 0;
        const prof = state.profiles[drag.player];
        ghost.innerHTML = createCharacterSVG(prof.char, prof.color, willGobble ? 'gobble' : 'happy');

        if (hoverIdx !== drag.hoverCell) {
          drag.hoverCell = hoverIdx;
          renderBoard();
        }
      }

      function startPointerDrag(ev, player, source, index, size) {
        drag.active = true;
        drag.moved = false;
        drag.pointerId = ev.pointerId;
        drag.startX = ev.clientX;
        drag.startY = ev.clientY;
        drag.lastX = ev.clientX;
        drag.player = player;
        drag.source = source;
        drag.index = index;
        drag.size = size;
        drag.hoverCell = -1;

        if (source === 'board' && state.rules.touchMove) {
          state.lockedTouchPiece = { index: index, size: size };
        }
        playSound('select');
      }

      window.addEventListener('pointermove', function (ev) {
        if (!drag.active || ev.pointerId !== drag.pointerId) return;
        const dist = Math.hypot(ev.clientX - drag.startX, ev.clientY - drag.startY);
        if (!drag.moved && dist > 8) {
          drag.moved = true;
          document.getElementById('dragGhost').classList.remove('hidden');
          renderGame();
        }
        if (drag.moved) {
          updateDragGhost(ev.clientX, ev.clientY, ev.pointerType === 'touch');
        }
      }, { passive: false });

      window.addEventListener('pointerup', function (ev) {
        if (!drag.active || ev.pointerId !== drag.pointerId) return;
        const wasMoved = drag.moved;
        const dropCell = drag.hoverCell;
        const info = { player: drag.player, source: drag.source, index: drag.index, size: drag.size };

        drag.active = false;
        drag.moved = false;
        drag.hoverCell = -1;
        document.getElementById('dragGhost').classList.add('hidden');

        if (wasMoved) {
          const fromIdx = info.source === 'board' ? info.index : null;
          if (dropCell !== -1 && canPlaceOnCell(info.size, dropCell, fromIdx)) {
            executeMove({ player: info.player, source: info.source, index: info.index, size: info.size, to: dropCell });
          } else {
            if (state.lockedTouchPiece) {
              state.selected = { player: info.player, source: 'board', index: info.index, size: info.size };
              showToast('터치 무브! 잡은 말을 다른 칸으로 옮겨야 해요.');
            }
            renderGame();
          }
        } else {
          if (state.selected && state.selected.source === info.source && state.selected.index === info.index && state.selected.player === info.player) {
            if (!state.lockedTouchPiece) state.selected = null;
          } else {
            state.selected = info;
          }
          renderGame();
        }
      });

      document.getElementById('boardStage').addEventListener('pointerdown', function (ev) {
        if (!isMyTurnInteractive()) return;
        unlockAudio();
        const cellIdx = getBoardCellFromPoint(ev.clientX, ev.clientY);
        if (cellIdx === -1) return;

        if (state.selected) {
          const fromIdx = state.selected.source === 'board' ? state.selected.index : null;
          if (canPlaceOnCell(state.selected.size, cellIdx, fromIdx)) {
            executeMove({
              player: state.selected.player,
              source: state.selected.source,
              index: state.selected.index,
              size: state.selected.size,
              to: cellIdx
            });
            return;
          }
        }

        const top = getTop(cellIdx);
        if (top && top.owner === state.turn) {
          if (state.lockedTouchPiece && state.lockedTouchPiece.index !== cellIdx) {
            showToast('터치 무브! 먼저 잡은 말을 이동해야 해요.');
            return;
          }
          ev.preventDefault();
          startPointerDrag(ev, state.turn, 'board', cellIdx, top.size);
        }
      });

      /* ==================== RESULT MODAL & REPLAY ==================== */
      function showResultModal() {
        const modal = document.getElementById('modalResult');
        const scene = document.getElementById('resultScene');
        const title = document.getElementById('resultTitle');
        const pill = document.getElementById('resultScorePill');
        const sub = document.getElementById('resultSub');
        const miniBox = document.getElementById('resultMiniBoard');
        const primaryBtn = document.getElementById('btnResultPrimary');
        const replayBtn = document.getElementById('btnStartReplay');

        const winSparkleRing = `
          <svg width="210" height="120" class="absolute -top-6 left-1/2 -translate-x-1/2 pointer-events-none overflow-visible" viewBox="0 0 210 120" fill="none">
            <path d="M24 38 L28 46 L36 50 L28 54 L24 62 L20 54 L12 50 L20 46 Z" fill="#FFE45E" stroke="#4A2B13" stroke-width="1.5"/>
            <path d="M186 30 L189 37 L196 40 L189 43 L186 50 L183 43 L176 40 L183 37 Z" fill="#FFE45E" stroke="#4A2B13" stroke-width="1.5"/>
            <path d="M46 18 L48.5 23 L53.5 25.5 L48.5 28 L46 33 L43.5 28 L38.5 25.5 L43.5 23 Z" fill="#FFFDF5" stroke="#E8921A" stroke-width="1.2"/>
            <path d="M168 62 L171 68 L177 71 L171 74 L168 80 L165 74 L159 71 L165 68 Z" fill="#FFE45E" stroke="#4A2B13" stroke-width="1.4"/>
            <path d="M18 76 Q34 62 44 82" stroke="#F7B832" stroke-width="4" stroke-linecap="round"/>
            <path d="M192 72 Q176 58 164 78" stroke="#F7B832" stroke-width="4" stroke-linecap="round"/>
          </svg>`;

        if (miniBox) {
          miniBox.innerHTML = Art.renderMiniWinningBoardSVG(state.board, state.winLine, state.profiles);
        }

        if (state.mode === 'puzzle') {
          playSound('win');
          const pz = PUZZLES.find(function (p) { return p.id === state.currentPuzzleId; });
          const hasNext = state.currentPuzzleId < PUZZLES.length;
          title.textContent = '퍼즐 ' + state.currentPuzzleId + ' 클리어!';
          title.className = 'result-title-3d win';
          pill.textContent = '퍼즐 ' + state.clearedPuzzles.length + ' / ' + PUZZLES.length;
          sub.textContent = pz ? ('「' + pz.title + '」 완벽한 한 수였어요!') : '멋진 3목 완성!';
          primaryBtn.textContent = hasNext ? '다음 퍼즐' : '퍼즐 목록';
          replayBtn.classList.add('hidden');
          const p1 = state.profiles[1];
          scene.innerHTML = `<div class="idle-hop relative overflow-visible" style="width:136px;height:150px;">
            ${winSparkleRing}
            <svg width="58" height="42" class="absolute -top-7 left-1/2 -translate-x-1/2 trophy-bounce overflow-visible" viewBox="0 0 48 36" fill="none">
              <path d="M6 28 L10 10 L19 18 L24 6 L29 18 L38 10 L42 28 Z" fill="#FFE052" stroke="#4A2B13" stroke-width="2.4" stroke-linejoin="round"/>
              <circle cx="24" cy="21" r="2.8" fill="#E85A4F" stroke="#4A2B13" stroke-width="1.2"/>
            </svg>
            ${createCharacterSVG(p1.char, p1.color, 'win')}
          </div>`;
          modal.classList.remove('hidden');
          return;
        }

        replayBtn.classList.remove('hidden');
        const grand = isGrandChampion();
        const myP = getBottomPlayer();
        const isDraw = state.winner === 'draw';
        const iWon = state.winner === myP;

        if (isDraw) {
          playSound('undo');
          title.textContent = '무승부!';
          title.className = 'result-title-3d draw';
          const p1 = state.profiles[1];
          scene.innerHTML = `<div class="idle-yawn" style="width:128px;height:142px;">${createCharacterSVG(p1.char, p1.color, 'dizzy')}</div>`;
        } else if (iWon || state.mode === 'local') {
          playSound('win');
          const winProf = state.profiles[state.winner];
          title.textContent = grand ? (winProf.name + ' 최종 우승!') : (winProf.name + ' 승리!');
          title.className = 'result-title-3d win';
          scene.innerHTML = `<div class="idle-hop relative overflow-visible" style="width:136px;height:150px;">
            ${winSparkleRing}
            <svg width="60" height="44" class="absolute -top-8 left-1/2 -translate-x-1/2 trophy-bounce overflow-visible" viewBox="0 0 48 36" fill="none">
              <path d="M6 28 L10 10 L19 18 L24 6 L29 18 L38 10 L42 28 Z" fill="#FFE052" stroke="#4A2B13" stroke-width="2.4" stroke-linejoin="round"/>
              <circle cx="24" cy="21" r="3" fill="#E85A4F" stroke="#4A2B13" stroke-width="1.2"/>
            </svg>
            ${createCharacterSVG(winProf.char, winProf.color, 'win')}
          </div>`;
        } else {
          playSound('lose');
          const myProf = state.profiles[myP];
          title.textContent = grand ? '아쉬운 최종 패배...' : '아쉬운 패배...';
          title.className = 'result-title-3d lose';
          scene.innerHTML = `<div class="relative overflow-visible" style="width:130px;height:144px;">
            <svg width="70" height="42" class="absolute -top-9 left-1/2 -translate-x-1/2 overflow-visible" viewBox="0 0 68 40" fill="none">
              <path d="M14 26 H54 C60 26 63 21 60 16 C58 12 52 10 47 12 C44 6 36 4 29 7 C23 8 19 12 17 16 C11 16 8 22 14 26 Z" fill="#90A4B8" stroke="#4A2B13" stroke-width="2.2"/>
              <path d="M22 30 L19 37 M34 30 L31 37 M46 30 L43 37" stroke="#6EC2D4" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
            <svg width="32" height="36" class="absolute -top-2 -right-5 ghost-rise overflow-visible" viewBox="0 0 30 34" fill="none">
              <path d="M6 28 V14 A9 9 0 0 1 24 14 V28 L20 24 L15 28 L10 24 Z" fill="#FFFDF7" stroke="#4A2B13" stroke-width="1.8" opacity="0.92"/>
              <circle cx="12" cy="14" r="1.5" fill="#4A2B13"/>
              <circle cx="18" cy="14" r="1.5" fill="#4A2B13"/>
            </svg>
            ${createCharacterSVG(myProf.char, myProf.color, 'lose')}
          </div>`;
        }

        const myW = myP === 1 ? state.p1Wins : state.p2Wins;
        const myL = myP === 1 ? state.p2Wins : state.p1Wins;
        pill.textContent = myW + '승 ' + myL + '패' + (state.draws ? ' (' + state.draws + '무)' : '');
        sub.textContent = state.winReason;
        primaryBtn.textContent = grand ? '새 대결 시작' : '다음 라운드';
        modal.classList.remove('hidden');
      }

      function stopReplayAuto() {
        if (state.replay.timer) { clearInterval(state.replay.timer); state.replay.timer = null; }
      }

      function startReplayMode() {
        closeAllModals();
        clearWinningBeams();
        state.replay.active = true;
        state.replay.snapshots = [{ board: [[], [], [], [], [], [], [], [], []], reserves: { 1: [3, 3, 2, 2, 1, 1], 2: [3, 3, 2, 2, 1, 1] } }];
        state.moveHistory.forEach(function (h) {
          state.replay.snapshots.push({ board: h.board, reserves: h.reserves });
        });
        state.replay.idx = 0;
        const slider = document.getElementById('replaySlider');
        slider.max = String(state.replay.snapshots.length - 1);
        slider.value = '0';
        document.getElementById('replayBar').classList.remove('hidden');
        document.getElementById('gameBottomBar').classList.add('hidden');
        applyReplayStep(0);
      }

      function applyReplayStep(idx) {
        const max = state.replay.snapshots.length - 1;
        state.replay.idx = Math.max(0, Math.min(max, idx));
        const snap = state.replay.snapshots[state.replay.idx];
        state.board = cloneBoard(snap.board);
        state.reserves = cloneReserves(snap.reserves);
        document.getElementById('replaySlider').value = String(state.replay.idx);
        document.getElementById('replayStepLabel').textContent = '복기 ' + state.replay.idx + ' / ' + max;
        renderGame();
      }

      function exitReplayMode() {
        stopReplayAuto();
        state.replay.active = false;
        document.getElementById('replayBar').classList.add('hidden');
        document.getElementById('gameBottomBar').classList.remove('hidden');
        applyReplayStep(state.replay.snapshots.length - 1);
        showResultModal();
      }

      /* ==================== MATCH & PUZZLE LIFECYCLE ==================== */
      function startPuzzle(puzzleId) {
        const pz = PUZZLES.find(function (p) { return p.id === puzzleId; });
        if (!pz) return;
        clearWinningBeams();
        stopBlitzTimer();
        stopReplayAuto();
        state.mode = 'puzzle';
        state.screen = 'game'; syncViewModeClass();
        state.currentPuzzleId = puzzleId;
        state.puzzleLocked = false;
        state.winner = null;
        state.winLine = null;
        state.winReason = '';
        state.selected = null;
        state.lockedTouchPiece = null;
        state.aiBusy = false;
        state.rules = { touchMove: false, blitz10: false, fogMemory: false };
        state.targetWins = 1;
        state.turn = 1;
        state.board = cloneBoard(pz.board);
        state.reserves = { 1: pz.reserve1.slice(), 2: [] };
        state.undoStack = [];
        state.moveHistory = [];
        state.profiles[1] = { char: state.prefs.aiP1.char, color: state.prefs.aiP1.color, name: '도전자' };
        state.profiles[2] = { char: 'duck', color: state.prefs.aiP1.color === 'orange' ? 'teal' : 'orange', name: '퍼즐 수호자' };
        state.usePerspective = true;

        document.getElementById('puzzleHudBar').classList.remove('hidden');
        document.getElementById('topPlayerArea').classList.add('hidden');
        document.getElementById('puzzleDiffBadge').textContent = pz.diff;
        document.getElementById('puzzleTitleText').textContent = pz.id + '단계: ' + pz.title;
        document.getElementById('puzzleClueText').textContent = pz.clue;
        document.getElementById('btnTogglePersp').classList.remove('hidden');
        document.getElementById('btnToggleRotate').classList.add('hidden');
        document.getElementById('onlineConnBadge').classList.add('hidden');
        document.getElementById('perspToggleLabel').textContent = '원근 ON';

        document.getElementById('lobbyScreen').classList.add('hidden');
        document.getElementById('gameScreen').classList.remove('hidden');
        closeAllModals();
        renderGame();
      }

      function startMatch(mode, isNextRound, resetSeries) {
        clearWinningBeams();
        stopBlitzTimer();
        stopReplayAuto();
        if (state.aiTimer) { clearTimeout(state.aiTimer); state.aiTimer = null; }
        state.mode = mode;
        state.screen = 'game'; syncViewModeClass();
        state.puzzleLocked = false;
        state.aiBusy = false;
        state.winner = null;
        state.winLine = null;
        state.winReason = '';
        state.selected = null;
        state.lockedTouchPiece = null;
        state.lastMoveFx = null;
        state.replay.active = false;
        document.getElementById('replayBar').classList.add('hidden');
        document.getElementById('gameBottomBar').classList.remove('hidden');
        document.getElementById('puzzleHudBar').classList.add('hidden');
        document.getElementById('topPlayerArea').classList.remove('hidden');

        if (resetSeries) {
          state.roundNum = 1;
          state.p1Wins = 0;
          state.p2Wins = 0;
          state.draws = 0;
          state.firstPlayer = 1;
        } else if (isNextRound) {
          state.roundNum++;
          state.firstPlayer = state.firstPlayer === 1 ? 2 : 1;
        }

        state.turn = state.firstPlayer;
        state.board = [[], [], [], [], [], [], [], [], []];
        state.reserves = { 1: [3, 3, 2, 2, 1, 1], 2: [3, 3, 2, 2, 1, 1] };
        state.positionCounts = {};
        state.undoStack = [];
        state.moveHistory = [];

        if (mode === 'local') {
          document.getElementById('btnTogglePersp').classList.add('hidden');
          document.getElementById('btnToggleRotate').classList.remove('hidden');
          document.getElementById('onlineConnBadge').classList.add('hidden');
        } else {
          document.getElementById('btnTogglePersp').classList.remove('hidden');
          document.getElementById('btnToggleRotate').classList.add('hidden');
          document.getElementById('onlineConnBadge').classList.toggle('hidden', mode !== 'online');
        }

        document.getElementById('lobbyScreen').classList.add('hidden');
        document.getElementById('gameScreen').classList.remove('hidden');
        closeAllModals();
        resetBlitzTimer();
        renderGame();
        if (mode === 'online') saveOnlineSession();
        if (mode === 'ai' && state.turn === 2) scheduleAIMove();
      }

      /* ==================== ONLINE MULTIPLAYER (LAZY PEERJS) ==================== */
      function loadPeerJS() {
        if (window.Peer) return Promise.resolve(window.Peer);
        if (peerScriptPromise) return peerScriptPromise;
        peerScriptPromise = new Promise(function (resolve, reject) {
          const s = document.createElement('script');
          s.src = 'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
          s.onload = function () { resolve(window.Peer); };
          s.onerror = function () { peerScriptPromise = null; reject(new Error('PeerJS load failed')); };
          document.head.appendChild(s);
        });
        return peerScriptPromise;
      }

      function generateRoomCode() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let out = '';
        for (let i = 0; i < 4; i++) out += chars[Math.floor(Math.random() * chars.length)];
        return out;
      }

      function buildInviteText(code) {
        const isHosted = location.protocol === 'https:' && !location.hostname.includes('googleusercontent');
        if (isHosted) {
          const url = location.origin + location.pathname + '?room=' + code;
          return `[가블리트 가블러즈] 같이 한 판 해요!\n방 코드: ${code}\n링크: ${url}`;
        }
        return `[가블리트 가블러즈] 같이 한 판 해요!\n온라인 친구 대전 → 입장하기에서 코드 [${code}]를 입력하세요!`;
      }

      function sendOnlinePacket(data) {
        try {
          if (peerConn && peerConn.open) peerConn.send(data);
        } catch (e) {}
      }

      function sendFullSyncSnapshot() {
        sendOnlinePacket({
          type: 'sync',
          profiles: state.profiles,
          targetWins: state.targetWins,
          rules: state.rules,
          roundNum: state.roundNum,
          p1Wins: state.p1Wins,
          p2Wins: state.p2Wins,
          draws: state.draws,
          firstPlayer: state.firstPlayer,
          turn: state.turn,
          board: state.board,
          reserves: state.reserves
        });
      }

      function setupPeerConnection(conn, role) {
        state.online.connected = true;
        document.getElementById('onlineConnBadge').textContent = '연결됨 (' + state.online.roomCode + ')';
        if (state.online.heartbeatTimer) clearInterval(state.online.heartbeatTimer);
        state.online.heartbeatTimer = setInterval(function () {
          if (peerConn && peerConn.open) sendOnlinePacket({ type: 'ping' });
        }, 3000);

        conn.on('data', function (msg) {
          if (!msg || !msg.type) return;
          if (msg.type === 'ping') { sendOnlinePacket({ type: 'pong' }); return; }
          if (msg.type === 'pong') return;

          if (msg.type === 'hello' && role === 1) {
            state.profiles[2] = { char: msg.char, color: msg.color === state.profiles[1].color ? (msg.color === 'teal' ? 'orange' : 'teal') : msg.color, name: '친구' };
            startMatch('online', false, true);
            sendFullSyncSnapshot();
            showToast('친구가 입장했어요! 대결을 시작합니다.');
          } else if (msg.type === 'sync') {
            state.profiles = msg.profiles;
            state.targetWins = msg.targetWins;
            state.rules = msg.rules;
            state.roundNum = msg.roundNum;
            state.p1Wins = msg.p1Wins;
            state.p2Wins = msg.p2Wins;
            state.draws = msg.draws;
            state.firstPlayer = msg.firstPlayer;
            state.turn = msg.turn;
            state.board = msg.board;
            state.reserves = msg.reserves;
            if (state.screen !== 'game') {
              state.mode = 'online';
              state.screen = 'game'; syncViewModeClass();
              document.getElementById('lobbyScreen').classList.add('hidden');
              document.getElementById('gameScreen').classList.remove('hidden');
              closeAllModals();
            }
            saveOnlineSession();
            renderGame();
          } else if (msg.type === 'sync_request' && role === 1) {
            sendFullSyncSnapshot();
          } else if (msg.type === 'move') {
            executeMove(msg.move, true);
          } else if (msg.type === 'emote') {
            showEmoteBubble(msg.key, true);
          } else if (msg.type === 'undo_req') {
            state.blitzPaused = true;
            document.getElementById('modalUndoRequest').classList.remove('hidden');
          } else if (msg.type === 'undo_res') {
            state.online.undoPending = false;
            state.blitzPaused = false;
            if (msg.accepted) {
              performUndo(1);
              showToast('상대방이 무르기를 수락했어요!');
            } else {
              showToast('상대방이 무르기를 거절했어요.');
            }
          } else if (msg.type === 'nextRound') {
            startMatch('online', true, false);
          } else if (msg.type === 'newMatch') {
            startMatch('online', false, true);
          }
        });

        conn.on('close', function () {
          state.online.connected = false;
          document.getElementById('onlineConnBadge').textContent = '연결 끊김';
          showToast('상대방과 연결이 끊어졌어요.');
        });
      }

      /* ==================== UI PICKER BUILDERS ==================== */
      function renderCharColorPicker(containerId, prefKey) {
        const box = document.getElementById(containerId);
        function refresh() {
          const cur = state.prefs[prefKey];
          const charBtns = CHARS.map(function (ch) {
            const active = cur.char === ch.id;
            return `<button data-ch="${ch.id}" type="button" class="flex flex-col items-center p-1 rounded-xl border cursor-pointer ${active ? 'border-[#4A3728] bg-[#FCE7A2]' : 'border-[#DFD3C0] bg-white'}">
              <div class="w-9 h-10">${createCharacterSVG(ch.id, cur.color, 'idle')}</div>
              <span class="text-[10px] font-bold text-[#4A3728] mt-0.5">${ch.name}</span>
            </button>`;
          }).join('');
          const colorBtns = Object.keys(COLORS).map(function (cid) {
            const active = cur.color === cid;
            const starBadge = active ? '<svg width="13" height="13" viewBox="0 0 20 20" fill="none" style="position:absolute;top:-5px;right:-3px;"><path d="M10 1.5 L12.5 7 L18.5 7.8 L14 11.8 L15.2 18 L10 15 L4.8 18 L6 11.8 L1.5 7.8 L7.5 7 Z" fill="#FFE052" stroke="#4A2B13" stroke-width="1.6"/></svg>' : '';
            return `<button data-co="${cid}" type="button" class="color-orb-btn ${active ? 'active' : ''}" style="background:radial-gradient(circle at 35% 30%, ${COLORS[cid].light}, ${COLORS[cid].main} 62%, ${COLORS[cid].dark});">${starBadge}</button>`;
          }).join('');

          box.innerHTML = `<div class="grid grid-cols-5 gap-1 mb-2">${charBtns}</div><div class="grid grid-cols-6 gap-1.5">${colorBtns}</div>`;
          box.querySelectorAll('[data-ch]').forEach(function (b) {
            b.addEventListener('click', function () { cur.char = b.dataset.ch; savePrefs(); playSound('select'); refresh(); });
          });
          box.querySelectorAll('[data-co]').forEach(function (b) {
            b.addEventListener('click', function () { cur.color = b.dataset.co; savePrefs(); playSound('select'); refresh(); });
          });
        }
        refresh();
      }

      function renderTargetPicker(containerId, prefKey) {
        const box = document.getElementById(containerId);
        function refresh() {
          box.innerHTML = TARGET_OPTIONS.map(function (o) {
            const active = state.prefs[prefKey] === o.val;
            return `<button data-tv="${o.val}" type="button" class="py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer ${active ? 'border-[#4A3728] bg-[#FCE7A2] text-[#4A3728]' : 'border-[#D4C0A5] bg-white text-[#6E5C49]'}">${o.label}</button>`;
          }).join('');
          box.querySelectorAll('[data-tv]').forEach(function (b) {
            b.addEventListener('click', function () { state.prefs[prefKey] = Number(b.dataset.tv); savePrefs(); playSound('select'); refresh(); });
          });
        }
        refresh();
      }

      function renderRulesPicker(containerId, prefKey) {
        const box = document.getElementById(containerId);
        const defs = [
          { key: 'touchMove', label: '터치 무브' },
          { key: 'blitz10',   label: '10초 블리츠' },
          { key: 'fogMemory', label: '안개 기억력' }
        ];
        function refresh() {
          const cur = state.prefs[prefKey];
          box.innerHTML = defs.map(function (d) {
            const on = cur[d.key];
            return `<button data-rk="${d.key}" type="button" class="py-1.5 px-1 rounded-xl text-[11px] font-bold border cursor-pointer ${on ? 'border-[#4A3728] bg-[#ECF8E8] text-[#3E7A38]' : 'border-[#D4C0A5] bg-white text-[#6E5C49]'}">${d.label}</button>`;
          }).join('');
          box.querySelectorAll('[data-rk]').forEach(function (b) {
            b.addEventListener('click', function () { cur[b.dataset.rk] = !cur[b.dataset.rk]; savePrefs(); playSound('select'); refresh(); });
          });
        }
        refresh();
      }

      function renderPersonaPicker() {
        const box = document.getElementById('aiPersonaRow');
        function refresh() {
          box.innerHTML = AI_PERSONAS.map(function (p) {
            const active = state.aiPersona === p.id;
            return `<button data-ap="${p.id}" type="button" class="py-1.5 px-1 rounded-xl border flex flex-col items-center cursor-pointer ${active ? 'border-[#4A3728] bg-[#FCE7A2] text-[#4A3728]' : 'border-[#D4C0A5] bg-white text-[#6E5C49]'}">
              <span class="text-[11px] font-bold">${p.name}</span>
              <span class="text-[9.5px] opacity-80">${p.desc}</span>
            </button>`;
          }).join('');
          box.querySelectorAll('[data-ap]').forEach(function (b) {
            b.addEventListener('click', function () { state.aiPersona = b.dataset.ap; savePrefs(); playSound('select'); refresh(); });
          });
        }
        refresh();
      }

      function renderPuzzleListModal() {
        const grid = document.getElementById('puzzleStageGrid');
        const todayId = (new Date().getDate() % PUZZLES.length) + 1;
        document.getElementById('puzzleModalProgress').textContent = state.clearedPuzzles.length + '/' + PUZZLES.length;
        grid.innerHTML = '';
        PUZZLES.forEach(function (pz) {
          const cleared = state.clearedPuzzles.includes(pz.id);
          const isToday = pz.id === todayId;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn-ghibli-sm rounded-2xl p-2.5 text-left flex flex-col gap-1 cursor-pointer ' + (cleared ? 'bg-[#ECF8E8] border-[#6BB87B]' : 'bg-[#FFFDF7]');
          btn.innerHTML = `
            <div class="flex items-center justify-between gap-1">
              <span class="px-1.5 py-0.5 rounded-full text-[9.5px] font-bold ${pz.diff === '입문' ? 'bg-[#E8F6FA] text-[#286B7D]' : pz.diff === '중급' ? 'bg-[#FFF3E3] text-[#B85E1E]' : 'bg-[#FCEEF2] text-[#BA566D]'}">${pz.diff}</span>
              <div class="flex items-center gap-1">
                ${isToday ? '<span class="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-[#FCE068] text-[#4A3728]">오늘</span>' : ''}
                ${getStarPipSVG(cleared)}
              </div>
            </div>
            <div class="font-title text-sm text-[#4A3728] leading-tight truncate">${pz.id}. ${pz.title}</div>`;
          btn.addEventListener('click', function () { playSound('select'); startPuzzle(pz.id); });
          grid.appendChild(btn);
        });
      }

      function updateLobbyPuzzleBadge() {
        const el = document.getElementById('lobbyPuzzleCount');
        if (el) el.textContent = state.clearedPuzzles.length + '/' + PUZZLES.length;
      }

      function closeAllModals() {
        document.querySelectorAll('.modal-backdrop').forEach(function (m) { m.classList.add('hidden'); });
      }

      function copyTextSafe(text) {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
          showToast('초대 문구가 복사되었어요!');
        } catch (e) {
          showToast('위 텍스트 상자를 길게 눌러 복사해 주세요.');
        }
      }

      /* ==================== INITIALIZATION ==================== */
      function init() {
        loadSavedPrefs();
        initPWA();
        applyTimeTheme(true);
        updateLobbyPuzzleBadge();

        // Cartoon hero artwork is rendered via ./hero.webp

        // Setup Pickers
        renderPersonaPicker();
        renderTargetPicker('aiTargetRow', 'aiTarget');
        renderTargetPicker('localTargetRow', 'localTarget');
        renderTargetPicker('onlineTargetRow', 'onlineTarget');
        renderCharColorPicker('aiCharPicker', 'aiP1');
        renderCharColorPicker('localP1Picker', 'localP1');
        renderCharColorPicker('localP2Picker', 'localP2');
        renderCharColorPicker('onlineCharPicker', 'onlineMe');
        renderRulesPicker('aiRulesRow', 'aiRules');
        renderRulesPicker('localRulesRow', 'localRules');
        renderRulesPicker('onlineRulesRow', 'onlineRules');

        // AI Diff buttons
        document.querySelectorAll('.ai-diff-btn').forEach(function (btn) {
          if (btn.dataset.aiDiff === state.aiDiff) {
            btn.className = 'ai-diff-btn py-1.5 rounded-xl text-xs font-bold border border-[#4A3728] bg-[#FCE7A2] text-[#4A3728] cursor-pointer';
          }
          btn.addEventListener('click', function () {
            state.aiDiff = btn.dataset.aiDiff;
            savePrefs();
            playSound('select');
            document.querySelectorAll('.ai-diff-btn').forEach(function (b) {
              b.className = 'ai-diff-btn py-1.5 rounded-xl text-xs font-bold border cursor-pointer ' +
                (b.dataset.aiDiff === state.aiDiff ? 'border-[#4A3728] bg-[#FCE7A2] text-[#4A3728]' : 'border-[#D4C0A5] bg-white text-[#4A3728]');
            });
          });
        });

        // Close Modal Buttons
        document.querySelectorAll('[data-close-modal]').forEach(function (b) {
          b.addEventListener('click', function () {
            document.getElementById(b.dataset.closeModal).classList.add('hidden');
          });
        });

        // Theme, BGM, SFX
        function cycleTheme() {
          const i = (TIME_THEMES.indexOf(state.themeSetting) + 1) % TIME_THEMES.length;
          state.themeSetting = TIME_THEMES[i];
          savePrefs();
          applyTimeTheme(true);
          playSound('select');
          const resolved = getResolvedTheme();
          const label = state.themeSetting === 'auto'
            ? '자동 (' + THEME_LABELS[resolved] + ')'
            : THEME_LABELS[state.themeSetting];
          showToast('초원 테마: ' + label);
        }
        document.getElementById('btnLobbyTheme').addEventListener('click', cycleTheme);
        document.getElementById('btnGameTheme').addEventListener('click', cycleTheme);

        function toggleBgm() {
          state.bgmOn = !state.bgmOn;
          savePrefs();
          updateHeaderIcons();
          if (state.bgmOn) { unlockAudio(); startBGM(); showToast('오르골 BGM 켜짐'); }
          else { stopBGM(); showToast('오르골 BGM 꺼짐'); }
        }
        document.getElementById('btnLobbyBgm').addEventListener('click', toggleBgm);
        document.getElementById('btnGameBgm').addEventListener('click', toggleBgm);

        function toggleSound() {
          state.soundOn = !state.soundOn;
          savePrefs();
          updateHeaderIcons();
          if (state.soundOn) playSound('select');
        }
        document.getElementById('btnLobbySound').addEventListener('click', toggleSound);
        document.getElementById('btnGameSound').addEventListener('click', toggleSound);

        // Lobby Navigation
        document.getElementById('btnLobbyRules').addEventListener('click', function () { document.getElementById('modalRules').classList.remove('hidden'); });
        document.getElementById('btnOpenAI').addEventListener('click', function () { playSound('select'); document.getElementById('modalAI').classList.remove('hidden'); });
        document.getElementById('btnOpenLocal').addEventListener('click', function () { playSound('select'); document.getElementById('modalLocal').classList.remove('hidden'); });
        document.getElementById('btnOpenOnline').addEventListener('click', function () { playSound('select'); document.getElementById('modalOnline').classList.remove('hidden'); });
        document.getElementById('btnOpenPuzzle').addEventListener('click', function () { playSound('select'); renderPuzzleListModal(); document.getElementById('modalPuzzleList').classList.remove('hidden'); });

        // Start AI
        document.getElementById('btnStartAI').addEventListener('click', function () {
          savePrefs();
          state.targetWins = state.prefs.aiTarget;
          state.rules = Object.assign({}, state.prefs.aiRules);
          const p1 = state.prefs.aiP1;
          state.profiles[1] = { char: p1.char, color: p1.color, name: '나' };
          state.profiles[2] = { char: p1.char === 'duck' ? 'gobbler' : 'duck', color: p1.color === 'orange' ? 'teal' : 'orange', name: 'AI' };
          startMatch('ai', false, true);
        });

        // Start Local 2P
        document.getElementById('btnStartLocal').addEventListener('click', function () {
          savePrefs();
          state.targetWins = state.prefs.localTarget;
          state.rules = Object.assign({}, state.prefs.localRules);
          const p1 = state.prefs.localP1, p2 = state.prefs.localP2;
          state.profiles[1] = { char: p1.char, color: p1.color, name: '아래 (P1)' };
          state.profiles[2] = { char: p2.char, color: p2.color === p1.color ? (p1.color === 'orange' ? 'teal' : 'orange') : p2.color, name: '위 (P2)' };
          startMatch('local', false, true);
        });

        // Online Create Room
        document.getElementById('btnCreateRoom').addEventListener('click', function () {
          const code = generateRoomCode();
          state.online.roomCode = code;
          state.online.myRole = 1;
          state.targetWins = state.prefs.onlineTarget;
          state.rules = Object.assign({}, state.prefs.onlineRules);
          state.profiles[1] = { char: state.prefs.onlineMe.char, color: state.prefs.onlineMe.color, name: '나 (방장)' };
          document.getElementById('displayRoomCode').textContent = code;
          document.getElementById('inviteTextBox').value = buildInviteText(code);
          document.getElementById('onlineWaitBox').classList.remove('hidden');
          document.getElementById('onlineWaitStatus').textContent = '서버에 방을 여는 중...';

          loadPeerJS().then(function (PeerClass) {
            if (peerInstance) { try { peerInstance.destroy(); } catch (e) {} }
            peerInstance = new PeerClass('gobblet-ghibli-' + code);
            peerInstance.on('open', function () {
              document.getElementById('onlineWaitStatus').textContent = '친구의 입장을 기다리는 중...';
            });
            peerInstance.on('connection', function (conn) {
              peerConn = conn;
              setupPeerConnection(conn, 1);
            });
            peerInstance.on('error', function () {
              document.getElementById('onlineWaitStatus').textContent = '연결 오류! 방을 다시 만들어 주세요.';
            });
          }).catch(function () {
            document.getElementById('onlineWaitStatus').textContent = '네트워크 환경에서 온라인 연결을 불러오지 못했어요.';
          });
        });

        // Online Join Room
        document.getElementById('btnJoinRoom').addEventListener('click', function () {
          const code = document.getElementById('inputRoomCode').value.trim().toUpperCase();
          if (code.length !== 4) { showToast('4자리 방 코드를 입력해 주세요.'); return; }
          state.online.roomCode = code;
          state.online.myRole = 2;
          showToast(code + ' 방에 연결하는 중...');
          loadPeerJS().then(function (PeerClass) {
            if (peerInstance) { try { peerInstance.destroy(); } catch (e) {} }
            peerInstance = new PeerClass();
            peerInstance.on('open', function () {
              const conn = peerInstance.connect('gobblet-ghibli-' + code, { reliable: true });
              peerConn = conn;
              conn.on('open', function () {
                setupPeerConnection(conn, 2);
                conn.send({ type: 'hello', char: state.prefs.onlineMe.char, color: state.prefs.onlineMe.color });
              });
            });
            peerInstance.on('error', function () { showToast('방을 찾을 수 없어요. 코드를 확인해 주세요.'); });
          }).catch(function () { showToast('네트워크 연결을 확인해 주세요.'); });
        });

        // Invite Share Buttons
        document.getElementById('btnCopyInvite').addEventListener('click', function () {
          copyTextSafe(document.getElementById('inviteTextBox').value);
        });
        document.getElementById('btnSmsInvite').addEventListener('click', function () {
          const txt = encodeURIComponent(document.getElementById('inviteTextBox').value);
          const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
          window.location.href = 'sms:' + (isIOS ? '&' : '?') + 'body=' + txt;
        });
        document.getElementById('btnShareInvite').addEventListener('click', function () {
          const txt = document.getElementById('inviteTextBox').value;
          if (navigator.share) {
            navigator.share({ title: '가블리트 가블러즈', text: txt }).catch(function () { copyTextSafe(txt); });
          } else {
            copyTextSafe(txt);
          }
        });

        // Online Session Recovery
        const savedSess = getSavedOnlineSession();
        if (savedSess) {
          document.getElementById('recoveryBannerText').textContent = '진행 중이던 온라인 방(' + savedSess.code + ')이 있어요!';
          document.getElementById('onlineRecoveryBanner').classList.remove('hidden');
        }
        document.getElementById('btnDismissRecover').addEventListener('click', function () {
          clearOnlineSession();
          document.getElementById('onlineRecoveryBanner').classList.add('hidden');
        });
        document.getElementById('btnRecoverRoom').addEventListener('click', function () {
          const s = getSavedOnlineSession();
          if (!s) return;
          document.getElementById('onlineRecoveryBanner').classList.add('hidden');
          Object.assign(state, {
            mode: 'online', screen: 'game', profiles: s.profiles, targetWins: s.targetWins,
            rules: s.rules, roundNum: s.roundNum, p1Wins: s.p1Wins, p2Wins: s.p2Wins,
            draws: s.draws, firstPlayer: s.firstPlayer, turn: s.turn, board: s.board, reserves: s.reserves
          });
          state.online.roomCode = s.code;
          state.online.myRole = s.role;
          document.getElementById('lobbyScreen').classList.add('hidden');
          document.getElementById('gameScreen').classList.remove('hidden');
          renderGame();
          showToast(s.code + ' 방에 다시 연결하는 중...');
          loadPeerJS().then(function (PeerClass) {
            if (peerInstance) { try { peerInstance.destroy(); } catch (e) {} }
            if (s.role === 1) {
              peerInstance = new PeerClass('gobblet-ghibli-' + s.code);
              peerInstance.on('connection', function (conn) {
                peerConn = conn;
                setupPeerConnection(conn, 1);
                conn.on('open', function () { sendFullSyncSnapshot(); showToast('친구와 다시 연결되었어요!'); });
              });
            } else {
              peerInstance = new PeerClass();
              peerInstance.on('open', function () {
                const conn = peerInstance.connect('gobblet-ghibli-' + s.code, { reliable: true });
                peerConn = conn;
                setupPeerConnection(conn, 2);
                conn.on('open', function () { conn.send({ type: 'sync_request' }); showToast('방에 다시 연결되었어요!'); });
              });
            }
          }).catch(function () { showToast('네트워크 연결을 확인해 주세요.'); });
        });

        // Game Screen Controls
        document.getElementById('btnBackLobby').addEventListener('click', function () {
          clearWinningBeams();
          stopBlitzTimer();
          stopReplayAuto();
          state.screen = 'lobby'; syncViewModeClass();
          document.getElementById('gameScreen').classList.add('hidden');
          document.getElementById('lobbyScreen').classList.remove('hidden');
          closeAllModals();
        });
        document.getElementById('btnTogglePersp').addEventListener('click', function () {
          state.usePerspective = !state.usePerspective;
          document.getElementById('perspToggleLabel').textContent = state.usePerspective ? '원근 ON' : '원근 OFF';
          playSound('select');
          renderBoard();
        });
        document.getElementById('btnToggleRotate').addEventListener('click', function () {
          state.rotateOnTurn = !state.rotateOnTurn;
          document.getElementById('rotateToggleLabel').textContent = state.rotateOnTurn ? '회전 ON' : '회전 OFF';
          playSound('select');
          renderBoard();
        });

        // Emotes, Undo, Rematch
        document.getElementById('btnEmoteToggle').addEventListener('click', function () {
          document.getElementById('emotePicker').classList.toggle('hidden');
        });
        document.querySelectorAll('[data-emote]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const key = btn.dataset.emote;
            document.getElementById('emotePicker').classList.add('hidden');
            playSound('select');
            showEmoteBubble(key, false);
            if (state.mode === 'online') sendOnlinePacket({ type: 'emote', key: key });
          });
        });
        document.getElementById('btnUndo').addEventListener('click', handleUndoClick);
        document.getElementById('btnUndoAccept').addEventListener('click', function () {
          document.getElementById('modalUndoRequest').classList.add('hidden');
          state.blitzPaused = false;
          sendOnlinePacket({ type: 'undo_res', accepted: true });
          performUndo(1);
        });
        document.getElementById('btnUndoDecline').addEventListener('click', function () {
          document.getElementById('modalUndoRequest').classList.add('hidden');
          state.blitzPaused = false;
          sendOnlinePacket({ type: 'undo_res', accepted: false });
        });
        document.getElementById('btnRematchBar').addEventListener('click', function () {
          if (state.mode === 'puzzle') { startPuzzle(state.currentPuzzleId); return; }
          const grand = isGrandChampion();
          if (state.mode === 'online') sendOnlinePacket({ type: grand ? 'newMatch' : 'nextRound' });
          startMatch(state.mode, !grand, grand);
        });

        // Puzzle HUD Buttons
        document.getElementById('btnPuzzleHint').addEventListener('click', function () {
          const pz = PUZZLES.find(function (p) { return p.id === state.currentPuzzleId; });
          if (pz) { playSound('select'); showToast(pz.hint); }
        });
        document.getElementById('btnPuzzleReset').addEventListener('click', function () {
          playSound('undo');
          startPuzzle(state.currentPuzzleId);
        });
        document.getElementById('btnPuzzleList').addEventListener('click', function () {
          renderPuzzleListModal();
          document.getElementById('modalPuzzleList').classList.remove('hidden');
        });

        // Result & Replay Controls
        document.getElementById('btnStartReplay').addEventListener('click', startReplayMode);
        document.getElementById('btnReplayPrev').addEventListener('click', function () { stopReplayAuto(); applyReplayStep(state.replay.idx - 1); });
        document.getElementById('btnReplayNext').addEventListener('click', function () { stopReplayAuto(); applyReplayStep(state.replay.idx + 1); });
        document.getElementById('btnReplayPlay').addEventListener('click', function () {
          if (state.replay.timer) { stopReplayAuto(); return; }
          if (state.replay.idx >= state.replay.snapshots.length - 1) applyReplayStep(0);
          state.replay.timer = setInterval(function () {
            if (state.replay.idx >= state.replay.snapshots.length - 1) { stopReplayAuto(); return; }
            applyReplayStep(state.replay.idx + 1);
          }, 850);
        });
        document.getElementById('btnReplayExit').addEventListener('click', exitReplayMode);
        document.getElementById('replaySlider').addEventListener('input', function (e) {
          stopReplayAuto();
          applyReplayStep(Number(e.target.value));
        });

        document.getElementById('btnResultLobby').addEventListener('click', function () {
          clearWinningBeams();
          stopBlitzTimer();
          stopReplayAuto();
          state.screen = 'lobby'; syncViewModeClass();
          document.getElementById('gameScreen').classList.add('hidden');
          document.getElementById('lobbyScreen').classList.remove('hidden');
          closeAllModals();
        });
        document.getElementById('btnResultPrimary').addEventListener('click', function () {
          if (state.mode === 'puzzle') {
            if (state.currentPuzzleId < PUZZLES.length) startPuzzle(state.currentPuzzleId + 1);
            else { closeAllModals(); renderPuzzleListModal(); document.getElementById('modalPuzzleList').classList.remove('hidden'); }
            return;
          }
          const grand = isGrandChampion();
          if (state.mode === 'online') sendOnlinePacket({ type: grand ? 'newMatch' : 'nextRound' });
          startMatch(state.mode, !grand, grand);
        });

        // Auto-open room if ?room=XXXX in URL
        try {
          const params = new URLSearchParams(location.search);
          const roomParam = params.get('room');
          if (roomParam && roomParam.length === 4) {
            document.getElementById('inputRoomCode').value = roomParam.toUpperCase();
            document.getElementById('modalOnline').classList.remove('hidden');
          }
        } catch (e) {}

        // Auto-update meadow theme as real-world time changes
        function checkAutoTheme() {
          if (state.themeSetting === 'auto' && getResolvedTheme() !== state.appliedTheme) {
            applyTimeTheme(false);
          }
        }
        setInterval(checkAutoTheme, 60000);
        document.addEventListener('visibilitychange', function () {
          if (!document.hidden) checkAutoTheme();
        });

        // Occasional Tummy Rumble on covered pieces
        setInterval(function () {
          if (state.screen !== 'game' || state.winner || state.replay.active) return;
          const covered = [];
          for (let i = 0; i < 9; i++) if (state.board[i].length > 1) covered.push(i);
          if (covered.length > 0 && Math.random() < 0.35) {
            const idx = covered[Math.floor(Math.random() * covered.length)];
            spawnFloatText('꼬르륵~', idx, '#6E5C49');
          }
        }, 6500);
      }

      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
      else init();
    })();