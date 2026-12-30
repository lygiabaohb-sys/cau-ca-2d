(() => {
  'use strict';

  const SAVE_KEY = 'can_thu_mien_que_mobile_v3';
  const canvas = document.getElementById('fishing-canvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;   // 430
  const H = canvas.height;  // 860
  const WATER_Y = 246;

  // --- Rich Multi-Color SVG Icon Library ---
  const ICONS = {
    coin: `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="10" fill="#f59e0b" stroke="#fef08a" stroke-width="1.6"/><circle cx="12" cy="12" r="7" fill="#ffd859"/><path d="M12 7v10M9.5 9.5c0-1.1 1.1-1.8 2.5-1.8s2.5.7 2.5 1.8c0 2.2-5 1.4-5 3.6 0 1.1 1.1 1.8 2.5 1.8s2.5-.7 2.5-1.8" stroke="#b45309" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>`,
    soundOn: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M4 9.5h4l5-4.5v14l-5-4.5H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z" fill="#5ce1ff"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="#b3f4ff" stroke-width="2" stroke-linecap="round"/></svg>`,
    soundOff: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M4 9.5h4l5-4.5v14l-5-4.5H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z" fill="#64748b"/><path d="M16.5 9.5l5 5m0-5l-5 5" stroke="#ff6b6b" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="5.5" fill="#ffd859"/><g stroke="#fef08a" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/></g></svg>`,
    sunset: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M5 15a7 7 0 0 1 14 0Z" fill="#fb923c"/><path d="M2 16h20" stroke="#fde047" stroke-width="2" stroke-linecap="round"/><path d="M5 19.5h14" stroke="#f472b6" stroke-width="2" stroke-linecap="round"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" fill="#93c5fd" stroke="#e0f2fe" stroke-width="1.4"/><circle cx="17" cy="6" r="1.2" fill="#fef08a"/></svg>`,
    island: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M3 18c4-3 14-3 18 0" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M7 17c2-4 8-4 10 0Z" fill="#fbbf24"/><path d="M12 15V8" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/><path d="M12 8c-3-2-5 0-6 2M12 8c3-2 5 0 6 2M12 8c-1-3 2-4 4-3" stroke="#4ade80" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`,
    wind: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M3 9h12a2.5 2.5 0 1 0-2.5-2.5M3 13h15a2.5 2.5 0 1 1-2.5 2.5M3 17h8" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    rain: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M6.5 14h11a3.5 3.5 0 0 0 .5-6.95A5 5 0 0 0 8.2 5.8 4 4 0 0 0 6.5 14Z" fill="#94a3b8"/><path d="M8 17l-1.5 3M13 17l-1.5 3M18 17l-1.5 3" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/></svg>`,
    storm: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M6 13h12a3.5 3.5 0 0 0 .4-6.95A5 5 0 0 0 8.2 5.2 4 4 0 0 0 6 13Z" fill="#64748b"/><path d="M13 12l-3 5h3l-2 5 6-7h-3l2-3Z" fill="#fde047"/></svg>`,
    abyss: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><circle cx="12" cy="12" r="9" fill="#1e1b4b" stroke="#22d3ee" stroke-width="1.6"/><path d="M6 14c2-4 10-4 12 0" stroke="#c084fc" stroke-width="2" stroke-linecap="round"/><circle cx="9.5" cy="10" r="1.4" fill="#22d3ee"/><circle cx="14.5" cy="10" r="1.4" fill="#22d3ee"/></svg>`,
    rod: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M4 20L16 5c2.2-2.2 4.5-.5 4.5 2v6.5" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/><path d="M20.5 13.5v3.5a2 2 0 0 1-4 0v-1" stroke="#7ce8ff" stroke-width="1.8" stroke-linecap="round"/><circle cx="8.5" cy="14.5" r="2.2" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.2"/></svg>`,
    worm: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M5 17c1.5-3 4.5-3 6 0s4.5 3 6 0c1-2 2.5-3.5 3-6" stroke="#fb7185" stroke-width="3.6" stroke-linecap="round"/><circle cx="19.5" cy="10.5" r="1.2" fill="#fff"/></svg>`,
    shrimp: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M18 14c0 3.5-3 6-6.5 6S6 17.5 6 14c0-4 3-7 7.5-7 2 0 4 .8 4.5 2.5" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/><circle cx="15.5" cy="8.5" r="1.3" fill="#1e293b"/></svg>`,
    goldenBait: `<svg viewBox="0 0 24 24" width="100%" height="100%"><polygon points="12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9" fill="#ffd859" stroke="#fef9c3" stroke-width="1.4"/><circle cx="12" cy="12" r="3" fill="#fff"/></svg>`,
    boat: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M3 15h18l-2.5 4.5h-13L3 15Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.3"/><path d="M8 15v-4h6l2 4" fill="#38bdf8"/><path d="M11 11V6l5 3-5 2Z" fill="#fb7185"/></svg>`,
    hat: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M3 16c4-2 14-2 18 0" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/><path d="M6 15l6-8 6 8Z" fill="#fbbf24" stroke="#92400e" stroke-width="1.3"/></svg>`,
    outfit: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M8 4l4 2 4-2 4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.3"/></svg>`,
    acc: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><circle cx="12" cy="12" r="8" fill="#1e293b" stroke="#ffd859" stroke-width="1.8"/><polygon points="12,6 14,12 12,18 10,12" fill="#ef4444"/><circle cx="12" cy="12" r="1.5" fill="#fff"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 2.5c2 3.5 6 5.5 6 10.5a6 6 0 1 1-12 0c0-2.8 1.5-5 3-6.5-.2 2 .8 3 1.8 3.2-.6-2.4.2-5 1.2-7.2Z" fill="#fb923c"/><path d="M12 10.5c1.2 1.8 2.8 2.8 2.8 5a2.8 2.8 0 1 1-5.6 0c0-1.6 1-3 2.8-5Z" fill="#fef08a"/></svg>`,
    left: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M15 5l-7 7 7 7" stroke="#eaf6ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    right: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M9 5l7 7-7 7" stroke="#eaf6ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    hook: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><circle cx="15" cy="5" r="2.2" stroke="#241300" stroke-width="2.2"/><path d="M15 7.5v8a4.5 4.5 0 0 1-9 0v-2l2.5 1.5" stroke="#241300" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    pullUp: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M12 19V5M6 11l6-6 6 6" stroke="#052611" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    reelBack: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M4 12a8 8 0 1 1 2.3 5.7M4 12V7m0 5h5" stroke="#7ce8ff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    basket: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M5 10h14l-1.5 9.5a2 2 0 0 1-2 1.5h-7a2 2 0 0 1-2-1.5L5 10Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.5"/><path d="M8 10l4-6 4 6" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    shop: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M3 9l2-5h14l2 5H3Z" fill="#fb7185"/><path d="M5 9v10a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V9" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.4"/><rect x="9.5" y="13.5" width="5" height="7" rx="1" fill="#fde047"/></svg>`,
    dex: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><rect x="4" y="3.5" width="15" height="17" rx="2.5" fill="#60a5fa" stroke="#dbeafe" stroke-width="1.5"/><path d="M8 3.5v17" stroke="#1d4ed8" stroke-width="2"/><circle cx="13.5" cy="11" r="2.6" fill="#ffd859"/></svg>`,
    map: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M3.5 6.5l5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2v-13Z" fill="#4ade80" stroke="#dcfce7" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 4.5v13M15 6.5v13" stroke="#15803d" stroke-width="1.5"/></svg>`,
    crown: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M3 18L4.5 7l4.5 4.5L12 5l3 6.5L19.5 7 21 18H3Z" fill="#ffd859" stroke="#92400e" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="14" r="1.7" fill="#ef4444"/><circle cx="7.5" cy="14.5" r="1.3" fill="#38bdf8"/><circle cx="16.5" cy="14.5" r="1.3" fill="#38bdf8"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="#e2f1ff" stroke-width="2.5" stroke-linecap="round"/></svg>`
  };

  // DOM
  const phoneShell = document.getElementById('phone-shell');
  const spotIcoEl = document.getElementById('spot-ico');
  const spotLabel = document.getElementById('spot-label');
  const spotBonus = document.getElementById('spot-bonus');
  const goldVal = document.getElementById('gold-val');
  const rodVal = document.getElementById('rod-val');
  const baitVal = document.getElementById('bait-val');
  const weatherIco = document.getElementById('weather-ico');
  const weatherVal = document.getElementById('weather-val');
  const streakVal = document.getElementById('streak-val');
  const basketBadge = document.getElementById('basket-badge');
  const dexBadge = document.getElementById('dex-badge');
  const quickBaitIco = document.getElementById('quick-bait-ico');
  const quickBaitBadge = document.getElementById('quick-bait-badge');
  const btnSound = document.getElementById('btn-sound');
  const btnMainAction = document.getElementById('btn-main-action');
  const mainActionIco = document.getElementById('main-action-ico');
  const mainActionLbl = document.getElementById('main-action-lbl');
  const chargeRingFg = document.getElementById('charge-ring-fg');
  const statusPill = document.getElementById('status-pill');
  const bossBanner = document.getElementById('boss-banner');
  const bossCrownIco = document.getElementById('boss-crown-ico');
  const bossNameEl = document.getElementById('boss-name');
  const bossTimerFill = document.getElementById('boss-timer-fill');
  const catchOverlay = document.getElementById('catch-overlay');
  const catchImg = document.getElementById('catch-img');
  const catchRarity = document.getElementById('catch-rarity');
  const catchName = document.getElementById('catch-name');
  const catchMeta = document.getElementById('catch-meta');
  const catchRecord = document.getElementById('catch-record');
  const catchCloseBtn = document.getElementById('catch-close-btn');
  const sheetBackdrop = document.getElementById('sheet-backdrop');
  const sheetIco = document.getElementById('sheet-ico');
  const sheetTitle = document.getElementById('sheet-title');
  const sheetBody = document.getElementById('sheet-body');
  const sheetClose = document.getElementById('sheet-close');

  // Inject static SVG icons
  document.getElementById('coin-ico').innerHTML = ICONS.coin;
  document.getElementById('rod-ico').innerHTML = ICONS.rod;
  document.getElementById('streak-ico').innerHTML = ICONS.flame;
  document.getElementById('btn-left').innerHTML = ICONS.left;
  document.getElementById('btn-right').innerHTML = ICONS.right;
  document.getElementById('quick-reel-ico').innerHTML = ICONS.reelBack;
  document.getElementById('dock-basket-ico').innerHTML = ICONS.basket;
  document.getElementById('dock-shop-ico').innerHTML = ICONS.shop;
  document.getElementById('dock-dex-ico').innerHTML = ICONS.dex;
  document.getElementById('dock-map-ico').innerHTML = ICONS.map;
  if (bossCrownIco) bossCrownIco.innerHTML = ICONS.crown;
  sheetClose.innerHTML = ICONS.close;
  catchCloseBtn.innerHTML = ICONS.close;

  // --- Data Tables ---
  const RARITY_STYLE = {
    common:    { label: 'Thường',      bg: '#475569', color: '#f8fafc' },
    rare:      { label: 'Hiếm',        bg: '#0284c7', color: '#f0f9ff' },
    epic:      { label: 'Sử Thi',      bg: '#9333ea', color: '#faf5ff' },
    legendary: { label: 'Huyền Thoại', bg: '#f59e0b', color: '#1c1000' },
    mythic:    { label: 'Thần Thoại',  bg: '#06b6d4', color: '#041b24' }
  };

  // 12 Fish Species (scaling from village perch up to deep-ocean Leviathan!)
  const FISH_DB = [
    { id: 'perch',      name: 'Cá Rô Đồng',         rarity: 'common',    price: 30,   minMap: 0, minDepth: 295, maxDepth: 430, speed: 36, difficulty: 0.65, minKg: 0.3,  maxKg: 1.2,  scale: 1.25 },
    { id: 'carp',       name: 'Cá Chép Vàng',       rarity: 'common',    price: 65,   minMap: 0, minDepth: 325, maxDepth: 495, speed: 44, difficulty: 0.85, minKg: 0.8,  maxKg: 3.0,  scale: 1.4  },
    { id: 'clownfish',  name: 'Cá Hề Rạn Đá',       rarity: 'rare',      price: 110,  minMap: 0, minDepth: 365, maxDepth: 545, speed: 54, difficulty: 1.05, minKg: 0.2,  maxKg: 0.9,  scale: 1.35 },
    { id: 'puffer',     name: 'Cá Nóc Gai',         rarity: 'rare',      price: 145,  minMap: 1, minDepth: 400, maxDepth: 600, speed: 42, difficulty: 1.2,  minKg: 0.8,  maxKg: 3.2,  scale: 1.5  },
    { id: 'tuna',       name: 'Cá Ngừ Đại Dương',   rarity: 'epic',      price: 250,  minMap: 1, minDepth: 465, maxDepth: 660, speed: 74, difficulty: 1.5,  minKg: 6.0,  maxKg: 24.0, scale: 1.8  },
    { id: 'shark',      name: 'Cá Mập Xanh',        rarity: 'epic',      price: 400,  minMap: 2, minDepth: 505, maxDepth: 705, speed: 86, difficulty: 1.8,  minKg: 14.0, maxKg: 55.0, scale: 1.95 },
    { id: 'marlin',     name: 'Cá Kiếm Đại Dương',  rarity: 'epic',      price: 520,  minMap: 3, minDepth: 470, maxDepth: 695, speed: 98, difficulty: 2.0,  minKg: 18.0, maxKg: 70.0, scale: 2.1  },
    { id: 'octopus',    name: 'Bạch Tuộc Khổng Lồ', rarity: 'epic',      price: 610,  minMap: 3, minDepth: 550, maxDepth: 740, speed: 66, difficulty: 2.1,  minKg: 16.0, maxKg: 62.0, scale: 2.15 },
    { id: 'dragonfish', name: 'Cá Rồng Hoàng Kim',  rarity: 'legendary', price: 820,  minMap: 2, minDepth: 575, maxDepth: 745, speed: 92, difficulty: 2.2,  minKg: 10.0, maxKg: 35.0, scale: 2.05 },
    { id: 'whale',      name: 'Cá Voi Sát Thủ',     rarity: 'legendary', price: 1250, minMap: 4, minDepth: 560, maxDepth: 750, speed: 90, difficulty: 2.55, minKg: 85.0, maxKg: 260.0, scale: 2.55 },
    { id: 'leviathan',  name: 'Thủy Quái Biển Sâu', rarity: 'mythic',    price: 2200, minMap: 5, minDepth: 610, maxDepth: 755, speed: 106, difficulty: 2.95, minKg: 140.0, maxKg: 480.0, scale: 2.75 },
    { id: 'chest',      name: 'Rương Kho Báu',      rarity: 'legendary', price: 380,  minMap: 0, minDepth: 620, maxDepth: 748, speed: 14, difficulty: 1.05, minKg: 6.0,  maxKg: 15.0, scale: 1.6  }
  ];
  const FISH_MAP = Object.fromEntries(FISH_DB.map(f => [f.id, f]));

  // 6 Progressive Maps from Village Pond out to the Abyssal Ocean!
  const SPOTS = [
    {
      id: 'village', idx: 0, name: 'Hồ Làng Quê', icon: 'sun', rareBonus: 1.0, sizeMult: 1.0, diffMult: 1.0,
      weatherPool: ['clear', 'clear', 'windy', 'rain'],
      skyTop: '#3b9eff', skyMid: '#8ad4ff', skyBot: '#dcf4ff',
      hillBack: '#5ca878', hillFront: '#3c8c50',
      waterTop: '#2491d6', waterMid: '#124e82', waterBot: '#071f38',
      sunColor: '#fff4a3', reflectColor: 'rgba(255, 244, 163, 0.35)'
    },
    {
      id: 'sunset', idx: 1, name: 'Sông Hoàng Hôn', icon: 'sunset', rareBonus: 1.35, sizeMult: 1.2, diffMult: 1.15,
      weatherPool: ['clear', 'windy', 'windy', 'rain'],
      skyTop: '#4c266e', skyMid: '#d95b72', skyBot: '#ffbe76',
      hillBack: '#6b3b60', hillFront: '#472540',
      waterTop: '#306196', waterMid: '#18345e', waterBot: '#081529',
      sunColor: '#ffae52', reflectColor: 'rgba(255, 174, 82, 0.38)'
    },
    {
      id: 'night', idx: 2, name: 'Vịnh Biển Đêm', icon: 'moon', rareBonus: 1.75, sizeMult: 1.4, diffMult: 1.3,
      weatherPool: ['clear', 'windy', 'rain', 'storm'],
      skyTop: '#061024', skyMid: '#0f2447', skyBot: '#1d4070',
      hillBack: '#10243d', hillFront: '#09182b',
      waterTop: '#133e6b', waterMid: '#0a2342', waterBot: '#030d1c',
      sunColor: '#dbeafe', reflectColor: 'rgba(186, 230, 253, 0.28)'
    },
    {
      id: 'coral', idx: 3, name: 'Đảo San Hô', icon: 'island', rareBonus: 2.2, sizeMult: 1.65, diffMult: 1.5,
      weatherPool: ['clear', 'windy', 'rain', 'clear'],
      skyTop: '#0ea5e9', skyMid: '#38bdf8', skyBot: '#bae6fd',
      hillBack: '#0d9488', hillFront: '#0f766e',
      waterTop: '#06b6d4', waterMid: '#0369a1', waterBot: '#082f49',
      sunColor: '#fef08a', reflectColor: 'rgba(254, 240, 138, 0.42)'
    },
    {
      id: 'storm', idx: 4, name: 'Biển Khơi Bão Tố', icon: 'storm', rareBonus: 2.8, sizeMult: 2.0, diffMult: 1.8,
      weatherPool: ['storm', 'storm', 'rain', 'windy'],
      skyTop: '#0f172a', skyMid: '#1e293b', skyBot: '#334155',
      hillBack: '#1e293b', hillFront: '#0f172a',
      waterTop: '#1e3a5f', waterMid: '#0f2540', waterBot: '#040d1a',
      sunColor: '#94a3b8', reflectColor: 'rgba(148, 163, 184, 0.22)'
    },
    {
      id: 'abyss', idx: 5, name: 'Vực Thẳm Đại Dương', icon: 'abyss', rareBonus: 3.6, sizeMult: 2.4, diffMult: 2.15,
      weatherPool: ['storm', 'windy', 'storm', 'rain'],
      skyTop: '#050414', skyMid: '#1e1042', skyBot: '#0f3460',
      hillBack: '#161036', hillFront: '#09071c',
      waterTop: '#0e2a4f', waterMid: '#07142e', waterBot: '#02050d',
      sunColor: '#67e8f9', reflectColor: 'rgba(103, 232, 249, 0.28)'
    }
  ];

  // Global Difficulty Multiplier (x2 harder!)
  const GAME_DIFFICULTY = 2.0;

  // Unique Map Bosses (spawning occasionally on each map; small fish flee to yield bait!)
  const MAP_BOSSES = {
    village: {
      id: 'boss_village', fishId: 'carp', name: 'Cá Chép Hóa Rồng',
      title: 'Thủ Lĩnh Hồ Làng', aura: '#f59e0b', glow: '#fde047',
      kgMin: 12.5, kgMax: 19.8, scale: 2.35, depth: 425,
      diffMult: 1.35, priceMult: 4.5, stayDuration: 42
    },
    sunset: {
      id: 'boss_sunset', fishId: 'tuna', name: 'Ngừ Vương Hoàng Hôn',
      title: 'Bá Chủ Sông Chiều', aura: '#fb7185', glow: '#fb923c',
      kgMin: 48.0, kgMax: 74.0, scale: 2.65, depth: 510,
      diffMult: 1.35, priceMult: 4.2, stayDuration: 42
    },
    night: {
      id: 'boss_night', fishId: 'shark', name: 'Hắc Sa Vịnh Đêm',
      title: 'Sát Thủ Ánh Trăng', aura: '#a855f7', glow: '#f43f5e',
      kgMin: 95.0, kgMax: 145.0, scale: 2.85, depth: 565,
      diffMult: 1.35, priceMult: 4.0, stayDuration: 44
    },
    coral: {
      id: 'boss_coral', fishId: 'octopus', name: 'Kraken San Hô',
      title: 'Chúa Tể Rạn Đá', aura: '#ec4899', glow: '#22d3ee',
      kgMin: 115.0, kgMax: 175.0, scale: 2.95, depth: 595,
      diffMult: 1.35, priceMult: 4.0, stayDuration: 44
    },
    storm: {
      id: 'boss_storm', fishId: 'whale', name: 'Hải Vương Bão Tố',
      title: 'Ác Mộng Biển Khơi', aura: '#38bdf8', glow: '#fde047',
      kgMin: 340.0, kgMax: 510.0, scale: 3.25, depth: 635,
      diffMult: 1.3, priceMult: 3.8, stayDuration: 46
    },
    abyss: {
      id: 'boss_abyss', fishId: 'leviathan', name: 'Long Vương Vực Thẳm',
      title: 'Cổ Thần Long Cung', aura: '#22d3ee', glow: '#ffd859',
      kgMin: 680.0, kgMax: 990.0, scale: 3.45, depth: 675,
      diffMult: 1.25, priceMult: 4.0, stayDuration: 48
    }
  };

  // Dynamic Weather Definitions
  const WEATHERS = {
    clear: { id: 'clear', name: 'Nắng đẹp', icon: 'sun',   wind: 0.25, waveAmp: 2.6, rainCount: 0,   storm: false, rareMult: 1.0 },
    windy: { id: 'windy', name: 'Gió lớn',  icon: 'wind',  wind: 1.0,  waveAmp: 5.5, rainCount: 0,   storm: false, rareMult: 1.15 },
    rain:  { id: 'rain',  name: 'Mưa rào',  icon: 'rain',  wind: 0.85, waveAmp: 6.5, rainCount: 65,  storm: false, rareMult: 1.3 },
    storm: { id: 'storm', name: 'Bão tố',   icon: 'storm', wind: 1.75, waveAmp: 10.5, rainCount: 120, storm: true,  rareMult: 1.65 }
  };

  // Shop Equipment Catalogs
  const RODS = [
    { id: 0, name: 'Cần Tre',       cost: 0,    maxDepth: 520, barHeight: 74, fillRate: 34, color: '#d4a359', desc: 'Thả sâu 520m, phù hợp ao hồ.' },
    { id: 1, name: 'Cần Gỗ Sồi',    cost: 180,  maxDepth: 620, barHeight: 84, fillRate: 40, color: '#a16207', desc: 'Thả sâu 620m, tăng khung kéo.' },
    { id: 2, name: 'Cần Carbon',    cost: 480,  maxDepth: 705, barHeight: 96, fillRate: 48, color: '#38bdf8', desc: 'Thả sâu 705m, chuyên săn cá Sử Thi.' },
    { id: 3, name: 'Cần Vàng Thần', cost: 1100, maxDepth: 758, barHeight: 112, fillRate: 58, color: '#ffd859', desc: 'Chạm đáy Vực Thẳm, khắc tinh Thủy Quái!' }
  ];

  const BAITS = [
    { id: 'worm',   name: 'Giun',     icon: 'worm',       cost: 0,  qty: 0, rareBoost: 1.0, desc: 'Mồi giun miễn phí, vô hạn.' },
    { id: 'shrimp', name: 'Tôm Tươi', icon: 'shrimp',     cost: 25, qty: 5, rareBoost: 1.8, desc: 'Tăng tỉ lệ cá Hiếm & Sử Thi (+5 mồi).' },
    { id: 'golden', name: 'Mồi Vàng', icon: 'goldenBait', cost: 65, qty: 5, rareBoost: 3.2, desc: 'Thu hút cá Huyền Thoại & Thần Thoại (+5 mồi).' }
  ];

  const BOATS = [
    { id: 0, name: 'Thuyền Gỗ Nhỏ',     cost: 0,    speed: 132, waveResist: 0.0,  sizeBonus: 1.0,  rareBonus: 1.0,  desc: 'Thuyền mộc truyền thống.' },
    { id: 1, name: 'Xuồng Máy',         cost: 300,  speed: 175, waveResist: 0.35, sizeBonus: 1.08, rareBonus: 1.1,  desc: 'Tốc độ +30%, giảm lắc khi gió lớn.' },
    { id: 2, name: 'Tàu Đánh Cá',       cost: 750,  speed: 165, waveResist: 0.65, sizeBonus: 1.18, rareBonus: 1.22, desc: 'Khoang lái đèn pha, cá lớn +18%, chịu sóng tốt.' },
    { id: 3, name: 'Du Thuyền Hoàng Gia', cost: 1800, speed: 205, waveResist: 0.9,  sizeBonus: 1.3,  rareBonus: 1.4,  desc: 'Siêu ổn định trong bão, tăng mạnh cá khủng!' }
  ];

  const HATS = [
    { id: 0, name: 'Nón Lá Quê',       cost: 0,   castBonus: 0,  fillBonus: 0,  priceMult: 1.0, desc: 'Nón lá mộc mạc Việt Nam.' },
    { id: 1, name: 'Mũ Lưỡi Trai Đỏ',  cost: 120, castBonus: 35, fillBonus: 0,  priceMult: 1.0, desc: 'Ném cần xa hơn +35m.' },
    { id: 2, name: 'Mũ Thuyền Trưởng', cost: 380, castBonus: 20, fillBonus: 7,  priceMult: 1.08, desc: 'Tốc độ kéo cá +7, giá bán +8%.' },
    { id: 3, name: 'Vương Miện Hải Vương', cost: 950, castBonus: 40, fillBonus: 10, priceMult: 1.22, desc: 'Tăng +22% giá bán mọi loài cá!' }
  ];

  const OUTFITS = [
    { id: 0, name: 'Áo Xanh Làng Quê',  cost: 0,    color: '#3b82d6', barBonus: 0,  rareBonus: 1.0,  desc: 'Trang phục cần thủ giản dị.' },
    { id: 1, name: 'Áo Phao Cam',       cost: 160,  color: '#f97316', barBonus: 6,  rareBonus: 1.05, desc: 'An toàn biển khơi, khung kéo +6px.' },
    { id: 2, name: 'Áo Khoác Thủy Thủ', cost: 450,  color: '#1e3a8a', barBonus: 12, rareBonus: 1.12, desc: 'Khung kéo +12px, cá hiếm +12%.' },
    { id: 3, name: 'Áo Hải Tặc Hoàng Kim', cost: 1100, color: '#eab308', barBonus: 16, rareBonus: 1.28, desc: 'Khung kéo +16px, cá hiếm +28%!' }
  ];

  const ACCESSORIES = [
    { id: 'sunglasses', name: 'Kính Râm Biển',    cost: 220, desc: 'Đeo kính cực ngầu, tăng +10% giá bán cá.' },
    { id: 'compass',    name: 'La Bàn Cổ',        cost: 520, desc: 'Tăng +30% tỉ lệ gặp Kho Báu & Huyền Thoại.' },
    { id: 'deeplamp',   name: 'Đèn Pin Biển Sâu', cost: 780, desc: 'Lưỡi câu phát sáng, tăng tầm hút cá sâu +45%.' }
  ];

  // --- Procedural Audio & Scene-Matched Ambient Soundscape ---
  let audioCtx = null;
  let soundOn = true;

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function beep(type, f1, f2, dur, vol = 0.07) {
    if (!soundOn) return;
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(25, f2), now + dur);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  // Noise buffer cache for realistic rain, wind, thunder, waves & cicadas
  const noiseBuffers = { white: null, pink: null, brown: null };

  function getNoiseBuffer(kind) {
    const ac = ensureAudio();
    if (!ac) return null;
    if (noiseBuffers[kind]) return noiseBuffers[kind];
    const sr = ac.sampleRate;
    const secs = kind === 'white' ? 3 : 4;
    const len = sr * secs;
    const buf = ac.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    if (kind === 'white') {
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    } else if (kind === 'pink') {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11));
        b6 = w * 0.115926;
      }
    } else {
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.024 * w) / 1.024;
        data[i] = Math.max(-1, Math.min(1, last * 3.4));
      }
    }
    noiseBuffers[kind] = buf;
    return buf;
  }

  // Realistic multi-layered thunder & lightning strike
  function playRealisticThunder(intensity = 1.0) {
    if (!soundOn) return;
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const whiteBuf = getNoiseBuffer('white');
    const brownBuf = getNoiseBuffer('brown');
    if (!whiteBuf || !brownBuf) return;

    // 1. Sharp close lightning crackle (only on strong strikes)
    if (intensity >= 0.65) {
      const crackSrc = ac.createBufferSource();
      crackSrc.buffer = whiteBuf;
      const crackHp = ac.createBiquadFilter();
      crackHp.type = 'bandpass';
      crackHp.frequency.setValueAtTime(1750, now);
      crackHp.Q.value = 0.7;
      const crackGain = ac.createGain();
      crackGain.gain.setValueAtTime(0.001, now);
      crackGain.gain.linearRampToValueAtTime(0.19 * intensity, now + 0.015);
      crackGain.gain.exponentialRampToValueAtTime(0.04 * intensity, now + 0.08);
      crackGain.gain.linearRampToValueAtTime(0.13 * intensity, now + 0.11);
      crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      crackSrc.connect(crackHp);
      crackHp.connect(crackGain);
      crackGain.connect(ac.destination);
      crackSrc.start(now, Math.random() * 1.5, 0.32);
    }

    // 2. Deep rolling thunder rumble with sky echoes
    const dur = 2.4 + Math.random() * 1.2;
    const rumbleSrc = ac.createBufferSource();
    rumbleSrc.buffer = brownBuf;
    rumbleSrc.loop = true;
    const rumbleLp = ac.createBiquadFilter();
    rumbleLp.type = 'lowpass';
    rumbleLp.frequency.setValueAtTime(210 * intensity + 60, now + 0.04);
    rumbleLp.frequency.exponentialRampToValueAtTime(52, now + dur);

    const rumbleGain = ac.createGain();
    rumbleGain.gain.setValueAtTime(0.001, now);
    rumbleGain.gain.linearRampToValueAtTime(0.32 * intensity, now + 0.14);
    rumbleGain.gain.linearRampToValueAtTime(0.16 * intensity, now + 0.55);
    rumbleGain.gain.linearRampToValueAtTime(0.24 * intensity, now + 0.92);
    rumbleGain.gain.linearRampToValueAtTime(0.09 * intensity, now + 1.55);
    rumbleGain.gain.linearRampToValueAtTime(0.13 * intensity, now + 1.85);
    rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    rumbleSrc.connect(rumbleLp);
    rumbleLp.connect(rumbleGain);
    rumbleGain.connect(ac.destination);
    rumbleSrc.start(now, Math.random() * 2, dur + 0.05);

    // 3. Sub-bass shockwave thump
    const sub = ac.createOscillator();
    const subG = ac.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(72, now + 0.03);
    sub.frequency.exponentialRampToValueAtTime(26, now + 0.85);
    subG.gain.setValueAtTime(0.16 * intensity, now + 0.03);
    subG.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    sub.connect(subG);
    subG.connect(ac.destination);
    sub.start(now + 0.03);
    sub.stop(now + 0.92);

    if (intensity >= 0.7) haptic([40, 35, 25]);
  }

  // Night frog croak ("ộp... ộp!" resonant formant chorus)
  function playFrogCroak(distant = false) {
    if (!soundOn) return;
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const count = Math.random() < 0.55 ? 2 : (Math.random() < 0.75 ? 3 : 1);
    const baseF = 118 + Math.random() * 52;
    const volScale = distant ? 0.5 : 1.0;

    for (let i = 0; i < count; i++) {
      const t = now + i * (0.24 + Math.random() * 0.09);
      const dur = 0.17 + Math.random() * 0.06;
      const osc = ac.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(baseF, t);
      osc.frequency.exponentialRampToValueAtTime(baseF * 1.48, t + dur * 0.45);
      osc.frequency.exponentialRampToValueAtTime(baseF * 0.92, t + dur);

      const bp = ac.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 5.2;
      bp.frequency.setValueAtTime(340, t);
      bp.frequency.exponentialRampToValueAtTime(780, t + dur * 0.42);
      bp.frequency.exponentialRampToValueAtTime(360, t + dur);

      // Throat flutter amplitude modulation (~30Hz)
      const flutter = ac.createOscillator();
      const flutterDepth = ac.createGain();
      flutter.frequency.value = 28 + Math.random() * 8;
      flutterDepth.gain.value = 0.024 * volScale;

      const env = ac.createGain();
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.075 * volScale, t + 0.022);
      env.gain.setValueAtTime(0.065 * volScale, t + dur * 0.65);
      env.gain.exponentialRampToValueAtTime(0.001, t + dur);

      flutter.connect(flutterDepth);
      flutterDepth.connect(env.gain);
      osc.connect(bp);
      bp.connect(env);
      env.connect(ac.destination);

      osc.start(t);
      flutter.start(t);
      osc.stop(t + dur + 0.02);
      flutter.stop(t + dur + 0.02);
    }
  }

  // Nocturnal owl hoot ("Hú... hú-hù..." hollow flute-like call with soft echo)
  function playOwlHoot(spooky = false) {
    if (!soundOn) return;
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const pitch = spooky ? (315 + Math.random() * 45) : (395 + Math.random() * 55);
    const notes = [
      { delay: 0.0,  f1: pitch,        f2: pitch * 0.94, dur: 0.28, vol: 0.055 },
      { delay: 0.48, f1: pitch * 1.06, f2: pitch * 0.80, dur: 0.56, vol: 0.062 },
      // Soft distant echo
      { delay: 0.86, f1: pitch * 1.05, f2: pitch * 0.80, dur: 0.45, vol: 0.018 }
    ];

    for (const n of notes) {
      const t = now + n.delay;
      const osc = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const lp = ac.createBiquadFilter();
      const env = ac.createGain();
      const vib = ac.createOscillator();
      const vibG = ac.createGain();

      osc.type = 'sine';
      osc2.type = 'triangle';
      osc.frequency.setValueAtTime(n.f1, t);
      osc.frequency.exponentialRampToValueAtTime(n.f2, t + n.dur);
      osc2.frequency.setValueAtTime(n.f1 * 0.5, t);
      osc2.frequency.exponentialRampToValueAtTime(n.f2 * 0.5, t + n.dur);

      vib.frequency.value = 5.4;
      vibG.gain.value = 5.5;
      vib.connect(vibG);
      vibG.connect(osc.frequency);

      lp.type = 'lowpass';
      lp.frequency.value = 820;

      const mix2 = ac.createGain();
      mix2.gain.value = 0.22;

      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(n.vol, t + 0.07);
      env.gain.setValueAtTime(n.vol * 0.85, t + n.dur * 0.65);
      env.gain.exponentialRampToValueAtTime(0.001, t + n.dur);

      osc.connect(lp);
      osc2.connect(mix2);
      mix2.connect(lp);
      lp.connect(env);
      env.connect(ac.destination);

      osc.start(t);
      osc2.start(t);
      vib.start(t);
      osc.stop(t + n.dur + 0.03);
      osc2.stop(t + n.dur + 0.03);
      vib.stop(t + n.dur + 0.03);
    }
  }

  // Coastal seagull cry ("Kí-àaa... ka-ka!")
  function playSeagull(distant = false) {
    if (!soundOn) return;
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const vScale = distant ? 0.52 : 1.0;
    const base = 1480 + Math.random() * 340;
    const calls = [
      { delay: 0.0,  fStart: base,        fPeak: base * 1.42, fEnd: base * 0.68, dur: 0.44, vol: 0.048 * vScale },
      { delay: 0.54, fStart: base * 1.12, fPeak: base * 1.28, fEnd: base * 0.72, dur: 0.20, vol: 0.038 * vScale }
    ];
    if (Math.random() < 0.6) {
      calls.push({ delay: 0.80, fStart: base * 1.05, fPeak: base * 1.18, fEnd: base * 0.66, dur: 0.17, vol: 0.032 * vScale });
    }

    for (const c of calls) {
      const t = now + c.delay;
      const osc = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const bp = ac.createBiquadFilter();
      const env = ac.createGain();

      osc.type = 'triangle';
      osc2.type = 'sine';
      osc.frequency.setValueAtTime(c.fStart, t);
      osc.frequency.exponentialRampToValueAtTime(c.fPeak, t + c.dur * 0.26);
      osc.frequency.exponentialRampToValueAtTime(c.fEnd, t + c.dur);
      osc2.frequency.setValueAtTime(c.fStart * 1.012, t);
      osc2.frequency.exponentialRampToValueAtTime(c.fPeak * 1.012, t + c.dur * 0.26);
      osc2.frequency.exponentialRampToValueAtTime(c.fEnd * 1.012, t + c.dur);

      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1650, t);
      bp.frequency.exponentialRampToValueAtTime(1200, t + c.dur);
      bp.Q.value = 3.0;

      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(c.vol, t + 0.04);
      env.gain.setValueAtTime(c.vol * 0.8, t + c.dur * 0.55);
      env.gain.exponentialRampToValueAtTime(0.001, t + c.dur);

      osc.connect(bp);
      osc2.connect(bp);
      bp.connect(env);
      env.connect(ac.destination);

      osc.start(t);
      osc2.start(t);
      osc.stop(t + c.dur + 0.02);
      osc2.stop(t + c.dur + 0.02);
    }
  }

  // Peaceful countryside songbird chirps
  function playBirdChirp() {
    if (!soundOn) return;
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const count = 2 + Math.floor(Math.random() * 3);
    const root = 2500 + Math.random() * 850;
    for (let i = 0; i < count; i++) {
      const t = now + i * (0.11 + Math.random() * 0.07);
      const dur = 0.07 + Math.random() * 0.05;
      const osc = ac.createOscillator();
      const env = ac.createGain();
      osc.type = 'sine';
      const f1 = root + (Math.random() - 0.5) * 450;
      const f2 = f1 * (Math.random() < 0.5 ? 1.32 : 0.78);
      osc.frequency.setValueAtTime(f1, t);
      osc.frequency.exponentialRampToValueAtTime(f2, t + dur);
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.032, t + 0.014);
      env.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(env);
      env.connect(ac.destination);
      osc.start(t);
      osc.stop(t + dur + 0.01);
    }
  }

  // Soft night crickets ("ri-ri-ri-ri")
  function playCricketChirp() {
    if (!soundOn) return;
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const pulses = 4 + Math.floor(Math.random() * 3);
    const freq = 4050 + Math.random() * 320;
    for (let i = 0; i < pulses; i++) {
      const t = now + i * 0.058;
      const osc = ac.createOscillator();
      const env = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.018, t + 0.008);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.038);
      osc.connect(env);
      env.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.042);
    }
  }

  // Deep abyssal whale / ocean resonance
  function playAbyssCall() {
    if (!soundOn) return;
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const dur = 1.9;
    const osc = ac.createOscillator();
    const lp = ac.createBiquadFilter();
    const env = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(255, now + 0.65);
    osc.frequency.exponentialRampToValueAtTime(120, now + dur);
    lp.type = 'lowpass';
    lp.frequency.value = 420;
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.042, now + 0.35);
    env.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(lp);
    lp.connect(env);
    env.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.04);
  }

  // Continuous Ambient Bed Controller (Rain, Wind, Waves, Cicadas, Abyss)
  const Ambient = {
    started: false,
    master: null,
    rainGain: null,
    windGain: null,
    windBp: null,
    waterGain: null,
    waterLp: null,
    cicadaGain: null,
    abyssGain: null,
    wildlifeTimer: 2.2,
    distantThunderTimer: 9.0,

    init() {
      if (this.started) return;
      const ac = ensureAudio();
      if (!ac) return;
      const whiteBuf = getNoiseBuffer('white');
      const pinkBuf = getNoiseBuffer('pink');
      const brownBuf = getNoiseBuffer('brown');
      if (!whiteBuf || !pinkBuf || !brownBuf) return;

      this.master = ac.createGain();
      this.master.gain.value = soundOn ? 1.0 : 0.0;
      this.master.connect(ac.destination);

      // 1. Rain Bed (mid rain body + high water-drop hiss)
      this.rainGain = ac.createGain();
      this.rainGain.gain.value = 0.0;
      this.rainGain.connect(this.master);

      const rainBody = ac.createBufferSource();
      rainBody.buffer = pinkBuf;
      rainBody.loop = true;
      const rainHp = ac.createBiquadFilter();
      rainHp.type = 'highpass';
      rainHp.frequency.value = 780;
      const rainLp = ac.createBiquadFilter();
      rainLp.type = 'lowpass';
      rainLp.frequency.value = 5400;
      rainBody.connect(rainHp);
      rainHp.connect(rainLp);
      rainLp.connect(this.rainGain);
      rainBody.start();

      const rainHiss = ac.createBufferSource();
      rainHiss.buffer = whiteBuf;
      rainHiss.loop = true;
      const hissBp = ac.createBiquadFilter();
      hissBp.type = 'bandpass';
      hissBp.frequency.value = 3400;
      hissBp.Q.value = 0.85;
      const hissSubG = ac.createGain();
      hissSubG.gain.value = 0.35;
      rainHiss.connect(hissBp);
      hissBp.connect(hissSubG);
      hissSubG.connect(this.rainGain);
      rainHiss.start();

      // 2. Howling / Gusting Wind Bed
      this.windGain = ac.createGain();
      this.windGain.gain.value = 0.0;
      this.windGain.connect(this.master);

      const windSrc = ac.createBufferSource();
      windSrc.buffer = pinkBuf;
      windSrc.loop = true;
      this.windBp = ac.createBiquadFilter();
      this.windBp.type = 'bandpass';
      this.windBp.frequency.value = 340;
      this.windBp.Q.value = 2.6;

      const windLfo = ac.createOscillator();
      const windLfoDepth = ac.createGain();
      windLfo.frequency.value = 0.14;
      windLfoDepth.gain.value = 185;
      windLfo.connect(windLfoDepth);
      windLfoDepth.connect(this.windBp.frequency);
      windLfo.start();

      windSrc.connect(this.windBp);
      this.windBp.connect(this.windGain);
      windSrc.start();

      // 3. Ocean Surf / Gentle Water Lapping Bed
      this.waterGain = ac.createGain();
      this.waterGain.gain.value = 0.0;
      this.waterGain.connect(this.master);

      const waterSrc = ac.createBufferSource();
      waterSrc.buffer = brownBuf;
      waterSrc.loop = true;
      this.waterLp = ac.createBiquadFilter();
      this.waterLp.type = 'lowpass';
      this.waterLp.frequency.value = 280;

      const waveLfo = ac.createOscillator();
      const waveLfoDepth = ac.createGain();
      waveLfo.frequency.value = 0.15;
      waveLfoDepth.gain.value = 135;
      waveLfo.connect(waveLfoDepth);
      waveLfoDepth.connect(this.waterLp.frequency);
      waveLfo.start();

      waterSrc.connect(this.waterLp);
      this.waterLp.connect(this.waterGain);
      waterSrc.start();

      // 4. Peaceful Summer Cicadas Chorus ("Tiếng ve râm ran")
      this.cicadaGain = ac.createGain();
      this.cicadaGain.gain.value = 0.0;
      this.cicadaGain.connect(this.master);

      const cicadaAM = ac.createGain();
      cicadaAM.gain.value = 0.72;
      cicadaAM.connect(this.cicadaGain);

      const cicadaFastLfo = ac.createOscillator();
      const cicadaFastDepth = ac.createGain();
      cicadaFastLfo.frequency.value = 17.5;
      cicadaFastDepth.gain.value = 0.25;
      cicadaFastLfo.connect(cicadaFastDepth);
      cicadaFastDepth.connect(cicadaAM.gain);
      cicadaFastLfo.start();

      const cicadaSrc = ac.createBufferSource();
      cicadaSrc.buffer = whiteBuf;
      cicadaSrc.loop = true;

      const cicBp1 = ac.createBiquadFilter();
      cicBp1.type = 'bandpass';
      cicBp1.frequency.value = 4350;
      cicBp1.Q.value = 7.5;

      const cicBp2 = ac.createBiquadFilter();
      cicBp2.type = 'bandpass';
      cicBp2.frequency.value = 5450;
      cicBp2.Q.value = 8.5;

      cicadaSrc.connect(cicBp1);
      cicadaSrc.connect(cicBp2);
      cicBp1.connect(cicadaAM);
      cicBp2.connect(cicadaAM);
      cicadaSrc.start();

      // 5. Deep Abyssal Drone Bed
      this.abyssGain = ac.createGain();
      this.abyssGain.gain.value = 0.0;
      this.abyssGain.connect(this.master);

      const abOsc1 = ac.createOscillator();
      const abOsc2 = ac.createOscillator();
      const abLp = ac.createBiquadFilter();
      abOsc1.type = 'sine';
      abOsc2.type = 'triangle';
      abOsc1.frequency.value = 56;
      abOsc2.frequency.value = 84;
      abLp.type = 'lowpass';
      abLp.frequency.value = 140;
      abOsc1.connect(abLp);
      abOsc2.connect(abLp);
      abLp.connect(this.abyssGain);
      abOsc1.start();
      abOsc2.start();

      this.started = true;
      this.sync(currentSpot(), currentWeather);
    },

    sync(spot, weather) {
      if (!this.started || !audioCtx) return;
      const now = audioCtx.currentTime;
      const active = soundOn && !paused;
      this.master.gain.setTargetAtTime(active ? 1.0 : 0.0, now, 0.25);

      // Rain intensity
      const rainTarget = weather.id === 'storm' ? 0.21 : (weather.id === 'rain' ? 0.115 : 0.0);
      this.rainGain.gain.setTargetAtTime(rainTarget, now, 0.65);

      // Wind intensity & whistle
      const windTarget = weather.id === 'storm' ? 0.20 : (weather.id === 'windy' ? 0.105 : (weather.id === 'rain' ? 0.085 : 0.015));
      this.windGain.gain.setTargetAtTime(windTarget, now, 0.7);
      this.windBp.frequency.setTargetAtTime(weather.id === 'storm' ? 450 : (weather.id === 'windy' ? 370 : 280), now, 0.8);
      this.windBp.Q.setTargetAtTime(weather.id === 'storm' ? 3.5 : 2.5, now, 0.8);

      // Water / Ocean waves
      const waterMap = { village: 0.025, sunset: 0.036, night: 0.055, coral: 0.075, storm: 0.115, abyss: 0.068 };
      const waterTarget = (waterMap[spot.id] || 0.04) * (weather.id === 'storm' ? 1.35 : (weather.id === 'windy' ? 1.15 : 1.0));
      this.waterGain.gain.setTargetAtTime(waterTarget, now, 0.8);

      // Peaceful Cicadas ("tiếng ve râm ran những lúc trời yên bình")
      let cicadaTarget = 0.0;
      if (weather.id === 'clear') {
        if (spot.id === 'village') cicadaTarget = 0.048;
        else if (spot.id === 'sunset') cicadaTarget = 0.028;
      } else if (weather.id === 'windy') {
        if (spot.id === 'village') cicadaTarget = 0.015;
        else if (spot.id === 'sunset') cicadaTarget = 0.008;
      }
      this.cicadaGain.gain.setTargetAtTime(cicadaTarget, now, 0.9);

      // Abyssal mystical hum
      this.abyssGain.gain.setTargetAtTime(spot.id === 'abyss' ? 0.032 : 0.0, now, 0.9);
    },

    tick(dt, spot, weather) {
      if (!soundOn || !this.started || paused) return;

      // Occasional distant thunder rumble during regular rain
      if (weather.id === 'rain') {
        this.distantThunderTimer -= dt;
        if (this.distantThunderTimer <= 0) {
          this.distantThunderTimer = 11 + Math.random() * 14;
          playRealisticThunder(0.42);
        }
      }

      // Scene-specific wildlife calls
      this.wildlifeTimer -= dt;
      if (this.wildlifeTimer > 0) return;

      const calm = weather.id === 'clear' || weather.id === 'windy';
      const r = Math.random();

      if (spot.id === 'village') {
        if (weather.id === 'clear') {
          if (r < 0.72) playBirdChirp();
          else playCricketChirp();
          this.wildlifeTimer = 3.2 + Math.random() * 4.5;
        } else if (weather.id === 'rain') {
          if (r < 0.75) playFrogCroak(false);
          this.wildlifeTimer = 3.6 + Math.random() * 4.8;
        } else {
          if (r < 0.5) playBirdChirp();
          else playCricketChirp();
          this.wildlifeTimer = 4.5 + Math.random() * 5.0;
        }
      } else if (spot.id === 'sunset') {
        if (calm) {
          if (r < 0.36) playFrogCroak(true);
          else if (r < 0.68) playSeagull(true);
          else playCricketChirp();
          this.wildlifeTimer = 3.0 + Math.random() * 4.2;
        } else {
          if (r < 0.7) playFrogCroak(false);
          this.wildlifeTimer = 3.8 + Math.random() * 4.5;
        }
      } else if (spot.id === 'night') {
        if (calm) {
          if (r < 0.44) playFrogCroak(false);
          else if (r < 0.74) playOwlHoot(false);
          else if (r < 0.92) playCricketChirp();
          else playSeagull(true);
          this.wildlifeTimer = 2.6 + Math.random() * 3.8;
        } else {
          if (r < 0.5) playFrogCroak(true);
          else if (r < 0.78) playOwlHoot(false);
          this.wildlifeTimer = 4.8 + Math.random() * 5.5;
        }
      } else if (spot.id === 'coral') {
        if (calm) {
          if (r < 0.78) playSeagull(false);
          else playBirdChirp();
          this.wildlifeTimer = 2.8 + Math.random() * 4.2;
        } else {
          if (r < 0.45) playSeagull(true);
          this.wildlifeTimer = 5.0 + Math.random() * 5.5;
        }
      } else if (spot.id === 'storm') {
        if (weather.id === 'windy' && r < 0.65) playSeagull(true);
        else if (r < 0.25) playAbyssCall();
        this.wildlifeTimer = 6.0 + Math.random() * 7.0;
      } else if (spot.id === 'abyss') {
        if (r < 0.55) playAbyssCall();
        else if (r < 0.85 && weather.id !== 'storm') playOwlHoot(true);
        this.wildlifeTimer = 4.8 + Math.random() * 6.0;
      }
    }
  };

  function unlockAudio() {
    ensureAudio();
    if (!Ambient.started) Ambient.init();
    else Ambient.sync(currentSpot(), currentWeather);
  }
  window.addEventListener('pointerdown', unlockAudio, { passive: true });
  window.addEventListener('keydown', unlockAudio, { passive: true });

  const SFX = {
    cast: () => beep('triangle', 320, 640, 0.14, 0.06),
    splash: () => beep('sine', 380, 140, 0.16, 0.08),
    bite: () => {
      beep('square', 740, 980, 0.07, 0.08);
      setTimeout(() => beep('square', 980, 1320, 0.09, 0.08), 70);
      haptic([45, 30, 55]);
    },
    catch: () => {
      [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep('triangle', f, f * 1.02, 0.13, 0.08), i * 75));
      haptic([30, 25, 70]);
    },
    escape: () => { beep('sawtooth', 240, 95, 0.22, 0.08); haptic(60); },
    coin: () => {
      beep('square', 987, 1318, 0.07, 0.05);
      setTimeout(() => beep('square', 1318, 1760, 0.11, 0.05), 60);
    },
    thunder: (intensity = 1.0) => playRealisticThunder(intensity),
    bossAppear: () => {
      if (!soundOn) return;
      const ac = ensureAudio();
      if (!ac) return;
      const now = ac.currentTime;
      // Deep ominous sea-boss horn + sub rumble
      [110, 165, 82].forEach((f, idx) => {
        const osc = ac.createOscillator();
        const lp = ac.createBiquadFilter();
        const g = ac.createGain();
        osc.type = idx === 2 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.04);
        osc.frequency.exponentialRampToValueAtTime(f * 0.72, now + 1.35);
        lp.type = 'lowpass';
        lp.frequency.value = 420;
        g.gain.setValueAtTime(0.001, now + idx * 0.04);
        g.gain.linearRampToValueAtTime(0.11, now + 0.18 + idx * 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, now + 1.45);
        osc.connect(lp);
        lp.connect(g);
        g.connect(ac.destination);
        osc.start(now + idx * 0.04);
        osc.stop(now + 1.5);
      });
      haptic([80, 45, 110]);
    },
    bossCatch: () => {
      [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => {
        setTimeout(() => beep('triangle', f, f * 1.03, 0.18, 0.095), i * 80);
      });
      haptic([50, 35, 70, 35, 120]);
    }
  };

  function haptic(pattern) {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch (_) {}
  }

  // --- ASF Sprites ---
  const sprites = { fish: {}, angler: {}, fx: null };

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Không tải được: ' + src));
      img.src = src;
    });
  }

  async function loadJSON(src) {
    const r = await fetch(src);
    if (!r.ok) throw new Error(`HTTP ${r.status}: ${src}`);
    return r.json();
  }

  async function loadASFAssets() {
    await Promise.all(FISH_DB.map(async f => {
      sprites.fish[f.id] = await loadImage(`assets/fish/base/frames/${f.id}.png`);
    }));
    for (const n of ['angler_idle', 'angler_pull', 'bobber']) {
      sprites.angler[n] = await loadImage(`assets/angler/base/frames/${n}.png`);
    }
    const fxMeta = await loadJSON('assets/fx/clips.json');
    const fxImgs = {};
    await Promise.all(fxMeta.frames.map(async f => {
      fxImgs[f.name] = await loadImage(`assets/fx/${f.file}`);
    }));
    sprites.fx = { meta: fxMeta, imgs: fxImgs };
  }

  // --- Persistent State ---
  function freshState() {
    return {
      gold: 150,
      rodId: 0,    ownedRods: [0],
      boatId: 0,   ownedBoats: [0],
      hatId: 0,    ownedHats: [0],
      outfitId: 0, ownedOutfits: [0],
      accessories: [], // owned & active passive accessories
      baitId: 'worm',
      baitCounts: { shrimp: 3, golden: 1 },
      spotId: 'village',
      basket: [],
      dex: {},
      streak: 0,
      bossKills: 0
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p.gold === 'number') {
          return { ...freshState(), ...p };
        }
      }
    } catch (_) {}
    return freshState();
  }

  function saveState() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  let state = loadState();
  let activeShopTab = 'rod';

  // --- Live World Entities ---
  const boat = { x: 165, y: WATER_Y - 4, vx: 0, facing: 1 };
  const keys = Object.create(null);
  let touchSteer = 0;
  let holdingAction = false;

  let phase = 'idle'; // idle | charging | casting | sinking | reeling
  let charge = 0;
  let hook = { x: 210, y: WATER_Y, vx: 0, vy: 0, targetDepth: 420 };
  let hookedFish = null;

  // Dynamic Reeling Minigame (x2 harder! trackH expands for bigger fish & Bosses)
  const reel = {
    trackH: 215,
    barPos: 0.3,
    barVel: 0,
    fishPos: 0.45,
    fishTarget: 0.5,
    fishTimer: 0,
    surgeTimer: 2.5,
    surgeActive: 0,
    progress: 24,
    sizeLabel: 'KÉO CÁ'
  };

  // Weather live state
  let currentWeather = WEATHERS.clear;
  let weatherTimer = 26;
  let rainDrops = [];
  let windStreaks = [];
  let lightningAlpha = 0;
  let lightningBolt = null;
  let lightningCooldown = 5;

  // Boss & Ambient Wildlife Visuals
  let activeBoss = null;
  let bossCooldown = 26 + Math.random() * 14;
  let bossAlertFlash = 0;
  let skyBirds = [];
  let fireflies = [];

  let fishPool = [];
  let bubbles = [];
  let motes = [];
  let ripples = [];
  let activeFX = [];
  let floaters = [];
  let catchTimer = null;
  let statusTimer = null;
  let clock = 0;

  function currentSpot() { return SPOTS.find(s => s.id === state.spotId) || SPOTS[0]; }
  function currentRod() { return RODS[state.rodId] || RODS[0]; }
  function currentBait() { return BAITS.find(b => b.id === state.baitId) || BAITS[0]; }
  function currentBoat() { return BOATS[state.boatId] || BOATS[0]; }
  function currentHat() { return HATS[state.hatId] || HATS[0]; }
  function currentOutfit() { return OUTFITS[state.outfitId] || OUTFITS[0]; }
  function hasAcc(id) { return state.accessories.includes(id); }

  function getReelBarFrac(trackH) {
    const effectiveBarH = (currentRod().barHeight + currentOutfit().barBonus) * 0.78;
    return Math.min(0.36, effectiveBarH / trackH);
  }

  function updateBossBanner() {
    if (!bossBanner) return;
    if (activeBoss && !activeBoss.departing) {
      bossBanner.classList.remove('hidden');
      if (phoneShell) phoneShell.classList.add('boss-active');
      if (bossNameEl) bossNameEl.textContent = `${activeBoss.bossName} (${activeBoss.kg}kg)`;
      if (bossTimerFill) {
        const pct = Math.max(0, Math.min(100, (activeBoss.stayLeft / activeBoss.stayMax) * 100));
        bossTimerFill.style.width = `${pct.toFixed(1)}%`;
      }
    } else {
      bossBanner.classList.add('hidden');
      if (phoneShell) phoneShell.classList.remove('boss-active');
    }
  }

  function clearBossState(nextDelay = 24 + Math.random() * 16) {
    activeBoss = null;
    bossCooldown = nextDelay;
    bossAlertFlash = 0;
    updateBossBanner();
  }

  function spawnMapBoss() {
    const spot = currentSpot();
    const cfg = MAP_BOSSES[spot.id];
    if (!cfg) return;
    const def = FISH_MAP[cfg.fishId];
    if (!def) return;

    const dir = Math.random() < 0.5 ? 1 : -1;
    const x = dir === 1 ? -72 : W + 72;
    // Keep Boss reachable with the player's current rod!
    const maxReach = Math.max(WATER_Y + 135, currentRod().maxDepth - 22);
    const y = Math.min(cfg.depth, maxReach);
    const kg = +(cfg.kgMin + Math.random() * (cfg.kgMax - cfg.kgMin)).toFixed(1);

    const bossEnt = {
      def,
      isBoss: true,
      bossCfg: cfg,
      bossName: cfg.name,
      bossDiffMult: cfg.diffMult,
      x,
      y,
      baseY: y,
      dir,
      sizeScale: cfg.scale,
      kg,
      speed: Math.max(46, def.speed * 0.88),
      phase: Math.random() * Math.PI * 2,
      stayLeft: cfg.stayDuration,
      stayMax: cfg.stayDuration,
      departing: false,
      fleeing: false
    };

    // All small fish panic and flee out of the map to yield the bait to the Boss!
    let panickedMarkers = 0;
    for (const f of fishPool) {
      if (f === hookedFish || f.isBoss) continue;
      f.fleeing = true;
      // Flee toward nearest safe edge away from boss entry
      if (Math.abs(f.x - x) < 180) {
        f.dir = dir;
      } else {
        f.dir = f.x < W * 0.5 ? -1 : 1;
      }
      f.fleeSpeed = Math.max(215, f.speed * 3.8);
      if (panickedMarkers < 4) {
        addFloater(f.x, f.y - 16, '!', '#fde047');
        panickedMarkers++;
      }
    }

    fishPool.push(bossEnt);
    activeBoss = bossEnt;
    bossAlertFlash = 1.0;

    spawnFX('splash', dir === 1 ? 34 : W - 34, WATER_Y, 1.35);
    addRipple(dir === 1 ? 34 : W - 34);
    SFX.bossAppear();
    showStatus('Cá bé chạy hết nhường mồi cho BOSS!');
    updateBossBanner();
  }

  function pickWeatherForSpot(spot) {
    const pool = spot.weatherPool;
    const key = pool[Math.floor(Math.random() * pool.length)];
    currentWeather = WEATHERS[key] || WEATHERS.clear;
    weatherTimer = 24 + Math.random() * 18;
    initWeatherParticles();
    Ambient.sync(spot, currentWeather);
    updateHUD();
  }

  function initWeatherParticles() {
    rainDrops = [];
    for (let i = 0; i < currentWeather.rainCount; i++) {
      rainDrops.push({
        x: Math.random() * (W + 120) - 60,
        y: Math.random() * H,
        len: 10 + Math.random() * 10,
        spd: 380 + Math.random() * 200
      });
    }
    windStreaks = [];
    const wc = currentWeather.wind >= 0.8 ? 10 : 3;
    for (let i = 0; i < wc; i++) {
      windStreaks.push({
        x: Math.random() * W,
        y: 60 + Math.random() * (WATER_Y - 70),
        len: 32 + Math.random() * 55,
        spd: 140 + currentWeather.wind * 150 + Math.random() * 80,
        alpha: 0.14 + Math.random() * 0.22
      });
    }
  }

  function initSceneWildlife(spot) {
    skyBirds = [];
    const birdCount = spot.id === 'coral' ? 3 : (spot.id === 'sunset' || spot.id === 'village' ? 2 : 0);
    for (let i = 0; i < birdCount; i++) {
      skyBirds.push({
        x: Math.random() * W,
        y: 48 + Math.random() * 92,
        dir: Math.random() < 0.5 ? 1 : -1,
        spd: 24 + Math.random() * 20,
        wingPhase: Math.random() * Math.PI * 2,
        scale: spot.id === 'coral' ? 1.15 : 0.85
      });
    }
    fireflies = [];
    const ffCount = spot.id === 'night' ? 14 : (spot.id === 'sunset' ? 6 : 0);
    for (let i = 0; i < ffCount; i++) {
      fireflies.push({
        x: 16 + Math.random() * (W - 32),
        y: WATER_Y - 12 - Math.random() * 78,
        p: Math.random() * Math.PI * 2,
        spd: 0.7 + Math.random() * 1.1
      });
    }
  }

  function spawnFX(clipName, x, y, scale = 1.1) {
    if (!sprites.fx || !sprites.fx.meta.clips[clipName]) return;
    activeFX.push({ clipName, x, y, scale, elapsed: 0, frameIdx: 0 });
  }

  function addFloater(x, y, text, color = '#ffd859') {
    floaters.push({ x, y, text, color, life: 1.25, maxLife: 1.25 });
  }

  function addRipple(x) {
    if (ripples.length > 26) ripples.shift();
    ripples.push({ x, r: 3, maxR: 34, alpha: 0.68 });
  }

  function showStatus(msg) {
    statusPill.textContent = msg;
    statusPill.classList.remove('hidden');
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => statusPill.classList.add('hidden'), 2600);
  }

  function pickWeightedFish() {
    const spot = currentSpot();
    const boost = spot.rareBonus * currentBait().rareBoost * currentBoat().rareBonus * currentOutfit().rareBonus * currentWeather.rareMult * (hasAcc('compass') ? 1.3 : 1.0);
    const eligible = FISH_DB.filter(f => f.minMap <= spot.idx);
    const weights = eligible.map(f => {
      if (f.rarity === 'common') return Math.max(12, 42 - spot.idx * 5);
      if (f.rarity === 'rare') return 18 * boost;
      if (f.rarity === 'epic') return 8 * boost;
      if (f.rarity === 'legendary') return 3.4 * boost;
      return 1.8 * boost; // mythic
    });
    const sum = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * sum;
    for (let i = 0; i < eligible.length; i++) {
      r -= weights[i];
      if (r <= 0) return eligible[i];
    }
    return eligible[0];
  }

  function spawnFishEntity(initial = false) {
    const spot = currentSpot();
    const def = pickWeightedFish();
    const dir = Math.random() < 0.5 ? 1 : -1;
    const y = def.minDepth + Math.random() * (def.maxDepth - def.minDepth);
    const x = initial ? (30 + Math.random() * (W - 60)) : (dir === 1 ? -55 : W + 55);
    // Bigger fish on higher maps + boat bonus + natural specimen variance
    const specimenVar = 0.85 + Math.random() * 0.5;
    const sizeScale = Math.min(3.3, def.scale * (0.85 + spot.sizeMult * 0.22) * specimenVar * currentBoat().sizeBonus);
    const kg = +(def.minKg + (def.maxKg - def.minKg) * Math.min(1.35, specimenVar * spot.sizeMult * 0.65)).toFixed(2);
    fishPool.push({
      def,
      isBoss: false,
      fleeing: false,
      x,
      y,
      baseY: y,
      dir,
      sizeScale,
      kg,
      speed: def.speed * 1.18 * (0.85 + Math.random() * 0.3) * (0.9 + spot.diffMult * 0.12),
      phase: Math.random() * Math.PI * 2
    });
  }

  function populateWater() {
    clearBossState(22 + Math.random() * 14);
    fishPool = [];
    for (let i = 0; i < 13; i++) spawnFishEntity(true);
    bubbles = [];
    for (let i = 0; i < 20; i++) {
      bubbles.push({
        x: Math.random() * W,
        y: WATER_Y + 30 + Math.random() * (H - WATER_Y - 120),
        r: 1.5 + Math.random() * 2.8,
        vy: 14 + Math.random() * 22
      });
    }
    motes = [];
    for (let i = 0; i < 22; i++) {
      motes.push({
        x: Math.random() * W,
        y: WATER_Y + 80 + Math.random() * (H - WATER_Y - 160),
        r: 1 + Math.random() * 1.8,
        p: Math.random() * Math.PI * 2
      });
    }
    initSceneWildlife(currentSpot());
  }

  function rodTipPos() {
    return { x: boat.x + boat.facing * 38, y: boat.y - 38 };
  }

  function switchSpotByDelta(delta) {
    const idx = SPOTS.findIndex(s => s.id === state.spotId);
    const nextIdx = (idx + delta + SPOTS.length) % SPOTS.length;
    const nextSpot = SPOTS[nextIdx];
    state.spotId = nextSpot.id;
    boat.x = delta > 0 ? 48 : W - 48;
    boat.vx = 0;
    boat.facing = delta > 0 ? 1 : -1;
    cancelLine();
    pickWeatherForSpot(nextSpot);
    populateWater();
    updateHUD();
    saveState();
    showStatus(`Đã sang: ${nextSpot.name} (${currentWeather.name})`);
  }

  // --- Fishing Flow ---
  function startCharge() {
    if (phase !== 'idle') return;
    phase = 'charging';
    charge = 0;
    syncActionButton();
  }

  function releaseCast() {
    if (phase !== 'charging') return;
    const rod = currentRod();
    const tip = rodTipPos();
    const dist = 46 + charge * (155 + currentHat().castBonus);
    const targetX = Math.max(24, Math.min(W - 24, tip.x + boat.facing * dist));
    const targetDepth = Math.min(rod.maxDepth, WATER_Y + 110 + charge * (rod.maxDepth - WATER_Y - 110));
    hook.x = tip.x;
    hook.y = tip.y;
    hook.vx = (targetX - tip.x) / 0.45;
    hook.vy = -135;
    hook.targetDepth = targetDepth;
    phase = 'casting';
    SFX.cast();
    syncActionButton();
  }

  function cancelLine() {
    if (phase === 'idle') return;
    phase = 'idle';
    hookedFish = null;
    charge = 0;
    syncActionButton();
  }

  function beginReeling(fishEnt) {
    hookedFish = fishEnt;
    phase = 'reeling';
    const spot = currentSpot();
    const isBoss = !!fishEnt.isBoss;

    // Dynamic Tension Track Height (x2 harder scaling; Bosses expand up to 360px!)
    const sizeWeight = Math.min(1, Math.log10(1 + fishEnt.kg) / 2.1);
    const effDiff = fishEnt.def.difficulty * spot.diffMult * GAME_DIFFICULTY * (isBoss ? fishEnt.bossDiffMult : 1.0);
    const diffFactor = Math.min(1, (effDiff - 1.0) / 5.5);
    const complexity = Math.max(0, Math.min(1, sizeWeight * 0.5 + diffFactor * 0.55));
    reel.trackH = isBoss ? Math.round(295 + complexity * 65) : Math.round(215 + complexity * 135);
    reel.sizeLabel = isBoss ? 'BOSS!' : (complexity > 0.68 ? 'QUÁI VẬT!' : (complexity > 0.36 ? 'CÁ LỚN!' : 'KÉO CÁ'));

    reel.barPos = 0.32;
    reel.barVel = 0;
    reel.fishPos = 0.48;
    reel.fishTarget = 0.58;
    reel.fishTimer = 0.22;
    reel.surgeTimer = isBoss ? 1.8 : 3.2;
    reel.surgeActive = 0;
    reel.progress = isBoss ? 22 : 24;

    spawnFX('bite_flash', hook.x, hook.y, isBoss ? 1.55 : 1.15);
    spawnFX('splash', hook.x, WATER_Y, isBoss ? 1.35 : 1.0);
    addRipple(hook.x);
    const displayName = isBoss ? `BOSS ${fishEnt.bossName}` : fishEnt.def.name;
    showStatus(`${displayName} (${fishEnt.kg}kg) CẮN CÂU!`);
    SFX.bite();
    syncActionButton();
  }

  function completeCatch() {
    const fishEnt = hookedFish;
    const def = fishEnt.def;
    const isBoss = !!fishEnt.isBoss;
    if (state.baitId !== 'worm') {
      state.baitCounts[state.baitId] = Math.max(0, (state.baitCounts[state.baitId] || 0) - 1);
      if (state.baitCounts[state.baitId] === 0) state.baitId = 'worm';
    }

    const kg = fishEnt.kg;
    const priceMult = currentHat().priceMult * (hasAcc('sunglasses') ? 1.1 : 1.0) * (0.85 + currentSpot().sizeMult * 0.25);
    const baseValue = Math.round(def.price * priceMult * (0.85 + Math.min(0.8, kg / Math.max(1, def.maxKg) * 0.45)));
    const value = isBoss ? Math.round(baseValue * fishEnt.bossCfg.priceMult) : baseValue;

    state.streak += 1;
    if (isBoss) state.bossKills = (state.bossKills || 0) + 1;

    const prev = state.dex[def.id];
    const isNewRecord = !prev || kg > prev.maxKg;
    state.dex[def.id] = {
      count: (prev ? prev.count : 0) + 1,
      maxKg: Math.max(prev ? prev.maxKg : 0, kg)
    };

    if (def.id === 'chest' && !isBoss) {
      const bonusGold = value + Math.floor(Math.random() * 180);
      state.gold += bonusGold;
      showCatchCelebration(def, `${kg} kg • +${bonusGold} Xu`, isNewRecord, null);
    } else {
      state.basket.push({
        fishId: def.id,
        kg,
        price: value,
        isBoss,
        bossName: isBoss ? fishEnt.bossName : undefined
      });
      showCatchCelebration(def, `${kg} kg • ${value} Xu`, isNewRecord, isBoss ? fishEnt.bossCfg : null);
    }

    spawnFX('splash', boat.x + boat.facing * 36, WATER_Y, isBoss ? 1.5 : 1.2);
    spawnFX('catch_gold', boat.x + boat.facing * 18, boat.y - 34, isBoss ? 1.7 : 1.35);
    if (isBoss) {
      spawnFX('catch_gold', boat.x - boat.facing * 12, boat.y - 44, 1.35);
      addFloater(boat.x, boat.y - 54, `HẠ GỤC BOSS! +${value} Xu`, '#ffd859');
      SFX.bossCatch();
    } else {
      SFX.catch();
    }
    addRipple(boat.x + boat.facing * 36);

    const idx = fishPool.indexOf(fishEnt);
    if (idx !== -1) fishPool.splice(idx, 1);

    if (isBoss) {
      clearBossState(44 + Math.random() * 26);
      showStatus(`Hạ gục BOSS ${fishEnt.bossName}! Đàn cá đang quay trở lại!`);
    } else if (!activeBoss) {
      spawnFishEntity(false);
    }

    hookedFish = null;
    phase = 'idle';
    updateHUD();
    syncActionButton();
    saveState();
  }

  function failCatch() {
    state.streak = 0;
    SFX.escape();
    if (hookedFish) {
      if (hookedFish.isBoss) {
        hookedFish.departing = true;
        hookedFish.dir = hookedFish.x < W * 0.5 ? -1 : 1;
        showStatus(`BOSS ${hookedFish.bossName} đã giật đứt dây và lặn mất!`);
        updateBossBanner();
      } else {
        hookedFish.speed *= 1.85;
        showStatus('Tiếc quá! Cá đã giật đứt và chạy mất!');
      }
    } else {
      showStatus('Tiếc quá! Cá đã giật đứt và chạy mất!');
    }
    hookedFish = null;
    phase = 'idle';
    updateHUD();
    syncActionButton();
    saveState();
  }

  function showCatchCelebration(def, metaText, isRecord, bossCfg = null) {
    const r = bossCfg
      ? { label: 'BOSS MAP', bg: 'linear-gradient(90deg, #ef4444, #f59e0b)', color: '#fff' }
      : RARITY_STYLE[def.rarity];
    catchImg.src = `assets/fish/base/frames/${def.id}.png`;
    catchRarity.textContent = r.label;
    catchRarity.style.background = r.bg;
    catchRarity.style.color = r.color;
    catchName.textContent = bossCfg ? bossCfg.name : def.name;
    catchMeta.textContent = metaText;
    catchRecord.classList.toggle('hidden', !isRecord);
    catchOverlay.classList.remove('hidden');
    clearTimeout(catchTimer);
    catchTimer = setTimeout(() => catchOverlay.classList.add('hidden'), bossCfg ? 8000 : 6500);
  }

  function syncActionButton() {
    const ringLen = 283;
    chargeRingFg.style.strokeDashoffset = String(phase === 'charging' ? ringLen * (1 - charge) : ringLen);
    if (phase === 'reeling') {
      btnMainAction.classList.add('reeling');
      mainActionIco.innerHTML = ICONS.pullUp;
      mainActionLbl.textContent = 'GIỮ KÉO!';
    } else if (phase === 'charging') {
      btnMainAction.classList.remove('reeling');
      mainActionIco.innerHTML = ICONS.hook;
      mainActionLbl.textContent = `${Math.round(charge * 100)}%`;
    } else if (phase === 'sinking' || phase === 'casting') {
      btnMainAction.classList.remove('reeling');
      mainActionIco.innerHTML = ICONS.hook;
      mainActionLbl.textContent = 'THẢ SÂU';
    } else {
      btnMainAction.classList.remove('reeling');
      mainActionIco.innerHTML = ICONS.hook;
      mainActionLbl.textContent = 'NÉM CẦN';
    }
  }

  // --- Update Loop ---
  function update(dt) {
    clock += dt;
    const spot = currentSpot();

    // Ambient wildlife & weather audio tick
    Ambient.tick(dt, spot, currentWeather);

    // Boss alert flash decay & periodic Boss spawn per map
    if (bossAlertFlash > 0) bossAlertFlash = Math.max(0, bossAlertFlash - dt * 0.9);
    if (!activeBoss) {
      bossCooldown -= dt;
      if (bossCooldown <= 0 && phase !== 'reeling') {
        spawnMapBoss();
      }
    }

    // Weather cycle & storm lightning
    weatherTimer -= dt;
    if (weatherTimer <= 0) {
      pickWeatherForSpot(spot);
    }
    if (currentWeather.rainCount > 0) {
      const windPush = currentWeather.wind * 110;
      for (const rd of rainDrops) {
        rd.x -= windPush * dt;
        rd.y += rd.spd * dt;
        if (rd.y >= WATER_Y && Math.random() < 0.04) addRipple(rd.x);
        if (rd.y > H) {
          rd.y = -15;
          rd.x = Math.random() * (W + 140);
        }
      }
    }
    for (const ws of windStreaks) {
      ws.x -= ws.spd * dt;
      if (ws.x + ws.len < 0) {
        ws.x = W + 20;
        ws.y = 65 + Math.random() * (WATER_Y - 75);
      }
    }
    for (const bird of skyBirds) {
      bird.x += bird.dir * (bird.spd + currentWeather.wind * 10) * dt;
      bird.y += Math.sin(clock * 2.2 + bird.wingPhase) * 6 * dt;
      if (bird.dir === 1 && bird.x > W + 30) { bird.x = -30; bird.y = 48 + Math.random() * 88; }
      else if (bird.dir === -1 && bird.x < -30) { bird.x = W + 30; bird.y = 48 + Math.random() * 88; }
    }

    if (lightningAlpha > 0) lightningAlpha = Math.max(0, lightningAlpha - dt * 2.4);
    if (currentWeather.storm) {
      lightningCooldown -= dt;
      if (lightningCooldown <= 0) {
        lightningCooldown = 4.5 + Math.random() * 6.5;
        lightningAlpha = 0.78;
        const bx = 60 + Math.random() * (W - 120);
        lightningBolt = [{ x: bx, y: 0 }];
        let cy = 0, cx = bx;
        while (cy < WATER_Y) {
          cy += 24 + Math.random() * 24;
          cx += (Math.random() - 0.5) * 34;
          lightningBolt.push({ x: cx, y: Math.min(WATER_Y, cy) });
        }
        SFX.thunder(1.0);
      }
    }

    // Steer boat + turn facing + edge map transitions
    if (phase === 'idle' || phase === 'sinking') {
      let dir = touchSteer;
      if (keys['KeyA'] || keys['ArrowLeft']) dir = -1;
      if (keys['KeyD'] || keys['ArrowRight']) dir = 1;
      if (dir !== 0) boat.facing = dir;
      const boatSpd = currentBoat().speed;
      boat.vx += (dir * boatSpd - boat.vx) * Math.min(1, dt * 8);
      boat.x += boat.vx * dt;

      if (phase === 'idle') {
        if (boat.x > W - 16 && dir > 0) {
          switchSpotByDelta(1);
          return;
        } else if (boat.x < 16 && dir < 0) {
          switchSpotByDelta(-1);
          return;
        }
        boat.x = Math.max(14, Math.min(W - 14, boat.x));
      } else {
        boat.x = Math.max(44, Math.min(W - 44, boat.x));
        hook.x = Math.max(20, Math.min(W - 20, hook.x + dir * 75 * dt));
      }
    }

    // Ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 42 * dt;
      rp.alpha -= 1.05 * dt;
      if (rp.alpha <= 0) ripples.splice(i, 1);
    }

    // Bubbles
    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];
      b.y -= b.vy * dt;
      b.x += Math.sin(clock * 2 + i) * 5 * dt;
      if (b.y < WATER_Y + 8) {
        b.y = H - 100;
        b.x = Math.random() * W;
      }
    }

    // Fish swimming (no new small fish spawn while a Boss owns the waters!)
    if (!activeBoss) {
      while (fishPool.length < 13) spawnFishEntity(false);
    }

    for (let i = fishPool.length - 1; i >= 0; i--) {
      const f = fishPool[i];
      if (f === hookedFish) {
        f.x = hook.x;
        f.y = hook.y + 4;
        continue;
      }

      // Fleeing small fish sprint straight off-screen and ignore the bait!
      if (f.fleeing) {
        f.x += f.dir * (f.fleeSpeed || 230) * dt;
        f.y = f.baseY + Math.sin(clock * 16 + f.phase) * 9;
        if ((f.dir === 1 && f.x > W + 75) || (f.dir === -1 && f.x < -75)) {
          fishPool.splice(i, 1);
        }
        continue;
      }

      // Boss Patrol, Bait Charge, and Departure
      if (f.isBoss) {
        if (!f.departing) {
          f.stayLeft -= dt;
          updateBossBanner();
          if (f.stayLeft <= 0) {
            f.departing = true;
            f.dir = f.x < W * 0.5 ? -1 : 1;
            showStatus(`BOSS ${f.bossName} đã rời khỏi vùng nước!`);
            updateBossBanner();
          }
        }

        if (f.departing) {
          f.x += f.dir * f.speed * 2.35 * dt;
          f.y = f.baseY + Math.sin(clock * 4 + f.phase) * 8;
          if ((f.dir === 1 && f.x > W + 120) || (f.dir === -1 && f.x < -120)) {
            fishPool.splice(i, 1);
            if (activeBoss === f) clearBossState(42 + Math.random() * 26);
          }
          continue;
        }

        if (phase === 'sinking') {
          const dx = hook.x - f.x;
          const dy = hook.y - f.y;
          const dist = Math.hypot(dx, dy);
          const bossAttract = Math.max(125, 98 * currentBait().rareBoost * 0.72 * (hasAcc('deeplamp') ? 1.4 : 1.0));
          if (dist < bossAttract) {
            f.dir = dx >= 0 ? 1 : -1;
            f.x += (dx / Math.max(1, dist)) * f.speed * 1.45 * dt;
            f.y += (dy / Math.max(1, dist)) * f.speed * 1.15 * dt;
            if (dist < 28 + f.sizeScale * 5) {
              beginReeling(f);
              break;
            }
            continue;
          }
        }

        f.x += f.dir * f.speed * dt;
        f.y = f.baseY + Math.sin(clock * 2.0 + f.phase) * 9;
        // Patrol back and forth across screen until stay timer runs out
        if (f.dir === 1 && f.x > W - 58) f.dir = -1;
        else if (f.dir === -1 && f.x < 58) f.dir = 1;
        continue;
      }

      // Normal fish attraction (only when not fleeing)
      if (phase === 'sinking') {
        const dx = hook.x - f.x;
        const dy = hook.y - f.y;
        const dist = Math.hypot(dx, dy);
        const attractDist = 72 * currentBait().rareBoost * 0.65 * (hasAcc('deeplamp') ? 1.45 : 1.0);
        if (dist < attractDist) {
          f.dir = dx >= 0 ? 1 : -1;
          f.x += (dx / Math.max(1, dist)) * f.speed * 1.15 * dt;
          f.y += (dy / Math.max(1, dist)) * f.speed * 0.95 * dt;
          if (dist < 22 + f.sizeScale * 4) {
            beginReeling(f);
            break;
          }
          continue;
        }
      }
      f.x += f.dir * f.speed * dt;
      f.y = f.baseY + Math.sin(clock * 2.3 + f.phase) * 6;
      if ((f.dir === 1 && f.x > W + 75) || (f.dir === -1 && f.x < -75)) {
        fishPool.splice(i, 1);
      }
    }

    // Phase machine
    if (phase === 'charging') {
      charge = Math.min(1, charge + dt * 1.15);
      syncActionButton();
      if (!holdingAction) releaseCast();
    } else if (phase === 'casting') {
      hook.x += hook.vx * dt;
      hook.vy += 420 * dt;
      hook.y += hook.vy * dt;
      if (hook.y >= WATER_Y) {
        hook.y = WATER_Y + 4;
        phase = 'sinking';
        spawnFX('splash', hook.x, WATER_Y, 1.0);
        addRipple(hook.x);
        SFX.splash();
        syncActionButton();
      }
    } else if (phase === 'sinking') {
      const sinkSpeed = holdingAction ? 150 : 66;
      if (hook.y < hook.targetDepth) {
        hook.y = Math.min(hook.targetDepth, hook.y + sinkSpeed * dt);
      } else {
        hook.y = hook.targetDepth + Math.sin(clock * 3) * 3;
      }
    } else if (phase === 'reeling' && hookedFish) {
      const rod = currentRod();
      const isBoss = !!hookedFish.isBoss;
      const barFrac = getReelBarFrac(reel.trackH);

      // Snappy bar physics so skilled players can track x2 faster fish
      const accel = holdingAction ? 3.35 : -2.75;
      reel.barVel = Math.max(-1.68, Math.min(1.68, reel.barVel + accel * dt));
      reel.barPos += reel.barVel * dt;
      if (reel.barPos < 0) { reel.barPos = 0; reel.barVel *= -0.25; }
      if (reel.barPos > 1 - barFrac) { reel.barPos = 1 - barFrac; reel.barVel *= -0.2; }

      // x2 Difficulty Fish Fight AI + Boss/Epic Surge Dashes
      const effDiff = hookedFish.def.difficulty * spot.diffMult * GAME_DIFFICULTY * (isBoss ? hookedFish.bossDiffMult : 1.0);
      reel.fishTimer -= dt;
      if (reel.fishTimer <= 0) {
        reel.fishTimer = Math.max(0.16, 0.88 - Math.min(effDiff, 5.5) * 0.12) + Math.random() * 0.26;
        reel.fishTarget = 0.05 + Math.random() * 0.90;
      }

      // Sudden surge bursts for Bosses and strong fish
      let surgeMult = 1.0;
      if (isBoss || effDiff >= 2.8) {
        if (reel.surgeActive > 0) {
          reel.surgeActive -= dt;
          surgeMult = isBoss ? 1.42 : 1.28;
        } else {
          reel.surgeTimer -= dt;
          if (reel.surgeTimer <= 0) {
            reel.surgeActive = 0.36;
            reel.surgeTimer = isBoss ? (2.1 + Math.random() * 1.4) : (3.2 + Math.random() * 2.0);
            reel.fishTarget = reel.fishPos > 0.5 ? (0.06 + Math.random() * 0.22) : (0.72 + Math.random() * 0.22);
          }
        }
      }

      const fishMoveSpd = Math.min(isBoss ? 1.72 : 1.48, (0.56 + Math.min(effDiff, 6.2) * 0.16) * surgeMult);
      const fDiff = reel.fishTarget - reel.fishPos;
      reel.fishPos += Math.sign(fDiff) * Math.min(Math.abs(fDiff), fishMoveSpd * dt);

      // Tighter capture margin & x2 harder progress/drain balance
      const inside = reel.fishPos >= reel.barPos - 0.015 && reel.fishPos <= reel.barPos + barFrac + 0.015;
      if (inside) {
        const fillBase = (rod.fillRate + currentHat().fillBonus) * 0.54 * (isBoss ? 0.82 : 1.0);
        reel.progress = Math.min(100, reel.progress + fillBase * dt);
      } else {
        const drainRate = Math.min(isBoss ? 48 : 42, 18 + effDiff * 3.8) / 5;
        reel.progress = Math.max(0, reel.progress - drainRate * dt);
      }
      hook.y = Math.max(WATER_Y + 20, hook.y + (Math.random() - 0.52) * (isBoss ? 44 : 34) * dt);
      if (reel.progress >= 100) completeCatch();
      else if (reel.progress <= 0) failCatch();
    }

    // FX & floaters
    for (let i = activeFX.length - 1; i >= 0; i--) {
      const fx = activeFX[i];
      const clip = sprites.fx.meta.clips[fx.clipName];
      fx.elapsed += dt * 1000;
      let acc = 0, found = false;
      for (let f = 0; f < clip.frames.length; f++) {
        acc += Array.isArray(clip.duration_ms) ? clip.duration_ms[f] : clip.duration_ms;
        if (fx.elapsed < acc) { fx.frameIdx = f; found = true; break; }
      }
      if (!found) activeFX.splice(i, 1);
    }

    for (let i = floaters.length - 1; i >= 0; i--) {
      const fl = floaters[i];
      fl.y -= 28 * dt;
      fl.life -= dt;
      if (fl.life <= 0) floaters.splice(i, 1);
    }
  }

  // --- Distinct Shore Scenery for All 6 Maps ---
  function drawSpotShoreScenery(spot) {
    if (spot.id === 'village') {
      ctx.fillStyle = spot.hillBack;
      ctx.beginPath();
      ctx.moveTo(0, WATER_Y);
      ctx.quadraticCurveTo(95, WATER_Y - 58, 215, WATER_Y - 16);
      ctx.quadraticCurveTo(335, WATER_Y - 52, W, WATER_Y - 18);
      ctx.lineTo(W, WATER_Y);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = spot.hillFront;
      ctx.beginPath();
      ctx.moveTo(0, WATER_Y);
      ctx.quadraticCurveTo(85, WATER_Y - 26, 175, WATER_Y - 8);
      ctx.quadraticCurveTo(310, WATER_Y - 30, W, WATER_Y - 10);
      ctx.lineTo(W, WATER_Y);
      ctx.closePath();
      ctx.fill();

      // Red-Roof Cottage + Wooden Pier + Bamboo
      const hx = 42, hy = WATER_Y - 46;
      ctx.fillStyle = '#993d2b';
      ctx.fillRect(hx + 34, hy - 12, 8, 16);
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      const sm = (clock * 14) % 24;
      ctx.beginPath();
      ctx.arc(hx + 38 + Math.sin(clock * 2.5) * 3, hy - 15 - sm, 4 + sm * 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff3d6';
      ctx.fillRect(hx, hy + 10, 48, 26);
      ctx.fillStyle = '#d9483b';
      ctx.beginPath();
      ctx.moveTo(hx - 6, hy + 12);
      ctx.lineTo(hx + 24, hy - 10);
      ctx.lineTo(hx + 54, hy + 12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#7c4a21';
      ctx.fillRect(hx + 20, hy + 20, 10, 16);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(hx + 7, hy + 18, 8, 8);
      ctx.fillRect(hx + 34, hy + 18, 8, 8);

      ctx.fillStyle = '#7c4a21';
      ctx.fillRect(98, WATER_Y - 10, 46, 5);
      for (let px = 102; px <= 138; px += 12) {
        ctx.fillStyle = '#5c3415';
        ctx.fillRect(px, WATER_Y - 10, 4, 14);
      }

      for (let b = 0; b < 5; b++) {
        const bx = 330 + b * 14;
        const bh = 38 + (b % 3) * 12;
        ctx.strokeStyle = '#2d6e3a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(bx, WATER_Y - 8);
        ctx.quadraticCurveTo(bx + Math.sin(clock * 1.8 + b) * 4, WATER_Y - 8 - bh * 0.5, bx + 4, WATER_Y - 8 - bh);
        ctx.stroke();
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.ellipse(bx + 6, WATER_Y - 8 - bh, 8, 3, -0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    if (spot.id === 'sunset') {
      ctx.fillStyle = spot.hillBack;
      ctx.beginPath();
      ctx.moveTo(0, WATER_Y);
      ctx.lineTo(0, WATER_Y - 40);
      ctx.quadraticCurveTo(130, WATER_Y - 72, 260, WATER_Y - 28);
      ctx.quadraticCurveTo(360, WATER_Y - 60, W, WATER_Y - 34);
      ctx.lineTo(W, WATER_Y);
      ctx.closePath();
      ctx.fill();

      // Red Arched Bridge + Lanterns + Windmill + Reeds
      ctx.fillStyle = '#7a2534';
      ctx.fillRect(150, WATER_Y - 24, 240, 6);
      ctx.strokeStyle = '#9e3344';
      ctx.lineWidth = 3;
      for (let bx = 170; bx <= 350; bx += 60) {
        ctx.beginPath();
        ctx.arc(bx, WATER_Y - 2, 24, Math.PI, 0);
        ctx.stroke();
        ctx.fillStyle = '#5c1a27';
        ctx.fillRect(bx - 27, WATER_Y - 24, 6, 26);
      }
      ctx.fillStyle = '#ffd859';
      for (let lx = 165; lx <= 375; lx += 35) {
        ctx.beginPath();
        ctx.arc(lx, WATER_Y - 28, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      const wx = 66, wy = WATER_Y - 58;
      ctx.fillStyle = '#472540';
      ctx.beginPath();
      ctx.moveTo(wx - 15, WATER_Y);
      ctx.lineTo(wx - 8, wy);
      ctx.lineTo(wx + 8, wy);
      ctx.lineTo(wx + 15, WATER_Y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffb357';
      ctx.fillRect(wx - 3, wy + 18, 6, 8);
      ctx.save();
      ctx.translate(wx, wy + 4);
      ctx.rotate(clock * (0.85 + currentWeather.wind * 0.8));
      ctx.strokeStyle = '#2d1429';
      ctx.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -28);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 200, 130, 0.75)';
        ctx.fillRect(2, -26, 6, 18);
      }
      ctx.restore();
      return;
    }

    if (spot.id === 'night') {
      ctx.fillStyle = spot.hillBack;
      ctx.beginPath();
      ctx.moveTo(0, WATER_Y);
      ctx.lineTo(0, WATER_Y - 38);
      ctx.lineTo(52, WATER_Y - 52);
      ctx.lineTo(118, WATER_Y - 18);
      ctx.lineTo(295, WATER_Y - 22);
      ctx.lineTo(350, WATER_Y - 58);
      ctx.lineTo(W, WATER_Y - 46);
      ctx.lineTo(W, WATER_Y);
      ctx.closePath();
      ctx.fill();

      // Lighthouse with Sweeping Beam + Palm Tree + Fireflies
      const lx = 368, ly = WATER_Y - 96;
      const beamAngle = Math.sin(clock * 0.9) * 0.55 + Math.PI * 0.95;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(beamAngle);
      const beamGrad = ctx.createLinearGradient(0, 0, 260, 0);
      beamGrad.addColorStop(0, 'rgba(254, 240, 138, 0.42)');
      beamGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(0, -3);
      ctx.lineTo(260, -34);
      ctx.lineTo(260, 34);
      ctx.lineTo(0, 3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(lx - 8, ly + 6, 16, 42);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(lx - 8, ly + 16, 16, 9);
      ctx.fillRect(lx - 8, ly + 34, 16, 9);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(lx - 6, ly - 2, 12, 8);
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(lx - 9, ly - 2);
      ctx.lineTo(lx, ly - 12);
      ctx.lineTo(lx + 9, ly - 2);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#071320';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(42, WATER_Y - 36);
      ctx.quadraticCurveTo(54, WATER_Y - 68, 72, WATER_Y - 88);
      ctx.stroke();
      ctx.lineWidth = 3;
      for (let a = -2.4; a <= 0.8; a += 0.65) {
        ctx.beginPath();
        ctx.moveTo(72, WATER_Y - 88);
        ctx.quadraticCurveTo(72 + Math.cos(a) * 18, WATER_Y - 88 + Math.sin(a) * 14 - 4, 72 + Math.cos(a) * 30, WATER_Y - 88 + Math.sin(a) * 20 + 8);
        ctx.stroke();
      }
      return;
    }

    if (spot.id === 'coral') {
      // Tropical Volcano Island + Golden Sand Atoll + Double Palms!
      ctx.fillStyle = '#0f766e';
      ctx.beginPath();
      ctx.moveTo(220, WATER_Y);
      ctx.lineTo(310, WATER_Y - 86);
      ctx.lineTo(334, WATER_Y - 86);
      ctx.lineTo(420, WATER_Y);
      ctx.closePath();
      ctx.fill();
      // Distant volcanic wisp
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.arc(322 + Math.sin(clock) * 5, WATER_Y - 98, 12, 0, Math.PI * 2);
      ctx.arc(336 + Math.sin(clock * 1.2) * 5, WATER_Y - 106, 9, 0, Math.PI * 2);
      ctx.fill();

      // Golden sandy beach island on left
      ctx.fillStyle = '#fcd34d';
      ctx.beginPath();
      ctx.ellipse(86, WATER_Y + 4, 78, 18, 0, Math.PI, 0);
      ctx.fill();
      // Beach hut umbrella
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(64, WATER_Y - 8);
      ctx.lineTo(64, WATER_Y - 38);
      ctx.stroke();
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.arc(64, WATER_Y - 34, 18, Math.PI, 0);
      ctx.fill();
      // Tropical palm
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(106, WATER_Y - 6);
      ctx.quadraticCurveTo(114, WATER_Y - 36, 126, WATER_Y - 54);
      ctx.stroke();
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 3;
      for (let a = -2.5; a <= 0.6; a += 0.62) {
        ctx.beginPath();
        ctx.moveTo(126, WATER_Y - 54);
        ctx.quadraticCurveTo(126 + Math.cos(a) * 14, WATER_Y - 58 + Math.sin(a) * 10, 126 + Math.cos(a) * 24, WATER_Y - 50 + Math.sin(a) * 14);
        ctx.stroke();
      }
      return;
    }

    if (spot.id === 'storm') {
      // Open Stormy Sea: Heavy Storm Clouds + Distant Cargo Ship Silhouette + Churning Horizon
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      for (let c = 0; c < 5; c++) {
        const cx = ((clock * 28 + c * 110) % (W + 140)) - 70;
        ctx.beginPath();
        ctx.arc(cx, 125 + (c % 2) * 16, 36, 0, Math.PI * 2);
        ctx.arc(cx + 34, 120 + (c % 2) * 16, 42, 0, Math.PI * 2);
        ctx.fill();
      }
      // Distant Ocean Freighter / Oil Rig silhouette
      const sx = 305 + Math.sin(clock * 1.4) * 3;
      const sy = WATER_Y - 12 + Math.sin(clock * 2.5) * 2;
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(sx - 44, sy);
      ctx.lineTo(sx + 48, sy);
      ctx.lineTo(sx + 38, sy + 14);
      ctx.lineTo(sx - 36, sy + 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(sx + 10, sy - 20, 22, 20);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(sx - 32, sy - 10, 18, 10);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(sx - 12, sy - 10, 18, 10);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(sx + 14, sy - 16, 4, 4);
      ctx.fillRect(sx + 22, sy - 16, 4, 4);
      return;
    }

    // Abyssal Ocean: Aurora Borealis + Jagged Icebergs/Obsidian Spires
    const aur = ctx.createLinearGradient(0, 75, W, 175);
    aur.addColorStop(0, 'rgba(34, 211, 238, 0.25)');
    aur.addColorStop(0.5, 'rgba(192, 132, 252, 0.28)');
    aur.addColorStop(1, 'rgba(52, 211, 153, 0.22)');
    ctx.fillStyle = aur;
    ctx.beginPath();
    ctx.moveTo(0, 145);
    for (let x = 0; x <= W; x += 28) {
      ctx.lineTo(x, 128 + Math.sin(clock * 1.1 + x * 0.02) * 18);
    }
    ctx.lineTo(W, 185);
    ctx.lineTo(0, 185);
    ctx.closePath();
    ctx.fill();

    // Jagged Obsidian Abyss Spires / Icebergs
    ctx.fillStyle = '#141e38';
    ctx.beginPath();
    ctx.moveTo(15, WATER_Y);
    ctx.lineTo(48, WATER_Y - 72);
    ctx.lineTo(84, WATER_Y);
    ctx.moveTo(310, WATER_Y);
    ctx.lineTo(356, WATER_Y - 94);
    ctx.lineTo(395, WATER_Y - 46);
    ctx.lineTo(425, WATER_Y);
    ctx.closePath();
    ctx.fill();
    // Cyan ice highlight edge
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(48, WATER_Y - 72);
    ctx.lineTo(66, WATER_Y - 32);
    ctx.moveTo(356, WATER_Y - 94);
    ctx.lineTo(334, WATER_Y - 40);
    ctx.stroke();
  }

  // --- Upgraded Detailed Angler, Outfits, Hats & 4 Distinct Vessels ---
  function drawAnglerAndVessel(bobY, tilt) {
    const f = boat.facing;
    const outfit = currentOutfit();
    const hat = currentHat();
    const vessel = currentBoat();

    ctx.save();
    ctx.translate(Math.round(boat.x), Math.round(boat.y - 4 + bobY));
    ctx.rotate(tilt);
    if (f === -1) ctx.scale(-1, 1);

    // Water contact shadow + wake foam
    ctx.fillStyle = 'rgba(5, 18, 34, 0.36)';
    ctx.beginPath();
    ctx.ellipse(0, 11, 36 + vessel.id * 6, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    if (vessel.id >= 1 && Math.abs(boat.vx) > 12) {
      ctx.fillStyle = 'rgba(225, 245, 255, 0.65)';
      for (let w = 0; w < 4; w++) {
        ctx.beginPath();
        ctx.arc(-36 - w * 7, 5 + Math.sin(clock * 14 + w) * 2, 3.5 - w * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // --- 1. Expressive Rounded 2D Character ---
    const lean = phase === 'reeling' ? -4 : 0;
    const bx = lean;

    // Flowing Pirate Cape behind body (for Golden Pirate Outfit)
    if (outfit.id === 3) {
      const flap = Math.sin(clock * 6) * 4;
      ctx.fillStyle = '#991b1b';
      ctx.beginPath();
      ctx.moveTo(bx - 6, -24);
      ctx.quadraticCurveTo(bx - 20, -16 + flap, bx - 22, -6 + flap * 0.5);
      ctx.lineTo(bx - 6, -8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#ffd859';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Rounded Torso & Shoulders
    ctx.fillStyle = outfit.color;
    ctx.strokeStyle = '#182233';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(bx - 9, -25, 18, 18, [8, 8, 3, 3]);
    ctx.fill();
    ctx.stroke();

    // Outfit-specific craft details
    if (outfit.id === 0) {
      // Countryside blue shirt + brown overalls straps & pocket
      ctx.fillStyle = '#78350f';
      ctx.fillRect(bx - 6, -24, 3, 15);
      ctx.fillRect(bx + 3, -24, 3, 15);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(bx - 6, -15, 12, 7);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(bx - 5, -14, 2, 2);
      ctx.fillRect(bx + 3, -14, 2, 2);
    } else if (outfit.id === 1) {
      // Life Vest: padded orange ribs + reflective silver stripes + buckle
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(bx - 7, -23, 6, 14);
      ctx.fillRect(bx + 1, -23, 6, 14);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(bx - 8, -19, 16, 2.5);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(bx - 2, -14, 4, 3);
    } else if (outfit.id === 2) {
      // Navy Sailor Jacket + white collar + fluttering red neckerchief + gold buttons
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(bx - 8, -24);
      ctx.lineTo(bx + 8, -24);
      ctx.lineTo(bx, -17);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(bx, -19);
      ctx.lineTo(bx + 7, -15);
      ctx.lineTo(bx + 2, -12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffd859';
      ctx.beginPath();
      ctx.arc(bx - 3, -12, 1.4, 0, Math.PI * 2);
      ctx.arc(bx + 3, -12, 1.4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Golden Pirate Captain Coat + epaulettes + gem belt
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(bx - 7, -23, 14, 15);
      ctx.fillStyle = '#ffd859';
      ctx.fillRect(bx - 2, -23, 4, 15);
      ctx.beginPath();
      ctx.ellipse(bx - 9, -23, 4.5, 2.5, 0, 0, Math.PI * 2);
      ctx.ellipse(bx + 9, -23, 4.5, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(bx - 8, -12, 16, 3);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(bx - 2, -12, 4, 3);
    }

    // Neck + Rounded Head + Hair tuft + Rosy Cheek
    ctx.fillStyle = '#f5c29b';
    ctx.fillRect(bx - 2.5, -28, 5, 4);
    ctx.beginPath();
    ctx.arc(bx, -34, 8.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#182233';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Hair sideburn
    ctx.fillStyle = '#3b2416';
    ctx.beginPath();
    ctx.arc(bx - 5.5, -35, 3.5, 0.8, 4.2);
    ctx.fill();

    // Rosy cheek + smile
    ctx.fillStyle = 'rgba(244, 114, 182, 0.45)';
    ctx.beginPath();
    ctx.ellipse(bx + 4.5, -31.5, 2.2, 1.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7c2d12';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(bx + 2, -31.5, 2.4, 0.2, 1.4);
    ctx.stroke();

    // Eyes or Cool Aviator Sunglasses
    if (hasAcc('sunglasses')) {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(bx - 2, -36.5, 10, 4.6, 2);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(bx - 0.5, -35.5, 3, 2);
      ctx.fillRect(bx + 4, -35.5, 3, 2);
    } else {
      ctx.fillStyle = '#161926';
      ctx.beginPath();
      ctx.arc(bx + 0.5, -34.5, 1.6, 0, Math.PI * 2);
      ctx.arc(bx + 5, -34.5, 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx + 0.8, -35.4, 0.9, 0.9);
      ctx.fillRect(bx + 5.3, -35.4, 0.9, 0.9);
    }

    // Arm reaching forward to hold fishing rod
    ctx.strokeStyle = outfit.color;
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx + 4, -20);
    ctx.quadraticCurveTo(bx + 10, -17, 11, -18);
    ctx.stroke();
    ctx.fillStyle = '#f5c29b';
    ctx.beginPath();
    ctx.arc(11.5, -18, 2.6, 0, Math.PI * 2);
    ctx.fill();

    // Detailed Hats
    ctx.strokeStyle = '#182233';
    ctx.lineWidth = 1.5;
    if (hat.id === 0) {
      // Woven Vietnamese Nón Lá with chin strap
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bx - 4, -38);
      ctx.quadraticCurveTo(bx, -27, bx + 4, -38);
      ctx.stroke();
      ctx.fillStyle = '#f4d37e';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(bx - 16, -37);
      ctx.quadraticCurveTo(bx, -54, bx + 16, -37);
      ctx.quadraticCurveTo(bx, -35, bx - 16, -37);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(180, 120, 40, 0.45)';
      ctx.beginPath();
      ctx.moveTo(bx - 10, -40);
      ctx.lineTo(bx + 10, -40);
      ctx.stroke();
    } else if (hat.id === 1) {
      // Curved Red Baseball Cap
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(bx, -38, 8.8, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.ellipse(bx + 8, -38, 6.5, 2.2, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(bx + 2, -41.5, 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (hat.id === 2) {
      // White & Gold Naval Captain Hat
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(bx - 10, -43);
      ctx.quadraticCurveTo(bx, -49, bx + 11, -43);
      ctx.lineTo(bx + 8, -37);
      ctx.lineTo(bx - 8, -37);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(bx - 8, -40, 16, 3.5);
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.ellipse(bx + 6, -37.5, 6, 2, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd859';
      ctx.beginPath();
      ctx.arc(bx + 1, -42.5, 2.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Jeweled Sea King Crown
      ctx.fillStyle = '#ffd859';
      ctx.beginPath();
      ctx.moveTo(bx - 9, -38);
      ctx.lineTo(bx - 10, -48);
      ctx.lineTo(bx - 4, -43);
      ctx.lineTo(bx, -51);
      ctx.lineTo(bx + 4, -43);
      ctx.lineTo(bx + 10, -48);
      ctx.lineTo(bx + 9, -38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(bx, -42, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(bx - 5.5, -41.5, 1.5, 0, Math.PI * 2);
      ctx.arc(bx + 5.5, -41.5, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- 2. Detailed Multi-Tier Vessels ---
    ctx.strokeStyle = '#161f2e';
    ctx.lineWidth = 1.8;
    if (vessel.id === 0) {
      // Curved Wooden Rowboat with planks, gunwale rim & resting oar
      ctx.fillStyle = '#9a6230';
      ctx.beginPath();
      ctx.moveTo(-32, -9);
      ctx.quadraticCurveTo(0, -5, 34, -10);
      ctx.quadraticCurveTo(28, 9, 16, 10);
      ctx.lineTo(-18, 10);
      ctx.quadraticCurveTo(-29, 8, -32, -9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Plank grain & rim
      ctx.strokeStyle = '#5c3415';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-26, 0);
      ctx.quadraticCurveTo(0, 2, 27, -1);
      ctx.moveTo(-22, 5);
      ctx.quadraticCurveTo(0, 6.5, 22, 4.5);
      ctx.stroke();
      ctx.fillStyle = '#c48a4e';
      ctx.fillRect(-32, -10, 66, 3.5);
      // Small wooden oar tucked at stern
      ctx.strokeStyle = '#d4a359';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-14, -7);
      ctx.lineTo(-34, 4);
      ctx.stroke();
    } else if (vessel.id === 1) {
      // Sleek Red & White Speedboat with Windshield & Outboard Engine
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-36, -8);
      ctx.lineTo(24, -10);
      ctx.quadraticCurveTo(42, -11, 44, -4);
      ctx.quadraticCurveTo(34, 9, 18, 10);
      ctx.lineTo(-32, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Racing red stripe
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(-34, -3);
      ctx.lineTo(39, -5);
      ctx.lineTo(35, 1);
      ctx.lineTo(-33, 2);
      ctx.closePath();
      ctx.fill();
      // Tinted windshield
      ctx.fillStyle = 'rgba(56, 189, 248, 0.8)';
      ctx.beginPath();
      ctx.moveTo(12, -10);
      ctx.lineTo(22, -20);
      ctx.lineTo(28, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Outboard engine
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.roundRect(-42, -14, 9, 18, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-41, -13, 7, 4);
    } else if (vessel.id === 2) {
      // Deep-Sea Fishing Trawler with Cabin, Radar, Lifebuoy & Bow Lamp
      // Wheelhouse cabin
      ctx.fillStyle = '#f1f5f9';
      ctx.beginPath();
      ctx.roundRect(-35, -34, 24, 24, [4, 4, 0, 0]);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(-31, -29, 8, 9);
      ctx.fillRect(-20, -29, 7, 9);
      // Roof radar mast
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-23, -34);
      ctx.lineTo(-23, -44);
      ctx.moveTo(-28, -42);
      ctx.lineTo(-18, -42);
      ctx.stroke();
      // Heavy navy & red waterline hull
      ctx.fillStyle = '#1e40af';
      ctx.strokeStyle = '#161f2e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-42, -11);
      ctx.lineTo(36, -13);
      ctx.quadraticCurveTo(47, -14, 46, -4);
      ctx.lineTo(34, 10);
      ctx.lineTo(-37, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-38, 4, 74, 5);
      // Orange lifebuoy on hull
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-16, -2, 4.5, 0, Math.PI * 2);
      ctx.stroke();
      // Warm bow headlight
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(41, -10, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Royal Gold & Pearl Yacht with Upper Deck, Panoramic Glass & Fluttering Pennant
      // Upper luxury lounge
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-38, -12);
      ctx.lineTo(-30, -32);
      ctx.lineTo(-6, -32);
      ctx.lineTo(4, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Panoramic cyan cabin glass
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.moveTo(-32, -16);
      ctx.lineTo(-26, -28);
      ctx.lineTo(-8, -28);
      ctx.lineTo(-2, -16);
      ctx.closePath();
      ctx.fill();
      // Fluttering gold pennant on roof
      ctx.strokeStyle = '#ffd859';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-22, -32);
      ctx.lineTo(-22, -45);
      ctx.stroke();
      ctx.fillStyle = '#ffd859';
      ctx.beginPath();
      ctx.moveTo(-22, -45);
      ctx.lineTo(-36, -41 + Math.sin(clock * 8) * 2.5);
      ctx.lineTo(-22, -37);
      ctx.closePath();
      ctx.fill();
      // Sculpted pearl yacht hull + gold trim
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#161f2e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-44, -12);
      ctx.lineTo(38, -15);
      ctx.quadraticCurveTo(54, -16, 52, -5);
      ctx.quadraticCurveTo(42, 10, 26, 11);
      ctx.lineTo(-39, 11);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffd859';
      ctx.fillRect(-41, -6, 86, 4.5);
      // Porthole lights
      ctx.fillStyle = '#38bdf8';
      for (let px = -28; px <= 16; px += 14) {
        ctx.beginPath();
        ctx.arc(px, 2, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  // --- Rich Underwater Scenery: Rocks, Corals, Seaweed, Shipwreck & Long Cung Palace ---
  function drawUnderwaterWorld(spot) {
    // 1. Distant Underwater Silhouette: Long Cung Palace (Abyss / Storm) or Sunken Ship (Night / Coral)
    if (spot.id === 'abyss' || spot.id === 'storm') {
      const px = 215, py = H - 102;
      ctx.save();
      ctx.globalAlpha = spot.id === 'abyss' ? 0.85 : 0.45;
      // Glowing aura behind Dragon Palace (Long Cung)
      const pg = ctx.createRadialGradient(px, py - 55, 10, px, py - 55, 115);
      pg.addColorStop(0, 'rgba(255, 216, 89, 0.28)');
      pg.addColorStop(0.5, 'rgba(34, 211, 238, 0.16)');
      pg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(px, py - 55, 115, 0, Math.PI * 2);
      ctx.fill();

      // Palace stone base platform
      ctx.fillStyle = '#132847';
      ctx.fillRect(px - 88, py - 12, 176, 22);
      // Pillars (crimson & gold)
      for (const ox of [-64, -32, 32, 64]) {
        ctx.fillStyle = '#7f1d1d';
        ctx.fillRect(px + ox - 4, py - 56, 8, 44);
        ctx.fillStyle = '#eab308';
        ctx.fillRect(px + ox - 5, py - 58, 10, 4);
      }
      // Glowing Palace Gate & Pearl
      ctx.fillStyle = '#0e7490';
      ctx.beginPath();
      ctx.arc(px, py - 12, 22, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(px, py - 38, 6 + Math.sin(clock * 3) * 1.2, 0, Math.PI * 2);
      ctx.fill();
      // Lower curved pagoda roof
      ctx.fillStyle = '#1e3a5f';
      ctx.strokeStyle = '#ffd859';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px - 96, py - 54);
      ctx.quadraticCurveTo(px - 70, py - 66, px - 52, py - 74);
      ctx.lineTo(px + 52, py - 74);
      ctx.quadraticCurveTo(px + 70, py - 66, px + 96, py - 54);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Upper pavilion tier + roof
      ctx.fillStyle = '#172e4f';
      ctx.fillRect(px - 36, py - 98, 72, 24);
      ctx.fillStyle = '#1e3a5f';
      ctx.beginPath();
      ctx.moveTo(px - 56, py - 94);
      ctx.quadraticCurveTo(px, py - 124, px + 56, py - 94);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Golden dragon spire finial
      ctx.fillStyle = '#ffd859';
      ctx.beginPath();
      ctx.arc(px, py - 114, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (spot.id === 'night' || spot.id === 'coral') {
      // Sunken wooden shipwreck hull silhouette on seabed
      ctx.save();
      ctx.globalAlpha = 0.42;
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(260, H - 94);
      ctx.lineTo(368, H - 108);
      ctx.lineTo(352, H - 80);
      ctx.lineTo(270, H - 80);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(318, H - 100);
      ctx.lineTo(310, H - 165);
      ctx.moveTo(290, H - 140);
      ctx.lineTo(334, H - 148);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Layered Seabed Terrain + Boulders
    ctx.fillStyle = '#071524';
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, H - 94);
    ctx.quadraticCurveTo(105, H - 118, 215, H - 96);
    ctx.quadraticCurveTo(330, H - 120, W, H - 90);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Sculpted Seabed Rocks (left & right clusters)
    const rocks = [
      [34, H - 92, 26, 15, '#1b3554'],
      [62, H - 88, 18, 11, '#24456b'],
      [355, H - 92, 30, 17, '#1b3554'],
      [392, H - 86, 22, 13, '#24456b'],
      [175, H - 88, 20, 10, '#162d47']
    ];
    rocks.forEach(([rx, ry, rw, rh, col]) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(rx, ry, rw, rh, 0, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = 'rgba(145, 212, 255, 0.14)';
      ctx.beginPath();
      ctx.ellipse(rx - rw * 0.2, ry - rh * 0.45, rw * 0.4, rh * 0.22, -0.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // 3. Vibrant Multi-Species Coral Reefs (present across ocean maps, rich colors!)
    const coralSets = spot.id === 'village'
      ? [[48, '#4ade80'], [372, '#34d399']]
      : [[42, '#fb7185'], [104, '#f59e0b'], [285, '#c084fc'], [348, '#f43f5e'], [396, '#22d3ee']];
    coralSets.forEach(([cx, col], idx) => {
      const cy = H - 88 - (idx % 2) * 4;
      ctx.strokeStyle = col;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - 28);
      ctx.moveTo(cx, cy - 12);
      ctx.lineTo(cx - 11, cy - 24);
      ctx.moveTo(cx, cy - 16);
      ctx.lineTo(cx + 11, cy - 27);
      ctx.stroke();
      // Glowing coral polyps
      ctx.fillStyle = '#fff';
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.arc(cx, cy - 29, 2, 0, Math.PI * 2);
      ctx.arc(cx - 11, cy - 25, 1.8, 0, Math.PI * 2);
      ctx.arc(cx + 11, cy - 28, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    // Seafloor Starfish & Pearl Clam
    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.arc(146, H - 88, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(245, H - 90, 4, 0, Math.PI * 2);
    ctx.fill();

    // 4. Multi-Layer Swaying Seaweed Forest
    for (let sx = 14; sx < W; sx += 30) {
      const sway = Math.sin(clock * (2.0 + currentWeather.wind * 0.5) + sx * 0.12) * 7;
      const hWeed = 42 + (sx % 4) * 14;
      ctx.beginPath();
      ctx.moveTo(sx, H - 84);
      ctx.quadraticCurveTo(sx + sway, H - 84 - hWeed * 0.55, sx + sway * 1.4, H - 84 - hWeed);
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.strokeStyle = spot.id === 'abyss' ? '#4c1d95' : (sx % 2 === 0 ? '#15803d' : '#22c55e');
      ctx.stroke();
    }
  }

  // --- Main Render ---
  function render() {
    const spot = currentSpot();
    ctx.clearRect(0, 0, W, H);

    // 1. Sky
    const sky = ctx.createLinearGradient(0, 0, 0, WATER_Y);
    sky.addColorStop(0, spot.skyTop);
    sky.addColorStop(0.58, spot.skyMid);
    sky.addColorStop(1, spot.skyBot);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, WATER_Y);

    if (spot.id === 'night' || spot.id === 'abyss') {
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 36; i++) {
        const sx = (i * 73) % W;
        const sy = 20 + (i * 31) % (WATER_Y - 70);
        ctx.globalAlpha = 0.25 + 0.65 * Math.abs(Math.sin(clock * 1.8 + i));
        ctx.fillRect(sx, sy, 2, 2);
      }
      ctx.globalAlpha = 1;
    }

    // Sun / Moon
    const sunX = 344, sunY = 124;
    if (spot.id !== 'storm') {
      const halo = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 64);
      halo.addColorStop(0, spot.sunColor);
      halo.addColorStop(0.35, spot.reflectColor);
      halo.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 64, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = spot.sunColor;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 20, 0, Math.PI * 2);
      ctx.fill();
    }

    // Clouds accelerated by wind
    const cloudSpd = 6 + currentWeather.wind * 18;
    ctx.fillStyle = (spot.id === 'night' || spot.id === 'storm' || spot.id === 'abyss')
      ? 'rgba(180,215,255,0.14)' : 'rgba(255,255,255,0.75)';
    for (let c = 0; c < 3; c++) {
      const cx = ((clock * (cloudSpd + c * 4) + c * 170) % (W + 120)) - 60;
      const cy = 108 + c * 20;
      ctx.beginPath();
      ctx.arc(cx, cy, 13, 0, Math.PI * 2);
      ctx.arc(cx + 16, cy - 5, 17, 0, Math.PI * 2);
      ctx.arc(cx + 34, cy, 12, 0, Math.PI * 2);
      ctx.fill();
    }

    // Wind streaks in sky
    ctx.strokeStyle = 'rgba(225, 245, 255, 0.35)';
    ctx.lineWidth = 1.5;
    for (const ws of windStreaks) {
      ctx.globalAlpha = ws.alpha;
      ctx.beginPath();
      ctx.moveTo(ws.x, ws.y);
      ctx.lineTo(ws.x + ws.len, ws.y - 4);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Ambient gliding seagulls / countryside birds
    if (skyBirds.length > 0 && currentWeather.id !== 'storm') {
      ctx.strokeStyle = spot.id === 'sunset' ? 'rgba(65, 24, 48, 0.72)' : 'rgba(248, 252, 255, 0.85)';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      for (const b of skyBirds) {
        const flap = Math.sin(clock * 7.5 + b.wingPhase) * 4.2 * b.scale;
        const s = 6.5 * b.scale;
        ctx.beginPath();
        ctx.moveTo(b.x - s, b.y + flap);
        ctx.quadraticCurveTo(b.x - s * 0.4, b.y - 3 * b.scale, b.x, b.y);
        ctx.quadraticCurveTo(b.x + s * 0.4, b.y - 3 * b.scale, b.x + s, b.y + flap);
        ctx.stroke();
      }
    }

    // Distinct Shore Scenery
    drawSpotShoreScenery(spot);

    // Night & Twilight Fireflies near shore
    if (fireflies.length > 0 && currentWeather.rainCount === 0) {
      for (const ff of fireflies) {
        const glow = 0.25 + 0.75 * Math.abs(Math.sin(clock * 2.4 * ff.spd + ff.p));
        const fx = ff.x + Math.sin(clock * 1.1 + ff.p) * 8;
        const fy = ff.y + Math.cos(clock * 1.4 + ff.p) * 5;
        ctx.fillStyle = `rgba(254, 240, 138, ${glow * 0.9})`;
        ctx.beginPath();
        ctx.arc(fx, fy, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(250, 204, 21, ${glow * 0.28})`;
        ctx.beginPath();
        ctx.arc(fx, fy, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. Deep Underwater Gradient
    const water = ctx.createLinearGradient(0, WATER_Y, 0, H);
    water.addColorStop(0, spot.waterTop);
    water.addColorStop(0.45, spot.waterMid);
    water.addColorStop(1, spot.waterBot);
    ctx.fillStyle = water;
    ctx.fillRect(0, WATER_Y, W, H - WATER_Y);

    // Shimmering reflection
    ctx.fillStyle = spot.reflectColor;
    for (let r = 0; r < 6; r++) {
      const rw = 40 - r * 5 + Math.sin(clock * 3 + r) * 5;
      ctx.fillRect(sunX - rw / 2 + Math.sin(clock * 2 + r) * 4, WATER_Y + 6 + r * 9, rw, 3);
    }

    // Underwater God Rays
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    for (let r = 0; r < 4; r++) {
      const rx = 50 + r * 115 + Math.sin(clock * 0.8 + r) * 14;
      ctx.beginPath();
      ctx.moveTo(rx, WATER_Y);
      ctx.lineTo(rx + 28, WATER_Y);
      ctx.lineTo(rx + 85, H);
      ctx.lineTo(rx + 20, H);
      ctx.closePath();
      ctx.fill();
    }

    // Glowing Plankton / Deep Sea Motes
    for (const m of motes) {
      ctx.fillStyle = spot.id === 'abyss' ? 'rgba(192, 132, 252, 0.55)' : 'rgba(130, 230, 255, 0.42)';
      ctx.globalAlpha = 0.2 + 0.45 * Math.abs(Math.sin(clock * 1.6 + m.p));
      ctx.beginPath();
      ctx.arc(m.x + Math.sin(clock + m.p) * 6, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Seabed + Rocks + Corals + Shipwreck / Long Cung Palace + Seaweed
    drawUnderwaterWorld(spot);

    // Bubbles
    ctx.strokeStyle = 'rgba(200, 240, 255, 0.42)';
    ctx.lineWidth = 1;
    for (const b of bubbles) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 3. Swimming Fish & Map Bosses (scaled by map & specimen size!)
    ctx.imageSmoothingEnabled = false;
    for (const f of fishPool) {
      const img = sprites.fish[f.def.id];
      if (!img) continue;
      const fw = 32 * f.sizeScale;
      const fh = 24 * f.sizeScale;
      const wiggleFreq = f.fleeing ? 22 : (f.isBoss ? 6 : 8);
      const wiggleAmp = f.fleeing ? 0.09 : 0.04;
      const wiggle = 1 + Math.sin(clock * wiggleFreq + f.phase) * wiggleAmp;

      // Panic bubble stream behind fleeing small fish
      if (f.fleeing) {
        ctx.fillStyle = 'rgba(220, 246, 255, 0.55)';
        for (let k = 1; k <= 3; k++) {
          ctx.beginPath();
          ctx.arc(f.x - f.dir * (fw * 0.4 + k * 9), f.y + Math.sin(clock * 18 + k) * 3, 2.6 - k * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Dramatic Boss Aura + Orbiting Energy + Crown + Nameplate
      if (f.isBoss && f.bossCfg) {
        const pulse = 1 + Math.sin(clock * 4.5) * 0.12;
        const rad = Math.max(fw, fh) * 0.85 * pulse;
        const ag = ctx.createRadialGradient(f.x, f.y, rad * 0.15, f.x, f.y, rad);
        ag.addColorStop(0, `${f.bossCfg.glow}66`);
        ag.addColorStop(0.55, `${f.bossCfg.aura}33`);
        ag.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(f.x, f.y, rad, 0, Math.PI * 2);
        ctx.fill();

        // Orbiting boss embers
        ctx.fillStyle = f.bossCfg.glow;
        for (let o = 0; o < 4; o++) {
          const ang = clock * 2.6 + o * (Math.PI / 2);
          ctx.beginPath();
          ctx.arc(f.x + Math.cos(ang) * (fw * 0.56), f.y + Math.sin(ang) * (fh * 0.48), 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.save();
      ctx.translate(Math.round(f.x), Math.round(f.y));
      if (f.dir === 1) ctx.scale(-wiggle, 1);
      else ctx.scale(wiggle, 1);
      if (f.isBoss && f.bossCfg) {
        ctx.shadowColor = f.bossCfg.aura;
        ctx.shadowBlur = 24;
      } else if (f.def.rarity === 'mythic') {
        ctx.shadowColor = '#22d3ee';
        ctx.shadowBlur = 18;
      } else if (f.def.rarity === 'legendary') {
        ctx.shadowColor = '#ffd859';
        ctx.shadowBlur = 14;
      } else if (f.def.rarity === 'epic') {
        ctx.shadowColor = '#c084fc';
        ctx.shadowBlur = 10;
      }
      ctx.drawImage(img, -fw / 2, -fh / 2, fw, fh);
      ctx.restore();

      // Golden Crown & Boss Label floating with the Boss
      if (f.isBoss && f.bossCfg) {
        const cx = Math.round(f.x);
        const cy = Math.round(f.y - fh * 0.54 + Math.sin(clock * 5) * 2);
        ctx.fillStyle = '#ffd859';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx - 10, cy);
        ctx.lineTo(cx - 11, cy - 10);
        ctx.lineTo(cx - 5, cy - 5);
        ctx.lineTo(cx, cy - 13);
        ctx.lineTo(cx + 5, cy - 5);
        ctx.lineTo(cx + 11, cy - 10);
        ctx.lineTo(cx + 10, cy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.font = '900 10px -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(7, 19, 32, 0.85)';
        ctx.fillText(`BOSS ${f.bossName}`, cx + 1, Math.round(f.y + fh * 0.56) + 12);
        ctx.fillStyle = f.bossCfg.glow;
        ctx.fillText(`BOSS ${f.bossName}`, cx, Math.round(f.y + fh * 0.56) + 11);
      }
    }

    // 4. Dynamic Storm/Wind Water Surface Waves
    const waveAmp = currentWeather.waveAmp;
    ctx.strokeStyle = currentWeather.storm ? 'rgba(235, 248, 255, 0.85)' : 'rgba(220, 245, 255, 0.65)';
    ctx.lineWidth = currentWeather.storm ? 3.2 : 2.4;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 12) {
      const wy = WATER_Y + Math.sin(clock * (3.2 + currentWeather.wind * 1.4) + x * 0.045) * waveAmp;
      if (x === 0) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();

    // Floating lotus pads in Village
    if (spot.id === 'village') {
      [[48, WATER_Y + 3], [82, WATER_Y + 4], [362, WATER_Y + 3], [392, WATER_Y + 5]].forEach(([px, py], idx) => {
        const bob = Math.sin(clock * 2.5 + idx) * 1.2;
        ctx.fillStyle = '#2e8b47';
        ctx.beginPath();
        ctx.ellipse(px, py + bob, 14, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        if (idx % 2 === 0) {
          ctx.fillStyle = '#ff94b8';
          ctx.beginPath();
          ctx.arc(px, py - 3 + bob, 4, Math.PI, 0);
          ctx.fill();
        }
      });
    }

    // Neighbor map edge hints
    if (phase === 'idle') {
      const prevName = SPOTS[(spot.idx - 1 + SPOTS.length) % SPOTS.length].name;
      const nextName = SPOTS[(spot.idx + 1) % SPOTS.length].name;
      ctx.font = '700 9.5px -apple-system, sans-serif';
      ctx.fillStyle = 'rgba(230, 246, 255, 0.58)';
      ctx.textAlign = 'left';
      ctx.fillText(`‹ ${prevName}`, 8, WATER_Y - 12);
      ctx.textAlign = 'right';
      ctx.fillText(`${nextName} ›`, W - 8, WATER_Y - 12);
    }

    for (const rp of ripples) {
      ctx.strokeStyle = `rgba(210, 245, 255, ${Math.max(0, rp.alpha)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(rp.x, WATER_Y + 2, rp.r, rp.r * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 5. Vessel + Angler with Wave Motion (stabilized by better boats!)
    const stability = 1 - currentBoat().waveResist;
    const bobY = Math.sin(clock * (2.8 + currentWeather.wind)) * (2.2 + waveAmp * 0.45 * stability);
    const tilt = Math.sin(clock * (2.2 + currentWeather.wind)) * (0.035 + waveAmp * 0.012 * stability);
    drawAnglerAndVessel(bobY, tilt);

    // Rod
    const tip = rodTipPos();
    const rod = currentRod();
    ctx.strokeStyle = rod.color;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(boat.x + boat.facing * 10, boat.y - 18 + bobY);
    const bend = phase === 'reeling' ? (hookedFish && hookedFish.isBoss ? 20 : 14) : (phase === 'charging' ? -12 * charge : 0);
    ctx.quadraticCurveTo(boat.x + boat.facing * 26, boat.y - 38 + bend + bobY, tip.x, tip.y + bend + bobY);
    ctx.stroke();

    // 6. Fishing Line + Bobber + Bait (+ Deep Lamp Glow!)
    if (phase !== 'idle' && phase !== 'charging') {
      ctx.strokeStyle = (hookedFish && hookedFish.isBoss) ? 'rgba(255, 224, 130, 0.95)' : 'rgba(240, 250, 255, 0.85)';
      ctx.lineWidth = (hookedFish && hookedFish.isBoss) ? 2.0 : 1.5;
      ctx.beginPath();
      ctx.moveTo(tip.x, tip.y + bend + bobY);
      ctx.lineTo(hook.x, hook.y);
      ctx.stroke();

      if ((phase === 'sinking' || phase === 'reeling') && sprites.angler.bobber) {
        const bBob = phase === 'reeling' ? Math.sin(clock * 26) * 4.5 : Math.sin(clock * 4) * waveAmp * 0.4;
        ctx.drawImage(sprites.angler.bobber, Math.round(hook.x - 16), Math.round(WATER_Y - 18 + bBob), 32, 32);
      }

      if (hasAcc('deeplamp') && hook.y > WATER_Y + 10) {
        const lg = ctx.createRadialGradient(hook.x, hook.y, 4, hook.x, hook.y, 44);
        lg.addColorStop(0, 'rgba(103, 232, 249, 0.45)');
        lg.addColorStop(1, 'rgba(103, 232, 249, 0)');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(hook.x, hook.y, 44, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = state.baitId === 'golden' ? '#ffd859' : (state.baitId === 'shrimp' ? '#fb923c' : '#fb7185');
      ctx.beginPath();
      ctx.arc(hook.x, hook.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0b1d33';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // 7. Rain, Storm Lightning & Boss Arrival Vignette Overlay
    if (currentWeather.rainCount > 0) {
      ctx.strokeStyle = 'rgba(200, 235, 255, 0.45)';
      ctx.lineWidth = 1.2;
      const slant = currentWeather.wind * 5;
      ctx.beginPath();
      for (const rd of rainDrops) {
        ctx.moveTo(rd.x, rd.y);
        ctx.lineTo(rd.x - slant, rd.y + rd.len);
      }
      ctx.stroke();
    }
    if (lightningAlpha > 0.01) {
      ctx.fillStyle = `rgba(225, 242, 255, ${lightningAlpha * 0.42})`;
      ctx.fillRect(0, 0, W, H);
      if (lightningBolt && lightningAlpha > 0.25) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${lightningAlpha})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        lightningBolt.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
        ctx.stroke();
      }
    }
    if (bossAlertFlash > 0.01) {
      const vg = ctx.createRadialGradient(W / 2, H / 2, W * 0.28, W / 2, H / 2, H * 0.6);
      vg.addColorStop(0, 'rgba(239, 68, 68, 0)');
      vg.addColorStop(1, `rgba(239, 68, 68, ${bossAlertFlash * 0.36})`);
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    }

    // 8. Dynamic Scaling Reeling Bar (x2 difficulty & Boss surge indicator!)
    if (phase === 'reeling' && hookedFish) {
      const isBoss = !!hookedFish.isBoss;
      const tx = W - 64;
      const th = reel.trackH;
      const ty = Math.max(145, Math.min(300, 440 - th / 2));
      const tw = 30;

      ctx.fillStyle = isBoss ? 'rgba(32, 10, 22, 0.92)' : 'rgba(9, 24, 42, 0.9)';
      ctx.beginPath();
      ctx.roundRect(tx - 10, ty - 28, tw + 30, th + 38, 14);
      ctx.fill();
      ctx.strokeStyle = reel.surgeActive > 0 ? '#ef4444' : (isBoss ? '#f59e0b' : (th > 280 ? '#ff6b6b' : '#ffd859'));
      ctx.lineWidth = isBoss || reel.surgeActive > 0 ? 2.6 : 2;
      ctx.stroke();

      ctx.fillStyle = isBoss ? '#fde047' : (th > 280 ? '#ff8787' : '#ffd859');
      ctx.font = '900 9.5px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(reel.surgeActive > 0 ? 'VÙNG VẪY!' : reel.sizeLabel, tx + 5, ty - 10);

      ctx.fillStyle = '#0c2745';
      ctx.fillRect(tx, ty, tw, th);

      const effectiveBarH = getReelBarFrac(th) * th;
      const barY = ty + th - (reel.barPos * th) - effectiveBarH;
      ctx.fillStyle = 'rgba(74, 222, 128, 0.84)';
      ctx.fillRect(tx + 2, barY, tw - 4, effectiveBarH);
      ctx.strokeStyle = '#dcfce7';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(tx + 2, barY, tw - 4, effectiveBarH);

      const fishY = ty + th - reel.fishPos * th;
      const fImg = sprites.fish[hookedFish.def.id];
      if (fImg) ctx.drawImage(fImg, tx - 1, fishY - 12, 32, 24);

      const px = tx + tw + 6;
      ctx.fillStyle = '#172a40';
      ctx.fillRect(px, ty, 8, th);
      const fillH = Math.round((reel.progress / 100) * th);
      ctx.fillStyle = reel.progress > 65 ? '#4ade80' : (reel.progress > 30 ? '#ffd859' : '#ff6b6b');
      ctx.fillRect(px + 1, ty + th - fillH, 6, fillH);
    }

    // 9. ASF VFX & Floaters
    for (const fx of activeFX) {
      const clip = sprites.fx.meta.clips[fx.clipName];
      const img = sprites.fx.imgs[clip.frames[fx.frameIdx]];
      if (img) {
        const s = 64 * fx.scale;
        ctx.drawImage(img, Math.round(fx.x - s / 2), Math.round(fx.y - s / 2), s, s);
      }
    }

    ctx.font = '800 13px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    for (const fl of floaters) {
      ctx.globalAlpha = Math.min(1, fl.life / fl.maxLife);
      ctx.fillStyle = '#071320';
      ctx.fillText(fl.text, Math.round(fl.x) + 1, Math.round(fl.y) + 1);
      ctx.fillStyle = fl.color;
      ctx.fillText(fl.text, Math.round(fl.x), Math.round(fl.y));
    }
    ctx.globalAlpha = 1;
  }

  // --- HUD & Bottom Sheets ---
  function updateHUD() {
    const sp = currentSpot();
    spotIcoEl.innerHTML = ICONS[sp.icon];
    spotLabel.textContent = sp.name;
    spotBonus.textContent = `Cỡ x${sp.sizeMult} • Hiếm x${sp.rareBonus}`;
    goldVal.textContent = String(state.gold);
    rodVal.textContent = currentRod().name;

    weatherIco.innerHTML = ICONS[currentWeather.icon];
    weatherVal.textContent = currentWeather.name;

    const b = currentBait();
    document.getElementById('bait-ico').innerHTML = ICONS[b.icon];
    quickBaitIco.innerHTML = ICONS[b.icon];
    if (b.id === 'worm') {
      baitVal.textContent = 'Giun (∞)';
      quickBaitBadge.textContent = '∞';
    } else {
      const cnt = state.baitCounts[b.id] || 0;
      baitVal.textContent = `${b.name} (${cnt})`;
      quickBaitBadge.textContent = String(cnt);
    }

    streakVal.textContent = String(state.streak);
    basketBadge.textContent = String(state.basket.length);
    basketBadge.classList.toggle('hidden', state.basket.length === 0);
    dexBadge.textContent = `${Object.keys(state.dex).length}/${FISH_DB.length}`;
    btnSound.innerHTML = soundOn ? ICONS.soundOn : ICONS.soundOff;
  }

  function cycleBait() {
    const order = ['worm', 'shrimp', 'golden'];
    const cur = order.indexOf(state.baitId);
    for (let step = 1; step <= order.length; step++) {
      const next = order[(cur + step) % order.length];
      if (next === 'worm' || (state.baitCounts[next] || 0) > 0) {
        state.baitId = next;
        updateHUD();
        saveState();
        showStatus(`Đã đổi sang ${currentBait().name}`);
        return;
      }
    }
  }

  function openSheet(iconKey, title, builder) {
    sheetIco.innerHTML = ICONS[iconKey] || '';
    sheetTitle.textContent = title;
    sheetBody.innerHTML = '';
    builder(sheetBody);
    sheetBackdrop.classList.remove('hidden');
  }

  function closeSheet() { sheetBackdrop.classList.add('hidden'); }

  function openBasketSheet() {
    openSheet('basket', 'Giỏ Cá Của Bạn', c => {
      if (state.basket.length === 0) {
        c.innerHTML = '<p style="text-align:center;padding:28px 12px;color:#9bc4e8;font-size:13px;">Giỏ cá đang trống. Hãy ném cần và chinh phục biển khơi!</p>';
        return;
      }
      let total = 0;
      state.basket.forEach((item, idx) => {
        const def = FISH_MAP[item.fishId];
        const r = item.isBoss
          ? { label: 'BOSS', bg: 'linear-gradient(90deg, #ef4444, #f59e0b)', color: '#fff' }
          : RARITY_STYLE[def.rarity];
        const displayName = item.isBoss && item.bossName ? item.bossName : def.name;
        total += item.price;
        const card = document.createElement('div');
        card.className = item.isBoss ? 'sheet-card boss-card' : 'sheet-card';
        card.innerHTML = `
          <div class="card-art"><img src="assets/fish/base/frames/${def.id}.png" alt="${displayName}"></div>
          <div class="card-info">
            <h4>${displayName} <span class="rarity-pill" style="background:${r.bg};color:${r.color};margin:0;">${r.label}</span></h4>
            <p>Nặng ${item.kg} kg</p>
          </div>
          <button class="act-btn gold">+${item.price} Xu</button>
        `;
        card.querySelector('button').addEventListener('click', () => {
          state.gold += item.price;
          state.basket.splice(idx, 1);
          SFX.coin();
          updateHUD();
          saveState();
          openBasketSheet();
        });
        c.appendChild(card);
      });

      const sellAll = document.createElement('button');
      sellAll.className = 'act-btn green full-btn';
      sellAll.textContent = `Bán tất cả (+${total} Xu)`;
      sellAll.addEventListener('click', () => {
        state.gold += total;
        state.basket = [];
        SFX.coin();
        updateHUD();
        saveState();
        closeSheet();
        showStatus(`Đã bán hết cá, nhận +${total} Xu!`);
      });
      c.appendChild(sellAll);
    });
  }

  function openShopSheet() {
    openSheet('shop', 'Cửa Hàng Trang Bị', c => {
      const tabs = [
        { id: 'rod',    label: 'Cần câu',  icon: 'rod' },
        { id: 'bait',   label: 'Mồi câu',  icon: 'shrimp' },
        { id: 'boat',   label: 'Thuyền',   icon: 'boat' },
        { id: 'hat',    label: 'Nón',      icon: 'hat' },
        { id: 'outfit', label: 'Trang phục', icon: 'outfit' },
        { id: 'acc',    label: 'Phụ kiện', icon: 'acc' }
      ];
      const tabBar = document.createElement('div');
      tabBar.className = 'shop-tabs';
      tabs.forEach(t => {
        const b = document.createElement('button');
        b.className = `shop-tab${activeShopTab === t.id ? ' active' : ''}`;
        b.innerHTML = `<span style="width:14px;height:14px;display:inline-flex;">${ICONS[t.icon]}</span>${t.label}`;
        b.addEventListener('click', () => {
          activeShopTab = t.id;
          openShopSheet();
        });
        tabBar.appendChild(b);
      });
      c.appendChild(tabBar);

      const renderTierList = (items, iconKey, ownedArr, equippedId, onEquip, onBuy) => {
        items.forEach(it => {
          const owned = ownedArr.includes(it.id);
          const eq = equippedId === it.id;
          const card = document.createElement('div');
          card.className = 'sheet-card';
          card.innerHTML = `
            <div class="card-art"><div style="width:20px;height:20px;">${ICONS[iconKey]}</div></div>
            <div class="card-info"><h4>${it.name}</h4><p>${it.desc}</p></div>
            <button class="act-btn ${eq ? 'muted' : (owned ? 'blue' : 'gold')}">
              ${eq ? 'Đang dùng' : (owned ? 'Trang bị' : `${it.cost} Xu`)}
            </button>
          `;
          card.querySelector('button').addEventListener('click', () => {
            if (owned) onEquip(it.id);
            else if (state.gold >= it.cost) {
              state.gold -= it.cost;
              onBuy(it.id);
              SFX.coin();
            } else {
              SFX.escape();
              showStatus(`Cần ${it.cost} Xu để mua ${it.name}!`);
              return;
            }
            updateHUD();
            saveState();
            openShopSheet();
          });
          c.appendChild(card);
        });
      };

      if (activeShopTab === 'rod') {
        renderTierList(RODS, 'rod', state.ownedRods, state.rodId, id => { state.rodId = id; }, id => { state.ownedRods.push(id); state.rodId = id; });
      } else if (activeShopTab === 'boat') {
        renderTierList(BOATS, 'boat', state.ownedBoats, state.boatId, id => { state.boatId = id; }, id => { state.ownedBoats.push(id); state.boatId = id; });
      } else if (activeShopTab === 'hat') {
        renderTierList(HATS, 'hat', state.ownedHats, state.hatId, id => { state.hatId = id; }, id => { state.ownedHats.push(id); state.hatId = id; });
      } else if (activeShopTab === 'outfit') {
        renderTierList(OUTFITS, 'outfit', state.ownedOutfits, state.outfitId, id => { state.outfitId = id; }, id => { state.ownedOutfits.push(id); state.outfitId = id; });
      } else if (activeShopTab === 'bait') {
        BAITS.filter(b => b.id !== 'worm').forEach(b => {
          const cnt = state.baitCounts[b.id] || 0;
          const card = document.createElement('div');
          card.className = 'sheet-card';
          card.innerHTML = `
            <div class="card-art"><div style="width:20px;height:20px;">${ICONS[b.icon]}</div></div>
            <div class="card-info"><h4>${b.name} (Có: ${cnt})</h4><p>${b.desc}</p></div>
            <button class="act-btn green">${b.cost} Xu</button>
          `;
          card.querySelector('button').addEventListener('click', () => {
            if (state.gold < b.cost) { SFX.escape(); showStatus('Không đủ Xu!'); return; }
            state.gold -= b.cost;
            state.baitCounts[b.id] = (state.baitCounts[b.id] || 0) + b.qty;
            state.baitId = b.id;
            SFX.coin();
            updateHUD();
            saveState();
            openShopSheet();
          });
          c.appendChild(card);
        });
      } else if (activeShopTab === 'acc') {
        ACCESSORIES.forEach(a => {
          const owned = hasAcc(a.id);
          const card = document.createElement('div');
          card.className = 'sheet-card';
          card.innerHTML = `
            <div class="card-art"><div style="width:20px;height:20px;">${ICONS.acc}</div></div>
            <div class="card-info"><h4>${a.name}</h4><p>${a.desc}</p></div>
            <button class="act-btn ${owned ? 'muted' : 'gold'}">${owned ? 'Đã sở hữu' : `${a.cost} Xu`}</button>
          `;
          card.querySelector('button').addEventListener('click', () => {
            if (owned) return;
            if (state.gold < a.cost) { SFX.escape(); showStatus(`Cần ${a.cost} Xu!`); return; }
            state.gold -= a.cost;
            state.accessories.push(a.id);
            SFX.coin();
            updateHUD();
            saveState();
            openShopSheet();
          });
          c.appendChild(card);
        });
      }
    });
  }

  function openDexSheet() {
    openSheet('dex', `Sổ Tay Cá (${Object.keys(state.dex).length}/${FISH_DB.length})`, c => {
      const grid = document.createElement('div');
      grid.className = 'dex-grid';
      FISH_DB.forEach(f => {
        const rec = state.dex[f.id];
        const r = RARITY_STYLE[f.rarity];
        const card = document.createElement('div');
        card.className = 'dex-card';
        card.style.opacity = rec ? '1' : '0.45';
        card.innerHTML = `
          <img src="assets/fish/base/frames/${f.id}.png" alt="${f.name}">
          <span class="rarity-pill" style="background:${r.bg};color:${r.color};margin:0;">${r.label}</span>
          <h4>${rec ? f.name : '???'}</h4>
          <p>${rec ? `Bắt: ${rec.count} • Max ${rec.maxKg}kg` : `Từ map: ${SPOTS[f.minMap].name}`}</p>
        `;
        grid.appendChild(card);
      });
      c.appendChild(grid);
    });
  }

  function openSpotsSheet() {
    openSheet('map', 'Bản Đồ 6 Vùng Biển', c => {
      SPOTS.forEach(sp => {
        const active = state.spotId === sp.id;
        const boss = MAP_BOSSES[sp.id];
        const diffDisp = +(sp.diffMult * GAME_DIFFICULTY).toFixed(1);
        const card = document.createElement('div');
        card.className = 'sheet-card';
        card.innerHTML = `
          <div class="spot-preview" style="background:linear-gradient(180deg, ${sp.skyTop}, ${sp.skyBot} 55%, ${sp.waterTop} 56%, ${sp.waterBot});">
            <div style="width:24px;height:24px;">${ICONS[sp.icon]}</div>
          </div>
          <div class="card-info">
            <h4>${sp.idx + 1}. ${sp.name}</h4>
            <p>Cỡ cá x${sp.sizeMult} • Khó x${diffDisp} • Hiếm x${sp.rareBonus}</p>
            ${boss ? `<p style="color:#fde047;font-weight:700;">Boss: ${boss.name}</p>` : ''}
          </div>
          <button class="act-btn ${active ? 'muted' : 'blue'}">${active ? 'Đang ở đây' : 'Đi tới'}</button>
        `;
        card.querySelector('button').addEventListener('click', () => {
          state.spotId = sp.id;
          cancelLine();
          pickWeatherForSpot(sp);
          populateWater();
          updateHUD();
          saveState();
          closeSheet();
        });
        c.appendChild(card);
      });
    });
  }

  // --- Touch & Pointer Controls ---
  function bindHoldButton(el, onDown, onUp) {
    el.addEventListener('pointerdown', e => {
      e.preventDefault();
      el.classList.add('pressed');
      onDown();
    });
    const end = () => {
      el.classList.remove('pressed');
      onUp();
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('pointerleave', end);
  }

  bindHoldButton(document.getElementById('btn-left'), () => { touchSteer = -1; }, () => { if (touchSteer === -1) touchSteer = 0; });
  bindHoldButton(document.getElementById('btn-right'), () => { touchSteer = 1; }, () => { if (touchSteer === 1) touchSteer = 0; });

  bindHoldButton(
    btnMainAction,
    () => {
      holdingAction = true;
      if (phase === 'idle') startCharge();
    },
    () => {
      holdingAction = false;
      if (phase === 'charging') releaseCast();
    }
  );

  canvas.addEventListener('pointerdown', e => {
    if (e.button === 2) { cancelLine(); return; }
    holdingAction = true;
    if (phase === 'idle') startCharge();
  });
  window.addEventListener('pointerup', () => {
    if (holdingAction) {
      holdingAction = false;
      if (phase === 'charging') releaseCast();
    }
  });
  canvas.addEventListener('contextmenu', e => e.preventDefault());

  window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (e.code === 'Space') {
      e.preventDefault();
      if (!holdingAction && phase === 'idle') startCharge();
      holdingAction = true;
    } else if (e.code === 'KeyR') {
      cancelLine();
    } else if (e.code === 'Escape') {
      closeSheet();
    }
  });
  window.addEventListener('keyup', e => {
    keys[e.code] = false;
    if (e.code === 'Space') {
      holdingAction = false;
      if (phase === 'charging') releaseCast();
    }
  });

  // UI Buttons
  document.getElementById('btn-cycle-bait').addEventListener('click', cycleBait);
  document.getElementById('btn-cancel').addEventListener('click', cancelLine);
  document.getElementById('btn-basket').addEventListener('click', openBasketSheet);
  document.getElementById('btn-shop').addEventListener('click', openShopSheet);
  document.getElementById('btn-dex').addEventListener('click', openDexSheet);
  document.getElementById('btn-spots').addEventListener('click', openSpotsSheet);
  document.getElementById('btn-spot-pill').addEventListener('click', openSpotsSheet);
  btnSound.addEventListener('click', () => {
    soundOn = !soundOn;
    if (soundOn) unlockAudio();
    else Ambient.sync(currentSpot(), currentWeather);
    updateHUD();
  });
  sheetClose.addEventListener('click', closeSheet);
  sheetBackdrop.addEventListener('click', e => { if (e.target === sheetBackdrop) closeSheet(); });
  catchCloseBtn.addEventListener('click', () => {
    clearTimeout(catchTimer);
    catchOverlay.classList.add('hidden');
  });

  // --- Loop with Background Auto-Pause ---
  let paused = false;
  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
    if (!paused) lastT = performance.now();
    Ambient.sync(currentSpot(), currentWeather);
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  let lastT = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    if (!paused) {
      update(dt);
      render();
    }
    requestAnimationFrame(loop);
  }

  async function init() {
    await loadASFAssets();
    pickWeatherForSpot(currentSpot());
    populateWater();
    updateHUD();
    syncActionButton();
    requestAnimationFrame(loop);
  }

  init().catch(err => console.error(err));
})();
