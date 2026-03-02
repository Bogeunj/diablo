const SAVE_KEY = "project_diablo_idle_v1";
const SAVE_VERSION = 2;

const rarityOrder = ["common", "magic", "rare", "unique"];
const rarityColor = {
  common: "#a2a8b7",
  magic: "#5ea5ff",
  rare: "#f4bc52",
  unique: "#f88631",
};

const FX_QUALITY = {
  HIGH: "high",
  LOW: "low",
};

const fxPresetByQuality = {
  [FX_QUALITY.HIGH]: {
    shakeScale: 1,
    particleScale: 1,
    maxBloodSparks: 320,
    levelUpLifeScale: 1,
  },
  [FX_QUALITY.LOW]: {
    shakeScale: 0.58,
    particleScale: 0.42,
    maxBloodSparks: 120,
    levelUpLifeScale: 0.72,
  },
};

const JUICE_PROFILE = {
  hit: { shake: 2.2, cooldown: 0.05, sparks: 6, intensity: 1 },
  crit: { shake: 3.6, cooldown: 0.08, sparks: 10, intensity: 1.4 },
  kill: { shake: 3.8, cooldown: 0.12, sparks: 12, intensity: 1.4 },
  levelUp: { shake: 4.4, cooldown: 0.3 },
  enemyHit: { shake: 1.8, cooldown: 0.06 },
};

const JUICE_TONE = {
  hit: [197, 62, 77],
  crit: [255, 214, 138],
  kill: [247, 190, 91],
  drop: [255, 208, 121],
  levelUp: [236, 214, 130],
  targetNow: [244, 169, 94],
  targetNext: [143, 180, 230],
};

const AUTO_FX_GUARD = {
  triggerAverageDt: 0.032,
  triggerDuration: 2.4,
  smoothing: 0.08,
  recoveryDecay: 0.55,
};

const LEVEL_ASSIST = {
  minDamageBase: 7,
  minDamagePerLevel: 1.25,
  maxDamageBoost: 0.62,
  maxEnemyDamageReduce: 0.38,
};

const RESPAWN_GRACE = {
  duration: 8,
  outgoingBoost: 0.2,
  incomingReduce: 0.15,
  moveBoost: 0.72,
};

const SURVIVAL_TUNING = {
  baseHp: 168,
  hpPerLevel: 23,
  incomingDamageScale: 0.6,
};

const COIN_RECLAIM = {
  duration: 1.2,
  pullSpeed: 520,
};

const SPAWN_AREA = {
  minX: 64,
  maxX: 756,
  minY: 68,
  maxY: 364,
};

const RESPAWN_POINT = {
  x: 410,
  y: 88,
};

const PACK_ZONES = [
  { name: "이끼 절벽", x: 640, y: 120, spread: 72 },
  { name: "울창한 공터", x: 700, y: 280, spread: 66 },
  { name: "고목 숲길", x: 500, y: 320, spread: 70 },
  { name: "풀숲 계곡", x: 560, y: 176, spread: 58 },
];

const SPAWN_RANDOMNESS = {
  candidates: 10,
  minPlayerDistance: 132,
  minRecentDistance: 78,
  recentLimit: 14,
};

const BLADE_CONFIG = {
  orbitBase: 46,
  orbitScale: 2.4,
  hitRadius: 15,
  swingSpeed: 3.2,
  swingScale: 2.1,
  maxBlades: 3,
};

const SOUND_KEY = {
  HIT: "hit",
  CRIT: "crit",
  LEVEL_UP: "levelUp",
  DODGE: "dodge",
  EXECUTE: "execute",
  POISON: "poison",
  RUSH: "rush",
  COIN_DROP: "coinDrop",
  COIN_COLLECT: "coinCollect",
  COIN_RECLAIM: "coinReclaim",
  PLAYER_DEATH: "playerDeath",
  BGM: "bgm",
};

const SOUND_ASSETS = {
  [SOUND_KEY.HIT]: "./assets/audio/sfx_hit_crunch.wav",
  [SOUND_KEY.CRIT]: "./assets/audio/sfx_crit_ping.ogg",
  [SOUND_KEY.LEVEL_UP]: "./assets/audio/sfx_level_up.ogg",
  [SOUND_KEY.DODGE]: "./assets/audio/sfx_dodge_soft.ogg",
  [SOUND_KEY.EXECUTE]: "./assets/audio/sfx_kill_rend.wav",
  [SOUND_KEY.POISON]: "./assets/audio/sfx_poison_pop.ogg",
  [SOUND_KEY.RUSH]: "./assets/audio/sfx_rush_trigger.ogg",
  [SOUND_KEY.COIN_DROP]: "./assets/audio/sfx_coin_drop.ogg",
  [SOUND_KEY.COIN_COLLECT]: "./assets/audio/sfx_coin_collect.ogg",
  [SOUND_KEY.COIN_RECLAIM]: "./assets/audio/sfx_coin_reclaim.ogg",
  [SOUND_KEY.PLAYER_DEATH]: "./assets/audio/sfx_player_death.ogg",
  [SOUND_KEY.BGM]: "./assets/audio/bgm_moss_frontier.ogg",
};

const WORLD_TIER_DEFS = [
  {
    id: "moss_frontier",
    name: "이끼 전초지",
    minLevel: 1,
    clearKills: 38,
    bgm: SOUND_ASSETS[SOUND_KEY.BGM],
    fieldStops: ["#28452f", "#1e3524", "#172918"],
    hazeStops: ["rgba(188,143,84,0.19)", "rgba(58,82,44,0.12)", "rgba(0,0,0,0)"],
    zoneTone: [220, 188, 122],
    zoneDashActive: [8, 6],
    zoneDashIdle: [3, 7],
    zoneAlphaActive: 0.36,
    zoneAlphaIdle: 0.16,
    tuftBase: [45, 88, 58],
    atmosphere: "grove",
    monsterPrefix: "",
    monsterStyle: {
      tintMul: [0.95, 0.94, 0.95],
      tintAdd: [0, 0, 0],
      eyeColor: "rgba(255,206,158,0.8)",
      finColor: "rgba(55,31,35,0.84)",
      armorTint: "rgba(63,33,37,0.95)",
      scale: 1,
      hornScale: 1,
      shadowAlpha: 0.3,
    },
  },
  {
    id: "blight_marsh",
    name: "역병 늪지",
    minLevel: 12,
    clearKills: 48,
    bgm: "./assets/audio/bgm_blight_marsh.ogg",
    fieldStops: ["#34463f", "#233531", "#162625"],
    hazeStops: ["rgba(119,170,132,0.24)", "rgba(73,113,98,0.18)", "rgba(0,0,0,0)"],
    zoneTone: [166, 211, 159],
    zoneDashActive: [7, 4],
    zoneDashIdle: [2, 6],
    zoneAlphaActive: 0.42,
    zoneAlphaIdle: 0.2,
    tuftBase: [67, 103, 79],
    atmosphere: "marsh",
    monsterPrefix: "늪지",
    monsterStyle: {
      tintMul: [0.72, 0.96, 0.74],
      tintAdd: [2, 24, 0],
      eyeColor: "rgba(188,255,171,0.86)",
      finColor: "rgba(30,61,42,0.84)",
      armorTint: "rgba(44,73,54,0.95)",
      scale: 1.03,
      hornScale: 1.12,
      shadowAlpha: 0.34,
    },
  },
  {
    id: "ember_stronghold",
    name: "화염 성채",
    minLevel: 24,
    clearKills: 58,
    bgm: "./assets/audio/bgm_ember_stronghold.ogg",
    fieldStops: ["#4a2b1f", "#301b18", "#1b1115"],
    hazeStops: ["rgba(255,136,86,0.24)", "rgba(156,66,44,0.16)", "rgba(0,0,0,0)"],
    zoneTone: [246, 145, 100],
    zoneDashActive: [10, 5],
    zoneDashIdle: [4, 7],
    zoneAlphaActive: 0.4,
    zoneAlphaIdle: 0.18,
    tuftBase: [103, 61, 45],
    atmosphere: "embers",
    monsterPrefix: "성채",
    monsterStyle: {
      tintMul: [1.03, 0.73, 0.65],
      tintAdd: [28, -10, -18],
      eyeColor: "rgba(255,198,128,0.9)",
      finColor: "rgba(99,29,23,0.82)",
      armorTint: "rgba(112,44,36,0.94)",
      scale: 1.08,
      hornScale: 1.2,
      shadowAlpha: 0.38,
    },
  },
  {
    id: "void_abyss",
    name: "공허 심연",
    minLevel: 36,
    clearKills: 0,
    bgm: "./assets/audio/bgm_void_abyss.ogg",
    fieldStops: ["#1f2849", "#151b34", "#0e1428"],
    hazeStops: ["rgba(132,158,255,0.18)", "rgba(67,89,152,0.14)", "rgba(0,0,0,0)"],
    zoneTone: [150, 181, 255],
    zoneDashActive: [6, 4],
    zoneDashIdle: [2, 5],
    zoneAlphaActive: 0.44,
    zoneAlphaIdle: 0.21,
    tuftBase: [66, 80, 132],
    atmosphere: "void",
    monsterPrefix: "공허",
    monsterStyle: {
      tintMul: [0.7, 0.76, 1.14],
      tintAdd: [-12, -8, 36],
      eyeColor: "rgba(210,226,255,0.92)",
      finColor: "rgba(56,66,131,0.84)",
      armorTint: "rgba(53,70,127,0.95)",
      scale: 1.13,
      hornScale: 1.28,
      shadowAlpha: 0.42,
    },
  },
];

const skillDefs = [
  {
    id: "precise_strike",
    tree: "암살",
    icon: "✦",
    name: "급소 공격",
    desc: "치명타 확률 +5%",
    maxLevel: 5,
    requiredLevel: 1,
    costGold: 0,
    costPoint: 1,
    x: 140,
    y: 240,
    requires: [],
  },
  {
    id: "twin_slash",
    tree: "암살",
    icon: "⫷",
    name: "연속 베기",
    desc: "공격 속도 +12%",
    maxLevel: 3,
    requiredLevel: 1,
    costGold: 0,
    costPoint: 1,
    x: 380,
    y: 120,
    requires: [{ id: "precise_strike", level: 2 }],
  },
  {
    id: "murder_focus",
    tree: "암살",
    icon: "◈",
    name: "살의 집중",
    desc: "기본 피해 +8%",
    maxLevel: 3,
    requiredLevel: 2,
    costGold: 0,
    costPoint: 1,
    x: 380,
    y: 360,
    requires: [{ id: "precise_strike", level: 3 }],
  },
  {
    id: "shadow_dance",
    tree: "그림자",
    icon: "☾",
    name: "그림자 춤",
    desc: "회피 확률 +4%",
    maxLevel: 3,
    requiredLevel: 3,
    costGold: 0,
    costPoint: 1,
    x: 620,
    y: 90,
    requires: [{ id: "twin_slash", level: 1 }],
  },
  {
    id: "venom_edge",
    tree: "독살",
    icon: "⚗",
    name: "독날",
    desc: "적중 시 중독 피해 +10%",
    maxLevel: 3,
    requiredLevel: 3,
    costGold: 0,
    costPoint: 1,
    x: 620,
    y: 390,
    requires: [{ id: "murder_focus", level: 1 }],
  },
  {
    id: "executioner",
    tree: "암살",
    icon: "✚",
    name: "처형",
    desc: "30% 이하 적 추가 피해 +25%",
    maxLevel: 3,
    requiredLevel: 3,
    costGold: 0,
    costPoint: 1,
    x: 860,
    y: 120,
    requires: [{ id: "twin_slash", level: 1 }],
  },
  {
    id: "ambush",
    tree: "암살",
    icon: "†",
    name: "암습",
    desc: "치명타 피해 +20%",
    maxLevel: 2,
    requiredLevel: 3,
    costGold: 0,
    costPoint: 1,
    x: 860,
    y: 280,
    requires: [{ id: "murder_focus", level: 1 }],
  },
  {
    id: "blood_harvest",
    tree: "수확",
    icon: "☠",
    name: "피의 수확",
    desc: "드랍률 +12%, 자석 범위 증가",
    maxLevel: 2,
    requiredLevel: 4,
    costGold: 0,
    costPoint: 1,
    x: 860,
    y: 440,
    requires: [{ id: "venom_edge", level: 1 }],
  },
  {
    id: "killer_instinct",
    tree: "그림자",
    icon: "◉",
    name: "암살자의 직감",
    desc: "공격력 +10%, 회피 확률 +6%",
    maxLevel: 2,
    requiredLevel: 5,
    costGold: 0,
    costPoint: 1,
    x: 1100,
    y: 180,
    requires: [
      { id: "executioner", level: 2 },
      { id: "shadow_dance", level: 1 },
    ],
  },
  {
    id: "phantom_rush",
    tree: "광폭",
    icon: "✹",
    name: "망령 돌진",
    desc: "처치 시 3초간 공격 가속",
    maxLevel: 2,
    requiredLevel: 6,
    costGold: 0,
    costPoint: 1,
    x: 1100,
    y: 360,
    requires: [
      { id: "ambush", level: 2 },
      { id: "venom_edge", level: 2 },
    ],
  },
];

const skillById = Object.fromEntries(skillDefs.map((skill) => [skill.id, skill]));
const TAU = Math.PI * 2;

const IMPACT_LABEL = {
  basic: "기본",
  precise_strike: "급소 공격",
  murder_focus: "살의 집중",
  twin_slash: "연속 베기",
  venom_edge: "독날",
  executioner: "처형",
  ambush: "암습",
  shadow_dance: "그림자 춤",
  blood_harvest: "피의 수확",
  phantom_rush: "망령 돌진",
  respawn: "부활 파동",
  coin_drop: "코인 파열",
  coin_reclaim: "영혼 흡수",
};

const HIT_SOUND_LABEL = {
  basic: "크런치 슬래시",
  precise_strike: "정밀 찌르기",
  murder_focus: "묵직한 강타",
  twin_slash: "이중 크런치",
  venom_edge: "독성 파열",
  executioner: "처형 절단",
  ambush: "암습 관통",
  shadow_dance: "그림자 베기",
  blood_harvest: "수확 베기",
  phantom_rush: "돌진 분쇄",
  respawn: "부활 파동",
  coin_drop: "코인 분출",
  coin_reclaim: "영혼 흡수",
};

const COIN_FLOW_LABEL = {
  idle: "드랍 대기",
  drop: "필드 드랍",
  collect: "근접 획득",
  reclaim: "사망 회수",
  soul_reclaim: "영혼 흡수",
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function toHexChannel(value) {
  return clamp(Math.round(value), 0, 255).toString(16).padStart(2, "0");
}

function rgbToHex(r, g, b) {
  return `#${toHexChannel(r)}${toHexChannel(g)}${toHexChannel(b)}`;
}

function getWorldTierIndexFromLevel(level) {
  const safeLevel = Number.isFinite(level) ? Math.max(1, Math.floor(level)) : 1;
  let index = 0;
  for (let i = 0; i < WORLD_TIER_DEFS.length; i += 1) {
    if (safeLevel < WORLD_TIER_DEFS[i].minLevel) break;
    index = i;
  }
  return index;
}

function getUnlockedWorldTierIndex() {
  if (typeof state !== "object" || !state) return 0;
  const maxIndex = WORLD_TIER_DEFS.length - 1;
  if (!Number.isFinite(state.unlockedWorldTierIndex)) return 0;
  return clamp(Math.floor(state.unlockedWorldTierIndex), 0, maxIndex);
}

function getWorldTier(level = (typeof state === "object" && state ? state.level : 1)) {
  const levelIndex = getWorldTierIndexFromLevel(level);
  const unlockedIndex = getUnlockedWorldTierIndex();
  return WORLD_TIER_DEFS[Math.min(levelIndex, unlockedIndex)] || WORLD_TIER_DEFS[0];
}

function getWorldTierById(tierId) {
  return WORLD_TIER_DEFS.find((tier) => tier.id === tierId) || WORLD_TIER_DEFS[0];
}

function getNextWorldTier() {
  const nextIndex = getUnlockedWorldTierIndex() + 1;
  if (nextIndex >= WORLD_TIER_DEFS.length) return null;
  return WORLD_TIER_DEFS[nextIndex];
}

function getTierKillCount(tierId) {
  if (!state || !state.tierKillCounts || typeof state.tierKillCounts !== "object") return 0;
  const raw = state.tierKillCounts[tierId];
  return Number.isFinite(raw) ? clamp(Math.floor(raw), 0, 999_999) : 0;
}

function tryUnlockNextWorldTier() {
  const unlockedIndex = getUnlockedWorldTierIndex();
  if (unlockedIndex >= WORLD_TIER_DEFS.length - 1) return false;

  const currentTier = WORLD_TIER_DEFS[unlockedIndex];
  const nextTier = WORLD_TIER_DEFS[unlockedIndex + 1];
  const clearGoal = Number.isFinite(currentTier.clearKills) ? Math.max(0, currentTier.clearKills) : 0;
  const clearCount = getTierKillCount(currentTier.id);
  const clearReady = clearGoal <= 0 || clearCount >= clearGoal;
  const levelReady = state.level >= nextTier.minLevel;

  if (!clearReady || !levelReady) return false;

  state.unlockedWorldTierIndex = unlockedIndex + 1;
  pushToast(`전장 해금: ${nextTier.name}`);
  addLog(`전장 해금: ${nextTier.name} (Lv.${nextTier.minLevel}+ 진입 가능)`);
  syncWorldTierState({ announce: true, forcePlay: true });
  return true;
}

function applyMonsterTierVisual(monster, tier = getWorldTier(state.level)) {
  if (!monster || !tier || !tier.monsterStyle) return monster;

  const style = tier.monsterStyle;
  if (!monster.baseColor) {
    monster.baseColor = monster.color || "#74252f";
  }
  const [baseR, baseG, baseB] = hexToRgb(monster.baseColor || monster.color || "#74252f");
  const mul = style.tintMul || [1, 1, 1];
  const add = style.tintAdd || [0, 0, 0];
  const toneShift = Number.isFinite(monster.toneShift) ? monster.toneShift : 0;
  const warmShift = Number.isFinite(monster.warmShift) ? monster.warmShift : 0;
  let r = clamp(baseR * mul[0] + add[0] + toneShift + warmShift * 0.62, 20, 245);
  let g = clamp(baseG * mul[1] + add[1] + toneShift * 0.16 - warmShift * 0.38, 20, 245);
  let b = clamp(baseB * mul[2] + add[2] - toneShift * 0.28 - warmShift * 0.54, 20, 245);

  if (monster.variant === "leech") {
    g = clamp(g + 18, 20, 245);
    b = clamp(b + 24, 20, 245);
  } else if (monster.variant === "mauler") {
    r = clamp(r + 20, 20, 245);
    g = clamp(g - 10, 20, 245);
  } else if (monster.variant === "fang") {
    b = clamp(b + 12, 20, 245);
  } else if (monster.variant === "lurker") {
    g = clamp(g + 10, 20, 245);
  }

  monster.color = rgbToHex(r, g, b);
  monster.secondaryColor = rgbToHex(r * 0.76, g * 0.76, b * 0.76);
  monster.eyeColor = style.eyeColor || null;
  monster.finColor = style.finColor || null;
  monster.armorTint = style.armorTint || null;
  monster.scale = clamp(
    (Number.isFinite(style.scale) ? style.scale : 1)
      + (monster.shape === "brute" ? 0.05 : monster.shape === "stalker" ? -0.03 : 0),
    0.85,
    1.35,
  );
  monster.hornScale = Number.isFinite(style.hornScale) ? style.hornScale : 1;
  if (monster.variant === "fang") monster.hornScale += 0.16;
  if (monster.variant === "mauler") monster.scale += 0.04;
  if (monster.variant === "lurker") monster.scale -= 0.04;
  monster.scale = clamp(monster.scale, 0.82, 1.4);
  monster.hornScale = clamp(monster.hornScale, 0.78, 1.62);
  monster.shadowAlpha = Number.isFinite(style.shadowAlpha) ? style.shadowAlpha : 0.3;
  monster.worldTierId = tier.id;
  return monster;
}

function expForLevel(level) {
  return Math.floor(100 * Math.pow(1.23, level - 1));
}

function getPlayerMaxHpForLevel(level) {
  const safeLevel = Number.isFinite(level) ? Math.max(1, Math.floor(level)) : 1;
  return Math.floor(SURVIVAL_TUNING.baseHp + safeLevel * SURVIVAL_TUNING.hpPerLevel);
}

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function sanitizeFxQuality(value) {
  void value;
  return FX_QUALITY.HIGH;
}

function detectLowSpecMode() {
  if (typeof navigator !== "object" || !navigator) return false;
  const memory = Number.isFinite(navigator.deviceMemory) ? navigator.deviceMemory : null;
  const cpu = Number.isFinite(navigator.hardwareConcurrency) ? navigator.hardwareConcurrency : null;
  const reducedMotion = typeof window === "object"
    && window
    && typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) return true;
  if (memory !== null && memory <= 4) return true;
  if (cpu !== null && cpu <= 4) return true;
  return false;
}

function getDefaultState() {
  const skillLevels = {};
  for (const skill of skillDefs) {
    skillLevels[skill.id] = 0;
  }
  const startingHp = getPlayerMaxHpForLevel(1);

  return {
    level: 1,
    exp: 0,
    expToNext: expForLevel(1),
    skillPoints: 0,
    gold: 0,
    playerHp: startingHp,
    playerMaxHp: startingHp,
    playerX: RESPAWN_POINT.x,
    playerY: RESPAWN_POINT.y,
    wave: 1,
    deathStreak: 0,
    respawnGraceTimer: 0,
    inventory: [makeDagger(1, "common")],
    skills: skillLevels,
    drops: [],
    coins: [],
    monsters: [],
    targetMonsterId: null,
    nextTargetMonsterId: null,
    packZoneIndex: 0,
    packTravelTimer: 0,
    frenzyTimer: 0,
    bladeAngle: rand(0, Math.PI * 2),
    totalCoinsCollected: 0,
    audioSettings: {
      master: 0.85,
      bgm: 0.72,
      sfx: 0.9,
      mute: false,
    },
    unlockedWorldTierIndex: 0,
    tierKillCounts: Object.fromEntries(WORLD_TIER_DEFS.map((tier) => [tier.id, 0])),
    fxQuality: FX_QUALITY.HIGH,
  };
}

function makeDagger(level, rarity) {
  const rarityMult = {
    common: 1,
    magic: 1.23,
    rare: 1.5,
    unique: 1.9,
  }[rarity];
  const damage = Math.round((4 + level * 3.7) * rarityMult);
  const names = {
    common: "낡은 단검",
    magic: "핏빛 단검",
    rare: "어둠 단검",
    unique: "지옥날",
  };

  return {
    id: uid(),
    type: "dagger",
    level,
    rarity,
    name: names[rarity],
    damage,
  };
}

function validateSave(raw) {
  const base = getDefaultState();
  if (!raw || typeof raw !== "object") return base;

  const safeLevel = Number.isFinite(raw.level) ? clamp(Math.floor(raw.level), 1, 999) : base.level;
  const safeExpToNext = Number.isFinite(raw.expToNext)
    ? clamp(Math.floor(raw.expToNext), 20, 10_000_000)
    : expForLevel(safeLevel);

  const safe = {
    ...base,
    level: safeLevel,
    exp: Number.isFinite(raw.exp) ? clamp(Math.floor(raw.exp), 0, safeExpToNext) : base.exp,
    expToNext: safeExpToNext,
    skillPoints: Number.isFinite(raw.skillPoints) ? clamp(Math.floor(raw.skillPoints), 0, 999) : base.skillPoints,
    gold: Number.isFinite(raw.gold) ? clamp(Math.floor(raw.gold), 0, 9_999_999) : base.gold,
    playerHp: Number.isFinite(raw.playerHp) ? clamp(raw.playerHp, 1, 1_000_000) : base.playerHp,
    playerMaxHp: Number.isFinite(raw.playerMaxHp) ? clamp(raw.playerMaxHp, 1, 1_000_000) : base.playerMaxHp,
    playerX: Number.isFinite(raw.playerX) ? clamp(raw.playerX, 40, 780) : base.playerX,
    playerY: Number.isFinite(raw.playerY) ? clamp(raw.playerY, 40, 400) : base.playerY,
    wave: Number.isFinite(raw.wave) ? clamp(Math.floor(raw.wave), 1, 50000) : base.wave,
    deathStreak: Number.isFinite(raw.deathStreak) ? clamp(Math.floor(raw.deathStreak), 0, 50) : base.deathStreak,
    respawnGraceTimer: Number.isFinite(raw.respawnGraceTimer)
      ? clamp(raw.respawnGraceTimer, 0, RESPAWN_GRACE.duration)
      : base.respawnGraceTimer,
    drops: [],
    coins: [],
    monsters: [],
    targetMonsterId: null,
    nextTargetMonsterId: null,
    packZoneIndex: Number.isFinite(raw.packZoneIndex)
      ? clamp(Math.floor(raw.packZoneIndex), 0, PACK_ZONES.length - 1)
      : base.packZoneIndex,
    packTravelTimer: Number.isFinite(raw.packTravelTimer)
      ? clamp(raw.packTravelTimer, 0, 20)
      : base.packTravelTimer,
    frenzyTimer: 0,
    bladeAngle: Number.isFinite(raw.bladeAngle) ? raw.bladeAngle : base.bladeAngle,
    totalCoinsCollected: Number.isFinite(raw.totalCoinsCollected)
      ? clamp(Math.floor(raw.totalCoinsCollected), 0, 9_999_999_999)
      : base.totalCoinsCollected,
    audioSettings: {
      master: Number.isFinite(raw.audioSettings && raw.audioSettings.master)
        ? clamp(raw.audioSettings.master, 0, 1)
        : base.audioSettings.master,
      bgm: Number.isFinite(raw.audioSettings && raw.audioSettings.bgm)
        ? clamp(raw.audioSettings.bgm, 0, 1)
        : 0.72,
      sfx: Number.isFinite(raw.audioSettings && raw.audioSettings.sfx)
        ? clamp(raw.audioSettings.sfx, 0, 1)
        : base.audioSettings.sfx,
      mute: Boolean(raw.audioSettings && raw.audioSettings.mute),
    },
    unlockedWorldTierIndex: Number.isFinite(raw.unlockedWorldTierIndex)
      ? clamp(Math.floor(raw.unlockedWorldTierIndex), 0, WORLD_TIER_DEFS.length - 1)
      : getWorldTierIndexFromLevel(safeLevel),
    tierKillCounts: {},
    fxQuality: FX_QUALITY.HIGH,
  };

  const loadedTierKillCounts = raw.tierKillCounts && typeof raw.tierKillCounts === "object"
    ? raw.tierKillCounts
    : null;
  for (const tier of WORLD_TIER_DEFS) {
    const rawCount = loadedTierKillCounts ? loadedTierKillCounts[tier.id] : 0;
    safe.tierKillCounts[tier.id] = Number.isFinite(rawCount)
      ? clamp(Math.floor(rawCount), 0, 999_999)
      : 0;
  }

  const loadedSkills = raw.skills && typeof raw.skills === "object" ? raw.skills : {};
  for (const skill of skillDefs) {
    const levelRaw = loadedSkills[skill.id];
    safe.skills[skill.id] = Number.isFinite(levelRaw)
      ? clamp(Math.floor(levelRaw), 0, skill.maxLevel)
      : 0;
  }

  if (Array.isArray(raw.inventory)) {
    safe.inventory = raw.inventory
      .filter((item) => item && typeof item === "object" && item.type === "dagger")
      .slice(0, 160)
      .map((item) => {
        const level = Number.isFinite(item.level) ? clamp(Math.floor(item.level), 1, 99) : 1;
        const rarity = rarityOrder.includes(item.rarity) ? item.rarity : "common";
        const dagger = makeDagger(level, rarity);
        dagger.id = typeof item.id === "string" ? item.id : uid();
        return dagger;
      });
  }

  if (Array.isArray(raw.coins)) {
    safe.coins = raw.coins
      .filter((coin) => coin && typeof coin === "object")
      .slice(0, 400)
      .map((coin) => ({
        id: typeof coin.id === "string" ? coin.id : uid(),
        x: Number.isFinite(coin.x) ? clamp(coin.x, 30, 790) : rand(120, 700),
        y: Number.isFinite(coin.y) ? clamp(coin.y, 30, 410) : rand(80, 360),
        vx: Number.isFinite(coin.vx) ? clamp(coin.vx, -800, 800) : 0,
        vy: Number.isFinite(coin.vy) ? clamp(coin.vy, -800, 800) : 0,
        wobble: Number.isFinite(coin.wobble) ? coin.wobble : rand(0, Math.PI * 2),
        value: Number.isFinite(coin.value) ? clamp(Math.floor(coin.value), 1, 9999) : 1,
        reclaiming: Boolean(coin.reclaiming),
      }));
  }

  if (!safe.inventory.length) {
    safe.inventory.push(makeDagger(1, "common"));
  }

  safe.playerHp = clamp(safe.playerHp, 1, safe.playerMaxHp);
  return safe;
}

function getBridgePostMessage() {
  if (typeof window !== "object" || !window) return null;
  if (window.ReactNativeWebView && typeof window.ReactNativeWebView.postMessage === "function") {
    return window.ReactNativeWebView.postMessage.bind(window.ReactNativeWebView);
  }
  if (window.WebViewBridge && typeof window.WebViewBridge.postMessage === "function") {
    return window.WebViewBridge.postMessage.bind(window.WebViewBridge);
  }
  return null;
}

function emitBridgeEvent(type, payload = {}) {
  const postMessage = getBridgePostMessage();
  if (!postMessage) return false;
  try {
    postMessage(JSON.stringify({
      source: "idle_diablo_web",
      type,
      payload,
      ts: new Date().toISOString(),
    }));
    return true;
  } catch {
    return false;
  }
}

function triggerHaptic(kind, payload = {}) {
  emitBridgeEvent("haptic", { kind, ...payload });
}

const audioPool = new Map();
const BGM_CROSSFADE_SEC = 1.25;

function canUseAudio() {
  return typeof Audio === "function";
}

function prepareAudioPool() {
  if (!canUseAudio()) return;
  for (const [key, src] of Object.entries(SOUND_ASSETS)) {
    if (key === SOUND_KEY.BGM) continue;
    if (audioPool.has(key)) continue;
    const channel = [];
    for (let i = 0; i < 3; i += 1) {
      const sound = new Audio(src);
      sound.preload = "auto";
      sound.crossOrigin = "anonymous";
      channel.push(sound);
    }
    audioPool.set(key, {
      cursor: 0,
      channel,
    });
  }
}

function prepareBgm() {
  if (!canUseAudio()) return;
  const tier = getWorldTier(state.level);
  const nextSrc = tier ? tier.bgm : SOUND_ASSETS[SOUND_KEY.BGM];
  setBgmTrack(nextSrc);
}

function getBgmTargetVolume() {
  if (!state || !state.audioSettings) return 0;
  const master = Number.isFinite(state.audioSettings.master) ? state.audioSettings.master : 0.85;
  const bgm = Number.isFinite(state.audioSettings.bgm) ? state.audioSettings.bgm : 0.72;
  return clamp(master * bgm * 0.65, 0, 1);
}

function stopBgmNode(node) {
  if (!node) return;
  try {
    node.pause();
  } catch {
    // ignored
  }
}

function setBgmTrack(src) {
  if (!canUseAudio()) return false;
  const nextSrc = src || SOUND_ASSETS[SOUND_KEY.BGM];
  if (bgmNode && bgmTrackSrc === nextSrc) return false;

  stopBgmNode(bgmNode);
  stopBgmNode(bgmNextNode);
  bgmCrossfadeTimer = 0;
  bgmNextNode = null;

  try {
    const nextNode = new Audio(nextSrc);
    nextNode.preload = "auto";
    nextNode.crossOrigin = "anonymous";
    nextNode.loop = false;
    nextNode.volume = 0;
    bgmNode = nextNode;
    bgmTrackSrc = nextSrc;
    return true;
  } catch {
    bgmNode = null;
    bgmTrackSrc = null;
    return false;
  }
}

function syncWorldTierState(options = {}) {
  const tier = getWorldTier(state.level);
  if (!tier) return null;

  const changed = activeWorldTierId !== tier.id;
  if (changed) {
    activeWorldTierId = tier.id;
    for (const monster of state.monsters) {
      applyMonsterTierVisual(monster, tier);
    }
    if (options.announce) {
      pushToast(`전장 전환: ${tier.name}`);
      addLog(`전장 전환: ${tier.name} (Lv.${tier.minLevel}+ 구간)`);
    }
  }

  const trackChanged = setBgmTrack(tier.bgm);
  if (options.forcePlay || changed || trackChanged) {
    syncBgmPlayback(true);
  }
  return tier;
}

function syncBgmPlayback(forcePlay = false) {
  if (!bgmNode || !state || !state.audioSettings) return;
  const settings = state.audioSettings;
  const targetVolume = getBgmTargetVolume();

  if (settings.mute) {
    stopBgmNode(bgmNode);
    stopBgmNode(bgmNextNode);
    return;
  }

  if (isPaused) {
    stopBgmNode(bgmNode);
    stopBgmNode(bgmNextNode);
    return;
  }

  if (bgmNextNode && bgmCrossfadeTimer > 0) {
    const progress = 1 - bgmCrossfadeTimer / BGM_CROSSFADE_SEC;
    bgmNode.volume = targetVolume * (1 - progress);
    bgmNextNode.volume = targetVolume * progress;
  } else {
    bgmNode.volume = targetVolume;
    if (bgmNextNode) bgmNextNode.volume = 0;
  }
  if (forcePlay || bgmUnlocked) {
    bgmNode.play().catch(() => {});
  }
}

function updateBgmLoop(dt) {
  if (!bgmUnlocked || !bgmNode || !state || !state.audioSettings || state.audioSettings.mute) return;
  const targetVolume = getBgmTargetVolume();
  const duration = Number.isFinite(bgmNode.duration) ? bgmNode.duration : null;
  const current = Number.isFinite(bgmNode.currentTime) ? bgmNode.currentTime : 0;

  if (!bgmNextNode && duration && duration > BGM_CROSSFADE_SEC + 0.3 && current >= duration - BGM_CROSSFADE_SEC) {
    try {
      const next = new Audio(bgmTrackSrc || SOUND_ASSETS[SOUND_KEY.BGM]);
      next.preload = "auto";
      next.crossOrigin = "anonymous";
      next.loop = false;
      next.volume = 0;
      next.currentTime = 0;
      next.play().catch(() => {});
      bgmNextNode = next;
      bgmCrossfadeTimer = BGM_CROSSFADE_SEC;
    } catch {
      bgmNextNode = null;
      bgmCrossfadeTimer = 0;
    }
  }

  if (bgmNextNode) {
    bgmCrossfadeTimer = Math.max(0, bgmCrossfadeTimer - dt);
    const progress = 1 - bgmCrossfadeTimer / BGM_CROSSFADE_SEC;
    bgmNode.volume = targetVolume * (1 - progress);
    bgmNextNode.volume = targetVolume * progress;
    if (bgmCrossfadeTimer <= 0.0001) {
      stopBgmNode(bgmNode);
      bgmNode = bgmNextNode;
      bgmNextNode = null;
      bgmCrossfadeTimer = 0;
      bgmNode.volume = targetVolume;
    }
    return;
  }

  bgmNode.volume = targetVolume;
  if (duration && current >= duration - 0.03) {
    try {
      bgmNode.currentTime = 0;
      bgmNode.play().catch(() => {});
    } catch {
      // ignored
    }
  }
}

function unlockAudioForBgm() {
  if (bgmUnlocked) return;
  bgmUnlocked = true;
  syncWorldTierState({ forcePlay: true });
}

function playSfx(key, options = {}) {
  const settings = state && state.audioSettings ? state.audioSettings : null;
  if (!settings || settings.mute) return;
  const volumeMul = Number.isFinite(options.volume) ? clamp(options.volume, 0, 1) : 1;
  const playbackRate = Number.isFinite(options.playbackRate) ? clamp(options.playbackRate, 0.6, 1.8) : 1;
  if (!canUseAudio()) {
    emitBridgeEvent("audio_play", { key, fallback: true, volumeMul, playbackRate });
    return;
  }

  const bus = audioPool.get(key);
  if (!bus) return;
  const node = bus.channel[bus.cursor];
  bus.cursor = (bus.cursor + 1) % bus.channel.length;
  try {
    node.pause();
    node.currentTime = 0;
    node.volume = clamp(settings.master * settings.sfx * volumeMul, 0, 1);
    node.playbackRate = playbackRate;
    node.play().catch(() => {});
    emitBridgeEvent("audio_play", { key, volume: node.volume, playbackRate });
  } catch {
    emitBridgeEvent("audio_play", { key, error: true });
  }
}

function getFieldCoinValue() {
  let total = 0;
  for (const coin of state.coins) total += coin.value;
  return total;
}

function syncCoinState(reason) {
  emitBridgeEvent("coin_sync", {
    reason,
    gold: state.gold,
    totalCoinsCollected: state.totalCoinsCollected,
    fieldCoinValue: getFieldCoinValue(),
    fieldCoinCount: state.coins.length,
  });
}

function loadState() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) {
    emitBridgeEvent("save_load", { result: "missing", key: SAVE_KEY });
    return getDefaultState();
  }

  try {
    const parsed = JSON.parse(raw);
    if (!parsed || !Number.isFinite(parsed.version) || parsed.version > SAVE_VERSION) {
      emitBridgeEvent("save_load", {
        result: "version_mismatch",
        expectedVersion: SAVE_VERSION,
        currentVersion: parsed && parsed.version,
      });
      return getDefaultState();
    }
    const restored = validateSave(parsed.state);
    if (parsed.version < SAVE_VERSION) {
      emitBridgeEvent("save_migrate", {
        fromVersion: parsed.version,
        toVersion: SAVE_VERSION,
      });
    }
    emitBridgeEvent("save_load", {
      result: "ok",
      level: restored.level,
      skillPoints: restored.skillPoints,
      fxQuality: restored.fxQuality,
    });
    return restored;
  } catch {
    emitBridgeEvent("save_load", { result: "corrupted", key: SAVE_KEY, code: "E_LOAD_CORRUPTED_DATA" });
    return getDefaultState();
  }
}

function saveState() {
  const snapshot = {
    version: SAVE_VERSION,
    state: {
      level: state.level,
      exp: state.exp,
      expToNext: state.expToNext,
      skillPoints: state.skillPoints,
      gold: state.gold,
      playerHp: state.playerHp,
      playerMaxHp: state.playerMaxHp,
      playerX: state.playerX,
      playerY: state.playerY,
      wave: state.wave,
      deathStreak: state.deathStreak,
      respawnGraceTimer: state.respawnGraceTimer,
      inventory: state.inventory,
      coins: state.coins,
      skills: state.skills,
      packZoneIndex: state.packZoneIndex,
      packTravelTimer: state.packTravelTimer,
      bladeAngle: state.bladeAngle,
      totalCoinsCollected: state.totalCoinsCollected,
      audioSettings: state.audioSettings,
      unlockedWorldTierIndex: state.unlockedWorldTierIndex,
      tierKillCounts: state.tierKillCounts,
      fxQuality: FX_QUALITY.HIGH,
    },
  };
  try {
    const payload = JSON.stringify(snapshot);
    localStorage.setItem(SAVE_KEY, payload);
    emitBridgeEvent("save_write", {
      result: "ok",
      key: SAVE_KEY,
      version: SAVE_VERSION,
      bytes: payload.length,
    });
    return true;
  } catch {
    pushToast("저장 실패: 브라우저 저장소를 확인하세요.");
    addLog("저장 오류: E_SAVE_ATOMIC_WRITE_FAIL");
    emitBridgeEvent("save_write", { result: "error", code: "E_SAVE_ATOMIC_WRITE_FAIL", key: SAVE_KEY });
    return false;
  }
}

function canLearn(skillId) {
  const skill = skillById[skillId];
  if (!skill) return false;
  const costPoint = Number.isFinite(skill.costPoint) ? clamp(Math.floor(skill.costPoint), 1, 99) : 1;
  const costGold = Number.isFinite(skill.costGold) ? clamp(Math.floor(skill.costGold), 0, 9_999_999) : 0;
  const requiredLevel = Number.isFinite(skill.requiredLevel) ? clamp(Math.floor(skill.requiredLevel), 1, 999) : 1;

  if ((state.skills[skillId] || 0) >= skill.maxLevel) return false;
  if (state.level < requiredLevel) return false;
  if (state.skillPoints < costPoint) return false;
  if (state.gold < costGold) return false;
  for (const req of skill.requires) {
    if ((state.skills[req.id] || 0) < req.level) return false;
  }
  return true;
}

function getFxPreset() {
  return fxPresetByQuality[FX_QUALITY.HIGH];
}

function isLowFxMode() {
  return false;
}

function getCombatStats() {
  const best = getBestDagger();
  const precise = state.skills.precise_strike || 0;
  const twin = state.skills.twin_slash || 0;
  const focus = state.skills.murder_focus || 0;
  const ambush = state.skills.ambush || 0;
  const shadow = state.skills.shadow_dance || 0;
  const venom = state.skills.venom_edge || 0;
  const bloodHarvest = state.skills.blood_harvest || 0;
  const instinct = state.skills.killer_instinct || 0;
  const phantomRush = state.skills.phantom_rush || 0;

  const frenzyMultiplier = state.frenzyTimer > 0
    ? 1 + phantomRush * 0.09
    : 1;

  const baseDamage = (7 + state.level * 1.6 + best.damage * 0.95)
    * (1 + focus * 0.08)
    * (1 + instinct * 0.1)
    * frenzyMultiplier;
  const attackSpeed = (1 + twin * 0.12) * frenzyMultiplier;
  const critChance = clamp(0.05 + precise * 0.05, 0, 0.78);
  const critMultiplier = 1.5 + ambush * 0.2;

  return {
    baseDamage,
    attackSpeed,
    critChance,
    critMultiplier,
    executionerBonus: (state.skills.executioner || 0) * 0.25,
    dropBonus: bloodHarvest * 0.12,
    magnetBonus: bloodHarvest * 14,
    dodgeChance: clamp(shadow * 0.04 + instinct * 0.06, 0, 0.55),
    poisonChance: clamp(venom * 0.2, 0, 0.6),
    poisonScale: venom * 0.1,
    frenzyDuration: phantomRush > 0 ? 2.8 + phantomRush * 0.9 : 0,
  };
}

function getBestDagger() {
  let best = state.inventory[0] || makeDagger(1, "common");
  for (const item of state.inventory) {
    if (item.damage > best.damage) {
      best = item;
    }
  }
  return best;
}

function getMaxMonsters() {
  return clamp(2 + Math.floor(state.wave / 9) + Math.floor(state.level / 5), 2, 8);
}

function getSpawnInterval() {
  return clamp(0.9 - state.wave * 0.0025 - state.level * 0.003, 0.3, 0.9);
}

function getEnemyLevelForWave() {
  const waveTerm = Math.floor(state.wave * 0.28);
  const playerTerm = Math.floor(state.level * 0.72);
  const deathRelief = Math.min(state.deathStreak * 2, 6);
  const rawEnemyLevel = waveTerm + playerTerm - deathRelief;
  const enemyLevelMin = Math.max(1, state.level - 2);
  const enemyLevelMax = state.level + 4 + Math.floor(state.wave / 25);
  return clamp(rawEnemyLevel, enemyLevelMin, enemyLevelMax);
}

function getLevelAssistStats(monsterLevel) {
  const gap = monsterLevel - state.level;
  if (gap <= 0) {
    return {
      gap,
      minDamage: 0,
      damageBoost: 0,
      enemyDamageReduce: 0,
    };
  }

  return {
    gap,
    minDamage: LEVEL_ASSIST.minDamageBase + state.level * LEVEL_ASSIST.minDamagePerLevel + gap * 1.5,
    damageBoost: clamp(gap * 0.085, 0, LEVEL_ASSIST.maxDamageBoost),
    enemyDamageReduce: clamp(gap * 0.06, 0, LEVEL_ASSIST.maxEnemyDamageReduce),
  };
}

function getRespawnGraceStats() {
  if (state.respawnGraceTimer <= 0) {
    return {
      outgoingBoost: 0,
      incomingReduce: 0,
      moveBoost: 0,
    };
  }

  return {
    outgoingBoost: RESPAWN_GRACE.outgoingBoost,
    incomingReduce: RESPAWN_GRACE.incomingReduce,
    moveBoost: RESPAWN_GRACE.moveBoost,
  };
}

function getCurrentPackZone() {
  const index = clamp(Math.floor(state.packZoneIndex || 0), 0, PACK_ZONES.length - 1);
  return PACK_ZONES[index];
}

function advancePackZone() {
  const currentIndex = clamp(Math.floor(state.packZoneIndex || 0), 0, PACK_ZONES.length - 1);
  let nextIndex = currentIndex;
  if (PACK_ZONES.length > 1) {
    while (nextIndex === currentIndex) {
      nextIndex = Math.floor(rand(0, PACK_ZONES.length));
    }
  }
  state.packZoneIndex = nextIndex;
  state.packTravelTimer = 0.92;
  const nextZone = getCurrentPackZone();
  addLog(`군집 이동: ${nextZone.name}`);
}

function registerSpawnPoint(point) {
  recentSpawnPoints.push({ x: point.x, y: point.y });
  if (recentSpawnPoints.length > SPAWN_RANDOMNESS.recentLimit) {
    recentSpawnPoints.splice(0, recentSpawnPoints.length - SPAWN_RANDOMNESS.recentLimit);
  }
}

function makeSpawnPointCandidate(activeZone) {
  const roll = Math.random();
  if (roll < 0.28) {
    return {
      x: rand(SPAWN_AREA.minX + 8, SPAWN_AREA.maxX - 8),
      y: rand(SPAWN_AREA.minY + 8, SPAWN_AREA.maxY - 8),
    };
  }

  if (roll < 0.56) {
    const side = Math.floor(rand(0, 4));
    if (side === 0) {
      return {
        x: rand(SPAWN_AREA.minX + 8, SPAWN_AREA.maxX - 8),
        y: SPAWN_AREA.minY + rand(0, 26),
      };
    }
    if (side === 1) {
      return {
        x: SPAWN_AREA.maxX - rand(0, 26),
        y: rand(SPAWN_AREA.minY + 8, SPAWN_AREA.maxY - 8),
      };
    }
    if (side === 2) {
      return {
        x: rand(SPAWN_AREA.minX + 8, SPAWN_AREA.maxX - 8),
        y: SPAWN_AREA.maxY - rand(0, 26),
      };
    }
    return {
      x: SPAWN_AREA.minX + rand(0, 26),
      y: rand(SPAWN_AREA.minY + 8, SPAWN_AREA.maxY - 8),
    };
  }

  const mixedZone = Math.random() < 0.58
    ? activeZone
    : PACK_ZONES[Math.floor(rand(0, PACK_ZONES.length))];
  const spread = mixedZone.spread * rand(0.88, 1.68);
  return {
    x: clamp(mixedZone.x + rand(-spread, spread), SPAWN_AREA.minX, SPAWN_AREA.maxX),
    y: clamp(mixedZone.y + rand(-spread, spread), SPAWN_AREA.minY, SPAWN_AREA.maxY),
  };
}

function getSpawnPoint() {
  const activeZone = getCurrentPackZone();
  let best = null;
  let bestScore = Number.NEGATIVE_INFINITY;

  for (let i = 0; i < SPAWN_RANDOMNESS.candidates; i += 1) {
    const candidate = makeSpawnPointCandidate(activeZone);
    const playerDist = Math.hypot(candidate.x - state.playerX, candidate.y - state.playerY);
    if (playerDist < SPAWN_RANDOMNESS.minPlayerDistance) continue;

    let recentNearest = 200;
    for (const point of recentSpawnPoints) {
      recentNearest = Math.min(recentNearest, Math.hypot(candidate.x - point.x, candidate.y - point.y));
    }
    if (recentNearest < SPAWN_RANDOMNESS.minRecentDistance) continue;

    const zoneDrift = Math.hypot(candidate.x - activeZone.x, candidate.y - activeZone.y);
    const score = playerDist * 0.7 + recentNearest * 0.85 + rand(0, 75) - zoneDrift * 0.08;
    if (score > bestScore) {
      best = candidate;
      bestScore = score;
    }
  }

  if (!best) {
    best = makeSpawnPointCandidate(activeZone);
  }
  registerSpawnPoint(best);
  return best;
}

function getBladeProfile(stats) {
  const twin = state.skills.twin_slash || 0;
  const instinct = state.skills.killer_instinct || 0;
  const blades = clamp(1 + Math.floor((twin + instinct) / 3), 1, BLADE_CONFIG.maxBlades);
  const orbitRadius = BLADE_CONFIG.orbitBase + BLADE_CONFIG.orbitScale * instinct;
  const hitRadius = BLADE_CONFIG.hitRadius + (state.skills.executioner || 0) * 0.8;
  const swingSpeed = BLADE_CONFIG.swingSpeed + stats.attackSpeed * BLADE_CONFIG.swingScale;
  const hitCooldown = clamp(1 / (3.2 * stats.attackSpeed + blades * 0.5), 0.12, 0.34);
  return {
    blades,
    orbitRadius,
    hitRadius,
    swingSpeed,
    hitCooldown,
  };
}

function getBladeContactPoints(profile) {
  const points = [];
  for (let i = 0; i < profile.blades; i += 1) {
    const angle = state.bladeAngle + (i * TAU) / profile.blades;
    points.push({
      angle,
      x: state.playerX + Math.cos(angle) * profile.orbitRadius,
      y: state.playerY + Math.sin(angle) * profile.orbitRadius,
    });
  }
  return points;
}

function getAttackStyle() {
  const score = {
    "암살": (state.skills.precise_strike || 0)
      + (state.skills.twin_slash || 0)
      + (state.skills.murder_focus || 0)
      + (state.skills.executioner || 0)
      + (state.skills.ambush || 0),
    "그림자": (state.skills.shadow_dance || 0) + (state.skills.killer_instinct || 0),
    "독살": state.skills.venom_edge || 0,
    "광폭": state.skills.phantom_rush || 0,
    "수확": state.skills.blood_harvest || 0,
  };

  let style = "암살";
  let max = score[style];
  for (const [tree, value] of Object.entries(score)) {
    if (value > max) {
      style = tree;
      max = value;
    }
  }
  return style;
}

function getBladeStylePalette(style) {
  if (style === "독살") {
    return { edge: "120,228,143", glow: "173,255,180", trail: "96,196,107" };
  }
  if (style === "그림자") {
    return { edge: "134,186,255", glow: "200,226,255", trail: "110,152,228" };
  }
  if (style === "광폭") {
    return { edge: "255,186,104", glow: "255,224,162", trail: "230,142,70" };
  }
  if (style === "수확") {
    return { edge: "246,208,121", glow: "255,240,196", trail: "201,152,84" };
  }
  return { edge: "248,170,139", glow: "255,221,199", trail: "222,108,92" };
}

function buildGroundTufts() {
  const tufts = [];
  for (let i = 0; i < 84; i += 1) {
    tufts.push({
      x: rand(24, 796),
      y: rand(44, 420),
      size: rand(4, 10),
      bend: rand(-0.6, 0.6),
      phase: rand(0, TAU),
      shade: rand(88, 138),
    });
  }
  return tufts;
}

function createMonster() {
  const level = getEnemyLevelForWave();
  const worldTier = getWorldTier(state.level);
  const archetypes = [
    { name: "굴복한 망령", color: "#6f2934", hpMult: 0.82, speedMult: 1.16, shape: "stalker", variant: "lurker", silhouette: "eel" },
    { name: "핏빛 악마", color: "#7f2838", hpMult: 0.98, speedMult: 1.04, shape: "fiend", variant: "fiend", silhouette: "standard" },
    { name: "광기 도살자", color: "#8b2a2d", hpMult: 1.18, speedMult: 0.88, shape: "brute", variant: "mauler", silhouette: "tank" },
    { name: "날선 추적자", color: "#5f2c3f", hpMult: 0.9, speedMult: 1.24, shape: "stalker", variant: "fang", silhouette: "ripper" },
    { name: "흉터 집행관", color: "#7a3430", hpMult: 1.28, speedMult: 0.82, shape: "brute", variant: "warden", silhouette: "shield" },
    { name: "심연 포식귀", color: "#6a2d43", hpMult: 1.06, speedMult: 0.96, shape: "fiend", variant: "leech", silhouette: "scythe" },
  ];
  const archetype = archetypes[Math.floor(rand(0, archetypes.length))];

  const hp = Math.floor((82 + level * 26) * archetype.hpMult);
  const spawnPoint = getSpawnPoint();
  const monster = {
    id: uid(),
    name: worldTier.monsterPrefix ? `${worldTier.monsterPrefix} ${archetype.name}` : archetype.name,
    level,
    maxHp: hp,
    hp,
    damage: Math.floor(5 + level * 1.08),
    x: spawnPoint.x,
    y: spawnPoint.y,
    speed: (46 + level * 0.2) * archetype.speedMult,
    attackCd: 0.2 + rand(0, 0.6),
    attackInterval: clamp(1.45 - level * 0.007, 0.9, 1.45),
    alive: true,
    baseColor: archetype.color,
    color: archetype.color,
    shape: archetype.shape,
    variant: archetype.variant,
    silhouette: archetype.silhouette,
    tailType: ["fork", "needle", "whip", "club", "stub", "spike", "fin"][Math.floor(rand(0, 7))],
    crestType: ["none", "spine", "plates", "frill"][Math.floor(rand(0, 4))],
    patternType: ["stripe", "spots", "vein", "none"][Math.floor(rand(0, 4))],
    bodyStretch: rand(0.9, 1.12),
    finScale: rand(0.82, 1.24),
    eyeOffset: rand(-1.1, 1.1),
    toneShift: rand(-24, 24),
    warmShift: rand(-16, 16),
    patternSeed: rand(0, TAU),
    hasStripe: Math.random() > 0.46,
    poisonTimer: 0,
    poisonDps: 0,
    bladeHitCd: 0,
  };
  return applyMonsterTierVisual(monster, worldTier);
}

function spawnMonster() {
  const maxTries = 8;
  for (let i = 0; i < maxTries; i += 1) {
    const monster = createMonster();
    const overlap = state.monsters.some((other) => Math.hypot(other.x - monster.x, other.y - monster.y) < 42);
    if (!overlap) return monster;
  }
  return createMonster();
}

function findTargetMonster() {
  const locked = state.monsters.find((monster) => monster.id === state.targetMonsterId && monster.alive);
  if (locked) {
    const nextPreview = resolveStickyNextTarget(locked.id);
    state.nextTargetMonsterId = nextPreview ? nextPreview.id : null;
    return locked;
  }

  const previousTargetId = state.targetMonsterId;
  let next = null;
  let minDist = Number.POSITIVE_INFINITY;
  for (const monster of state.monsters) {
    if (!monster.alive) continue;
    const dist = Math.hypot(monster.x - state.playerX, monster.y - state.playerY);
    if (dist < minDist) {
      minDist = dist;
      next = monster;
    }
  }

  state.targetMonsterId = next ? next.id : null;
  state.nextTargetMonsterId = next ? (findNextTargetMonster(next.id)?.id || null) : null;
  if (next && previousTargetId !== next.id) {
    spawnTargetSwitchFx(next.x, next.y);
    targetCue.swap = 0.42;
    targetCue.preview = 0.9;
    recordJuice("targetSwap");
    const preview = findNextTargetMonster(next.id);
    if (preview) addLog(`타겟 전환: ${next.name} -> 다음 ${preview.name}`);
    else if (previousTargetId !== null) addLog(`타겟 전환: ${next.name} Lv.${next.level}`);
  }
  return next;
}

function resolveStickyNextTarget(currentTargetId) {
  if (state.nextTargetMonsterId && state.nextTargetMonsterId !== currentTargetId) {
    const sticky = state.monsters.find(
      (monster) => monster.id === state.nextTargetMonsterId && monster.alive,
    );
    if (sticky) return sticky;
  }
  return findNextTargetMonster(currentTargetId);
}

function findNextTargetMonster(currentTargetId) {
  let next = null;
  let minDist = Number.POSITIVE_INFINITY;
  for (const monster of state.monsters) {
    if (!monster.alive || monster.id === currentTargetId) continue;
    const dist = Math.hypot(monster.x - state.playerX, monster.y - state.playerY);
    if (dist < minDist) {
      minDist = dist;
      next = monster;
    }
  }
  return next;
}

function recordJuice(type) {
  if (!juiceCounters[type]) juiceCounters[type] = 0;
  juiceCounters[type] += 1;
  emitBridgeEvent("juice_trigger", { type, count: juiceCounters[type] });
}

function removeMonster(monsterId) {
  const index = state.monsters.findIndex((monster) => monster.id === monsterId);
  if (index >= 0) {
    state.monsters.splice(index, 1);
  }
}

function grantExp(amount) {
  state.exp += amount;
  while (state.exp >= state.expToNext) {
    const prevTierId = getWorldTier(state.level).id;
    state.exp -= state.expToNext;
    state.level += 1;
    state.skillPoints += 1;
    state.expToNext = expForLevel(state.level);
    state.playerMaxHp = getPlayerMaxHpForLevel(state.level);
    state.playerHp = state.playerMaxHp;
    triggerLevelUpFx();
    triggerScreenShake(JUICE_PROFILE.levelUp.shake, "levelUp");
    recordJuice("levelUp");
    triggerHaptic("level_up", { level: state.level });
    playSfx(SOUND_KEY.LEVEL_UP, { volume: 0.76, playbackRate: 1 });

    const unlockedNow = tryUnlockNextWorldTier();
    const nextTierId = getWorldTier(state.level).id;
    if (nextTierId !== prevTierId && !unlockedNow) {
      syncWorldTierState({ announce: true, forcePlay: true });
    }

    pushToast(`레벨 업! Lv.${state.level} (+1 스킬 포인트)`);
    addLog(`레벨 ${state.level} 달성. 스킬 포인트를 사용하세요.`);
  }
}

function dropDagger(monster) {
  const stats = getCombatStats();
  const chance = clamp(0.33 + stats.dropBonus, 0, 0.95);
  if (Math.random() > chance) return;

  const avgLevel = Math.max(1, Math.floor(state.level / 3));
  const daggerLevel = clamp(avgLevel + Math.floor(rand(0, 3)), 1, 40);

  const roll = Math.random();
  let rarity = "common";
  if (roll > 0.96) rarity = "unique";
  else if (roll > 0.86) rarity = "rare";
  else if (roll > 0.64) rarity = "magic";

  const item = makeDagger(daggerLevel, rarity);
  state.drops.push({
    ...item,
    x: monster.x + rand(-15, 15),
    y: monster.y + rand(-15, 15),
    wobble: rand(0, Math.PI * 2),
  });
  spawnDropPulse(monster.x, monster.y);
  recordJuice("drop");
}

function onMonsterKilled(monster, reason = "direct") {
  if (!monster || monster._killed) return;

  monster._killed = true;
  monster.alive = false;
  const expGainBase = Math.floor(14 + monster.level * 5.2);
  const expGain = Math.floor(expGainBase * (state.deathStreak >= 3 ? 1.2 : 1));
  const goldGain = Math.floor(6 + monster.level * 2.4);
  const activeTier = getWorldTier(state.level);
  state.tierKillCounts[activeTier.id] = getTierKillCount(activeTier.id) + 1;
  grantExp(expGain);
  state.deathStreak = Math.max(0, state.deathStreak - 2);
  state.respawnGraceTimer = 0;
  spawnCoinDrop(monster, goldGain);
  dropDagger(monster);
  state.wave += 1;

  if (monster.id && state.targetMonsterId === monster.id) {
    state.targetMonsterId = null;
    state.nextTargetMonsterId = null;
  }

  if (monster.id) {
    removeMonster(monster.id);
  }

  if (!state.targetMonsterId && state.monsters.length > 0) {
    findTargetMonster();
  }

  const stats = getCombatStats();
  if (stats.frenzyDuration > 0) {
    state.frenzyTimer = Math.max(state.frenzyTimer, stats.frenzyDuration);
    pushToast("망령 돌진 발동! 공격 속도 증가");
    spawnSkillImpact("phantom_rush", state.playerX, state.playerY, 1 + (state.skills.phantom_rush || 0) * 0.35);
    playSfx(SOUND_KEY.RUSH, { volume: 0.65, playbackRate: 1.05 });
  }

  spawnBloodBurst(monster.x, monster.y, JUICE_PROFILE.kill.sparks, JUICE_PROFILE.kill.intensity);
  spawnKillTransition(monster.x, monster.y);
  spawnFloatText("처치!", monster.x, monster.y - 20, "#f7be5b", 0.65);
  playSfx(SOUND_KEY.EXECUTE, {
    volume: reason === "poison" ? 0.46 : 0.66,
    playbackRate: rand(reason === "poison" ? 1.04 : 0.88, reason === "poison" ? 1.18 : 1.02),
  });
  triggerScreenShake(reason === "poison" ? 2.8 : JUICE_PROFILE.kill.shake, "kill");
  recordJuice("kill");
  triggerHaptic("enemy_kill", { reason });

  if (state.monsters.length === 0) {
    advancePackZone();
    state.nextSpawn = Math.min(state.nextSpawn, 0.15);
  } else {
    state.nextSpawn = Math.min(state.nextSpawn, 0.15);
  }
  tryUnlockNextWorldTier();
  addLog(`악마 처치: +${expGain} EXP`);
}

function pickupDrop(drop) {
  state.inventory.push({
    id: drop.id,
    type: "dagger",
    level: drop.level,
    rarity: drop.rarity,
    name: drop.name,
    damage: drop.damage,
  });
  pushToast(`획득: ${drop.name} Lv.${drop.level}`);
  addLog(`단검 습득: ${drop.name} Lv.${drop.level}`);
  if (state.skills.blood_harvest > 0) {
    spawnSkillImpact("blood_harvest", drop.x, drop.y, 1 + state.skills.blood_harvest * 0.25);
  }
}

function autoMergeDaggers(notify = true) {
  let merges = 0;
  const grouped = new Map();
  for (const item of state.inventory) {
    if (!grouped.has(item.level)) grouped.set(item.level, []);
    grouped.get(item.level).push(item);
  }

  const nextInventory = [];
  const levels = [...grouped.keys()].sort((a, b) => a - b);
  for (const level of levels) {
    const stack = grouped.get(level);
    stack.sort((a, b) => rarityOrder.indexOf(a.rarity) - rarityOrder.indexOf(b.rarity));

    while (stack.length >= 2) {
      const a = stack.shift();
      const b = stack.shift();
      const betterRarity = rarityOrder[Math.max(rarityOrder.indexOf(a.rarity), rarityOrder.indexOf(b.rarity))];
      const promotedIndex = clamp(
        rarityOrder.indexOf(betterRarity) + (Math.random() < 0.2 ? 1 : 0),
        0,
        rarityOrder.length - 1,
      );
      const promoted = makeDagger(level + 1, rarityOrder[promotedIndex]);
      nextInventory.push(promoted);
      merges += 1;
    }
    for (const rest of stack) nextInventory.push(rest);
  }

  if (!nextInventory.length) {
    nextInventory.push(makeDagger(1, "common"));
  }

  state.inventory = nextInventory;
  if (notify) {
    if (merges > 0) {
      pushToast(`자동 합성 ${merges}회 완료`);
      addLog(`단검 ${merges}개 합성 완료`);
    } else {
      pushToast("합성 가능한 단검이 없습니다.");
    }
  }
}

function addLog(text) {
  combatLogs.unshift(text);
  if (combatLogs.length > 6) combatLogs.length = 6;
}

function pushToast(text) {
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = text;
  toastLayer.appendChild(node);
  node.addEventListener("animationend", () => node.remove());
}

function tryLearnSkill(skillId) {
  const skill = skillById[skillId];
  if (!skill) return;
  if (!canLearn(skillId)) {
    const narrative = getSkillFocusNarrative(skill);
    pushToast(`${skill.name}: ${narrative.req.replace("조건: ", "")}`);
    setSkillFocusPanel(skill.id);
    return;
  }

  const costPoint = Number.isFinite(skill.costPoint) ? clamp(Math.floor(skill.costPoint), 1, 99) : 1;
  const costGold = Number.isFinite(skill.costGold) ? clamp(Math.floor(skill.costGold), 0, 9_999_999) : 0;
  const prevSkillLevel = state.skills[skillId];
  const prevSkillPoints = state.skillPoints;
  const prevGold = state.gold;

  state.skills[skillId] = prevSkillLevel + 1;
  state.skillPoints = prevSkillPoints - costPoint;
  state.gold = prevGold - costGold;
  if (!saveState()) {
    state.skills[skillId] = prevSkillLevel;
    state.skillPoints = prevSkillPoints;
    state.gold = prevGold;
    return;
  }

  pushToast(`${skill.name} Lv.${state.skills[skillId]} 습득`);
  addLog(`${skill.name} 강화 (${state.skills[skillId]}/${skill.maxLevel})`);
  triggerHaptic("skill_unlock", { skillId, level: state.skills[skillId] });
  refreshSkillTree();
  updateHud();
}

function triggerScreenShake(power, channel = "hit") {
  if (shakeCooldown > 0) return;
  const preset = getFxPreset();
  const scaledPower = power * preset.shakeScale;
  screenShakePower = Math.max(screenShakePower, scaledPower);
  const cooldown = JUICE_PROFILE[channel] ? JUICE_PROFILE[channel].cooldown : 0.03;
  shakeCooldown = Math.max(shakeCooldown, cooldown);
}

function spawnBloodBurst(x, y, count = 6, intensity = 1) {
  const preset = getFxPreset();
  const spawnCount = Math.max(2, Math.floor(count * preset.particleScale));
  const scaledIntensity = intensity * (0.65 + preset.particleScale * 0.35);
  for (let i = 0; i < spawnCount; i += 1) {
    const angle = rand(0, Math.PI * 2);
    const speed = rand(40, 180) * scaledIntensity;
    bloodSparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: rand(0.22, 0.42),
      t: rand(0.22, 0.42),
      size: rand(1.8, 3.4) * scaledIntensity,
      color: Math.random() > 0.82 ? "255,150,120" : "195,36,49",
    });
  }
  if (bloodSparks.length > preset.maxBloodSparks) {
    bloodSparks.splice(0, bloodSparks.length - preset.maxBloodSparks);
  }
}

function spawnKillTransition(x, y) {
  killTransitions.push({
    x,
    y,
    life: 0.34,
    t: 0.34,
  });
}

function spawnTargetSwitchFx(x, y) {
  targetSwitchBursts.push({
    x,
    y,
    life: 0.3,
    t: 0.3,
  });
}

function spawnDropPulse(x, y) {
  dropPulses.push({
    x,
    y,
    life: 0.45,
    t: 0.45,
  });
}

function spawnSkillImpact(kind, x, y, power = 1) {
  const qualityScale = isLowFxMode() ? 0.56 : 1;
  skillImpacts.push({
    kind,
    x,
    y,
    power: power * qualityScale,
    life: 0.42 * (isLowFxMode() ? 0.82 : 1),
    t: 0.42 * (isLowFxMode() ? 0.82 : 1),
  });
}

function spawnCoinDrop(monster, goldGain) {
  const splitCount = clamp(1 + Math.floor(goldGain / 8), 1, 5);
  const chunks = new Array(splitCount).fill(Math.floor(goldGain / splitCount));
  let residue = goldGain - chunks.reduce((sum, value) => sum + value, 0);
  for (let i = 0; i < chunks.length && residue > 0; i += 1, residue -= 1) {
    chunks[i] += 1;
  }

  for (const chunk of chunks) {
    const angle = rand(0, Math.PI * 2);
    const speed = rand(45, 105);
    state.coins.push({
      id: uid(),
      x: monster.x + rand(-8, 8),
      y: monster.y + rand(-8, 8),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      wobble: rand(0, Math.PI * 2),
      value: chunk,
      reclaiming: false,
    });
  }

  spawnDropPulse(monster.x, monster.y);
  spawnSkillImpact("coin_drop", monster.x, monster.y, clamp(splitCount / 3, 0.8, 1.8));
  combatCue.coinFlow = "drop";
  combatCue.coinFlowTimer = 1.2;
  playSfx(SOUND_KEY.COIN_DROP, { volume: 0.7, playbackRate: rand(0.92, 1.06) });
  addLog(`코인 드랍 +${goldGain}`);
  syncCoinState("drop");
}

function collectCoin(coin, source = "magnet") {
  state.gold += coin.value;
  state.totalCoinsCollected += coin.value;
  spawnFloatText(`+${coin.value}G`, coin.x, coin.y - 12, "#ffd482", 0.48);
  if (state.skills.blood_harvest > 0) {
    spawnSkillImpact("blood_harvest", coin.x, coin.y, 0.85 + state.skills.blood_harvest * 0.15);
  }
  if (source === "reclaim") {
    combatCue.coinFlow = "reclaim";
    combatCue.coinFlowTimer = 1.4;
    playSfx(SOUND_KEY.COIN_RECLAIM, { volume: 0.58, playbackRate: rand(0.96, 1.04) });
  } else {
    combatCue.coinFlow = "collect";
    combatCue.coinFlowTimer = 0.8;
    playSfx(SOUND_KEY.COIN_COLLECT, { volume: 0.48, playbackRate: rand(0.96, 1.08) });
  }
}

function triggerSoulReclaim() {
  if (!state.coins.length) return;
  for (const coin of state.coins) {
    coin.reclaiming = true;
  }
  soulReclaimFx.timer = COIN_RECLAIM.duration;
  combatCue.coinFlow = "soul_reclaim";
  combatCue.coinFlowTimer = COIN_RECLAIM.duration;
  spawnSkillImpact("coin_reclaim", state.playerX, state.playerY, 1.15 + Math.min(state.coins.length * 0.02, 0.95));
  playSfx(SOUND_KEY.COIN_RECLAIM, { volume: 0.9, playbackRate: 0.92 });
  addLog(`사망 회수 발동: 필드 코인 ${state.coins.length}개`);
}

function pickAttackEffect(stats, ctx) {
  if (ctx.hpRatio <= 0.3 && state.skills.executioner > 0) {
    return { kind: "executioner", key: SOUND_KEY.EXECUTE, volume: 0.72 };
  }
  if (ctx.appliedPoison && state.skills.venom_edge > 0) {
    return { kind: "venom_edge", key: SOUND_KEY.POISON, volume: 0.66 };
  }
  if (ctx.isCrit && state.skills.ambush > 0) {
    return { kind: "ambush", key: SOUND_KEY.CRIT, volume: 0.82 };
  }
  if (ctx.isCrit && state.skills.precise_strike > 0) {
    return { kind: "precise_strike", key: SOUND_KEY.CRIT, volume: 0.72 };
  }
  if (state.skills.twin_slash > 0) {
    return { kind: "twin_slash", key: SOUND_KEY.HIT, volume: 0.56 };
  }
  if (state.skills.murder_focus > 0) {
    return { kind: "murder_focus", key: SOUND_KEY.HIT, volume: 0.62 };
  }
  return { kind: "basic", key: SOUND_KEY.HIT, volume: 0.52 };
}

function triggerLevelUpFx() {
  const preset = getFxPreset();
  const life = 0.95 * preset.levelUpLifeScale;
  levelUpBursts.push({
    x: state.playerX,
    y: state.playerY,
    life,
    t: life,
  });
}

function spawnFloatText(text, x, y, color = "#f4d5d5", life = 0.58) {
  floatingTexts.push({
    text,
    x,
    y,
    baseY: y,
    color,
    life,
    t: life,
  });
}

function updateFxPerformanceGuard(dt) {
  frameDtAverage += (dt - frameDtAverage) * AUTO_FX_GUARD.smoothing;
  frameDropDuration = Math.max(0, frameDropDuration - dt * AUTO_FX_GUARD.recoveryDecay);
}

function update(dt) {
  const stats = getCombatStats();
  const grace = getRespawnGraceStats();
  const bladeProfile = getBladeProfile(stats);
  syncWorldTierState();
  updateBgmLoop(dt);

  updateFxPerformanceGuard(dt);
  targetCue.swap = Math.max(0, targetCue.swap - dt);
  targetCue.preview = Math.max(0, targetCue.preview - dt);
  combatCue.impactTimer = Math.max(0, combatCue.impactTimer - dt);
  combatCue.coinFlowTimer = Math.max(0, combatCue.coinFlowTimer - dt);

  if (shakeCooldown > 0) {
    shakeCooldown = Math.max(0, shakeCooldown - dt);
  }

  if (state.frenzyTimer > 0) {
    state.frenzyTimer = Math.max(0, state.frenzyTimer - dt);
  }
  if (state.respawnGraceTimer > 0) {
    state.respawnGraceTimer = Math.max(0, state.respawnGraceTimer - dt);
  }
  if (state.packTravelTimer > 0) {
    state.packTravelTimer = Math.max(0, state.packTravelTimer - dt);
  }

  state.bladeAngle = (state.bladeAngle + bladeProfile.swingSpeed * dt) % TAU;

  state.nextSpawn -= dt;
  const maxMonsters = getMaxMonsters();
  const respawnSpawnLock = state.respawnGraceTimer > RESPAWN_GRACE.duration - 2;
  while (state.nextSpawn <= 0 && state.monsters.length < maxMonsters) {
    if (respawnSpawnLock && state.monsters.length === 0) {
      state.nextSpawn = 0.05;
      break;
    }
    if (state.monsters.length === 0 && state.packTravelTimer > 0) {
      state.nextSpawn = 0.05;
      break;
    }
    state.monsters.push(spawnMonster());
    state.nextSpawn += getSpawnInterval();
  }

  if (state.monsters.length >= maxMonsters && state.nextSpawn < 0.05) {
    state.nextSpawn = 0.05;
  }

  const target = findTargetMonster();
  if (target && target.alive) {
    const dx = target.x - state.playerX;
    const dy = target.y - state.playerY;
    const dist = Math.hypot(dx, dy);

    if (dist > 48) {
      const speed = 124 * (1 + grace.moveBoost);
      state.playerX += (dx / Math.max(dist, 1)) * speed * dt;
      state.playerY += (dy / Math.max(dist, 1)) * speed * dt;
    }
  } else if (state.packTravelTimer > 0) {
    const zone = getCurrentPackZone();
    const dx = zone.x - state.playerX;
    const dy = zone.y - state.playerY;
    const dist = Math.hypot(dx, dy);
    if (dist > 12) {
      const speed = 142 * (1 + grace.moveBoost * 0.55);
      state.playerX += (dx / Math.max(dist, 1)) * speed * dt;
      state.playerY += (dy / Math.max(dist, 1)) * speed * dt;
    }
  }

  if (state.respawnGraceTimer < RESPAWN_GRACE.duration - 1.4) {
    for (const monster of state.monsters) {
      if (!monster.alive) continue;
      const playerDist = Math.hypot(monster.x - state.playerX, monster.y - state.playerY);
      const ringOuter = bladeProfile.orbitRadius + bladeProfile.hitRadius + 24;
      const ringInner = Math.max(10, bladeProfile.orbitRadius - bladeProfile.hitRadius - 24);
      if (playerDist > ringOuter || playerDist < ringInner) continue;
      if (Number.isFinite(monster.bladeHitCd) && monster.bladeHitCd > 0) continue;

      const hpRatio = monster.hp / monster.maxHp;
      const assist = getLevelAssistStats(monster.level);

      const base = stats.baseDamage * rand(0.9, 1.12);
      let damage = base * (1 + grace.outgoingBoost);
      if (assist.gap > 0) {
        damage *= 1 + assist.damageBoost;
      }
      if (hpRatio <= 0.3) {
        damage *= 1 + stats.executionerBonus;
      }

      const isCrit = Math.random() < stats.critChance;
      if (isCrit) damage *= stats.critMultiplier;

      damage = Math.max(damage, assist.minDamage);

      monster.hp -= damage;
      let appliedPoison = false;
      if (stats.poisonChance > 0 && Math.random() < stats.poisonChance) {
        monster.poisonTimer = Math.max(monster.poisonTimer, 2.3);
        monster.poisonDps = Math.max(monster.poisonDps, stats.baseDamage * stats.poisonScale * 0.6);
        appliedPoison = true;
      }

      const attackFx = pickAttackEffect(stats, {
        isCrit,
        appliedPoison,
        hpRatio,
      });
      spawnSkillImpact(attackFx.kind, monster.x, monster.y, 1 + (isCrit ? 0.3 : 0));
      combatCue.impactKind = attackFx.kind;
      combatCue.impactTimer = 1.1;
      const isBasicHit = attackFx.key === SOUND_KEY.HIT;
      playSfx(attackFx.key, {
        volume: attackFx.volume * (isBasicHit ? 1.06 : 0.92),
        playbackRate: rand(
          isCrit ? 0.92 : isBasicHit ? 0.82 : 0.96,
          isCrit ? 1.04 : isBasicHit ? 0.98 : 1.12,
        ),
      });

      spawnBloodBurst(
        monster.x,
        monster.y,
        isCrit ? JUICE_PROFILE.crit.sparks : JUICE_PROFILE.hit.sparks,
        isCrit ? JUICE_PROFILE.crit.intensity : JUICE_PROFILE.hit.intensity,
      );
      spawnFloatText(`-${Math.floor(damage)}`, monster.x, monster.y - 25, isCrit ? "#ffe3a2" : "#f6d0d0", 0.5);
      triggerScreenShake(isCrit ? JUICE_PROFILE.crit.shake : JUICE_PROFILE.hit.shake, isCrit ? "crit" : "hit");
      recordJuice("hit");

      if (isCrit) {
        if (Math.random() < 0.35) pushToast(`치명타 ${Math.floor(damage)}!`);
        triggerHaptic("crit", { damage: Math.floor(damage) });
      }
      monster.bladeHitCd = bladeProfile.hitCooldown * rand(0.92, 1.12);
      if (monster.hp <= 0) {
        onMonsterKilled(monster);
      }
    }
  }

  for (let i = state.monsters.length - 1; i >= 0; i -= 1) {
    const monster = state.monsters[i];
    if (!monster.alive) {
      state.monsters.splice(i, 1);
      continue;
    }

    const dx = state.playerX - monster.x;
    const dy = state.playerY - monster.y;
    const dist = Math.hypot(dx, dy);

    monster.bladeHitCd = Number.isFinite(monster.bladeHitCd)
      ? Math.max(0, monster.bladeHitCd - dt)
      : 0;

    if (dist > 52) {
      const speedFactor = monster.id === state.targetMonsterId ? 1.08 : 0.98;
      const speed = monster.speed * speedFactor;
      monster.x += (dx / Math.max(dist, 1)) * speed * dt;
      monster.y += (dy / Math.max(dist, 1)) * speed * dt;
    }

    if (monster.poisonTimer > 0) {
      monster.poisonTimer -= dt;
      const poisonDamage = monster.poisonDps * dt;
      monster.hp -= poisonDamage;
      if (Math.random() < 0.12) {
        spawnFloatText("독", monster.x + rand(-10, 10), monster.y - 22, "#87d96c", 0.38);
      }
      if (monster.hp <= 0) {
        onMonsterKilled(monster, "poison");
        continue;
      }
    }

    monster.attackCd -= dt;
    if (dist <= 60 && monster.attackCd <= 0) {
      monster.attackCd = monster.attackInterval;
      if (Math.random() < stats.dodgeChance) {
        spawnFloatText("회피", state.playerX + rand(-8, 8), state.playerY - 26, "#8fc7ff", 0.48);
        if (state.skills.shadow_dance > 0) {
          spawnSkillImpact("shadow_dance", state.playerX, state.playerY, 1 + state.skills.shadow_dance * 0.2);
        }
        playSfx(SOUND_KEY.DODGE, { volume: 0.52, playbackRate: rand(0.95, 1.08) });
        continue;
      }

      const enemyAssist = getLevelAssistStats(monster.level);
      const hit = monster.damage
        * rand(0.88, 1.1)
        * SURVIVAL_TUNING.incomingDamageScale
        * (1 - enemyAssist.enemyDamageReduce)
        * (1 - grace.incomingReduce);
      state.playerHp = clamp(state.playerHp - hit, 0, state.playerMaxHp);
      spawnFloatText(`-${Math.floor(hit)}`, state.playerX, state.playerY - 30, "#ffb3b3", 0.48);
      triggerScreenShake(JUICE_PROFILE.enemyHit.shake, "enemyHit");
      if (state.playerHp <= 0) {
        playSfx(SOUND_KEY.PLAYER_DEATH, { volume: 0.9, playbackRate: 0.9 });
        state.deathStreak = clamp(state.deathStreak + 1, 0, 50);
        state.respawnGraceTimer = RESPAWN_GRACE.duration;
        triggerSoulReclaim();
        state.playerHp = state.playerMaxHp;
        state.playerX = RESPAWN_POINT.x;
        state.playerY = RESPAWN_POINT.y;
        state.monsters.length = 0;
        state.targetMonsterId = null;
        state.nextTargetMonsterId = null;
        state.nextSpawn = 0.9;
        state.packTravelTimer = 0.4;
        spawnSkillImpact("respawn", state.playerX, state.playerY, 1.2 + state.deathStreak * 0.1);
        addLog(`사망: 아레나에서 부활했습니다. (연속 사망 ${state.deathStreak})`);
        pushToast("사망! 부활 보호 8초 적용");
        syncCoinState("death");
        break;
      }
    }
  }

  if (soulReclaimFx.timer > 0) {
    soulReclaimFx.timer = Math.max(0, soulReclaimFx.timer - dt);
  }

  const magnet = 82 + stats.magnetBonus;
  let pickedAnyDrop = false;
  for (let i = state.drops.length - 1; i >= 0; i -= 1) {
    const drop = state.drops[i];
    drop.wobble += dt * 3.4;
    drop.y += Math.sin(drop.wobble) * 0.25;

    const dx = state.playerX - drop.x;
    const dy = state.playerY - drop.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= magnet) {
      const speed = 260;
      drop.x += (dx / Math.max(dist, 1)) * speed * dt;
      drop.y += (dy / Math.max(dist, 1)) * speed * dt;
    }

    if (dist <= 14) {
      pickupDrop(drop);
      state.drops.splice(i, 1);
      pickedAnyDrop = true;
    }
  }

  autoMergeTimer -= dt;
  if (pickedAnyDrop || autoMergeTimer <= 0) {
    autoMergeDaggers(false);
    autoMergeTimer = pickedAnyDrop ? 0.34 : 0.85;
  }

  for (let i = state.coins.length - 1; i >= 0; i -= 1) {
    const coin = state.coins[i];
    coin.wobble += dt * 5.2;
    coin.vx *= 0.9;
    coin.vy *= 0.9;
    coin.x += coin.vx * dt;
    coin.y += coin.vy * dt;
    coin.y += Math.sin(coin.wobble) * 0.18;
    coin.x = clamp(coin.x, 16, arena.width - 16);
    coin.y = clamp(coin.y, 26, arena.height - 16);

    const dx = state.playerX - coin.x;
    const dy = state.playerY - coin.y;
    let dist = Math.hypot(dx, dy);
    const reclaimPull = coin.reclaiming || soulReclaimFx.timer > 0;
    if (reclaimPull) {
      const speed = COIN_RECLAIM.pullSpeed;
      coin.x += (dx / Math.max(dist, 1)) * speed * dt;
      coin.y += (dy / Math.max(dist, 1)) * speed * dt;
      dist = Math.hypot(state.playerX - coin.x, state.playerY - coin.y);
    }

    if (reclaimPull && dist <= 24) {
      collectCoin(coin, "reclaim");
      state.coins.splice(i, 1);
      syncCoinState("reclaim");
    }
  }

  if (soulReclaimFx.timer <= 0) {
    for (let i = state.coins.length - 1; i >= 0; i -= 1) {
      const coin = state.coins[i];
      if (!coin.reclaiming) continue;
      collectCoin(coin, "reclaim");
      state.coins.splice(i, 1);
      syncCoinState("reclaim");
    }
  }

  for (let i = bloodSparks.length - 1; i >= 0; i -= 1) {
    const spark = bloodSparks[i];
    spark.t -= dt;
    spark.x += spark.vx * dt;
    spark.y += spark.vy * dt;
    spark.vx *= 0.94;
    spark.vy *= 0.94;
    if (spark.t <= 0) bloodSparks.splice(i, 1);
  }

  for (let i = levelUpBursts.length - 1; i >= 0; i -= 1) {
    levelUpBursts[i].t -= dt;
    if (levelUpBursts[i].t <= 0) levelUpBursts.splice(i, 1);
  }

  for (let i = killTransitions.length - 1; i >= 0; i -= 1) {
    killTransitions[i].t -= dt;
    if (killTransitions[i].t <= 0) killTransitions.splice(i, 1);
  }

  for (let i = targetSwitchBursts.length - 1; i >= 0; i -= 1) {
    targetSwitchBursts[i].t -= dt;
    if (targetSwitchBursts[i].t <= 0) targetSwitchBursts.splice(i, 1);
  }

  for (let i = dropPulses.length - 1; i >= 0; i -= 1) {
    dropPulses[i].t -= dt;
    if (dropPulses[i].t <= 0) dropPulses.splice(i, 1);
  }

  for (let i = skillImpacts.length - 1; i >= 0; i -= 1) {
    skillImpacts[i].t -= dt;
    if (skillImpacts[i].t <= 0) skillImpacts.splice(i, 1);
  }

  for (let i = floatingTexts.length - 1; i >= 0; i -= 1) {
    const item = floatingTexts[i];
    item.t -= dt;
    item.y = item.baseY - (1 - item.t / item.life) * 26;
    if (item.t <= 0) floatingTexts.splice(i, 1);
  }

  state.playerX = clamp(state.playerX, 28, arena.width - 28);
  state.playerY = clamp(state.playerY, 48, arena.height - 28);

  screenShakePower = Math.max(0, screenShakePower - dt * 11.5);

  autoSaveTimer -= dt;
  if (autoSaveTimer <= 0) {
    autoSaveTimer = 5;
    saveState();
  }
}

function drawWorldAtmosphere(worldTier) {
  const now = performance.now();

  if (worldTier.atmosphere === "marsh") {
    for (let i = 0; i < 5; i += 1) {
      const y = 52 + i * 76 + Math.sin(now / 760 + i * 0.85) * 10;
      const alpha = 0.04 + i * 0.01;
      ctx.fillStyle = `rgba(165,224,182,${alpha.toFixed(3)})`;
      ctx.fillRect(-20, y, arena.width + 40, 18);
    }
    return;
  }

  if (worldTier.atmosphere === "embers") {
    const floorGlow = ctx.createLinearGradient(0, arena.height - 120, 0, arena.height);
    floorGlow.addColorStop(0, "rgba(255,126,84,0)");
    floorGlow.addColorStop(1, "rgba(255,126,84,0.16)");
    ctx.fillStyle = floorGlow;
    ctx.fillRect(0, arena.height - 120, arena.width, 120);

    ctx.strokeStyle = "rgba(255,166,120,0.16)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 7; i += 1) {
      const baseX = ((i * 118 + now * 0.03) % (arena.width + 80)) - 40;
      const lift = Math.sin(now / 410 + i * 0.7) * 8;
      ctx.beginPath();
      ctx.moveTo(baseX, arena.height - 16 + lift);
      ctx.lineTo(baseX + 10, arena.height - 34 + lift);
      ctx.lineTo(baseX + 4, arena.height - 56 + lift);
      ctx.stroke();
    }
    return;
  }

  if (worldTier.atmosphere === "void") {
    for (let i = 0; i < 28; i += 1) {
      const twinkle = 0.08 + Math.sin(now / 820 + i * 0.9) * 0.04;
      const x = (i * 97) % arena.width;
      const y = (i * 53) % arena.height;
      ctx.fillStyle = `rgba(178,206,255,${twinkle.toFixed(3)})`;
      ctx.fillRect(x, y, 2, 2);
    }

    ctx.strokeStyle = "rgba(151,176,255,0.18)";
    ctx.lineWidth = 1.1;
    for (let i = 0; i < 4; i += 1) {
      const phase = now / 1200 + i * 0.7;
      const cx = 130 + i * 190;
      const cy = 80 + Math.sin(phase) * 6;
      ctx.beginPath();
      ctx.arc(cx, cy, 16 + Math.sin(phase * 1.3) * 2, 0, TAU);
      ctx.stroke();
    }
  }
}

function renderArena() {
  ctx.clearRect(0, 0, arena.width, arena.height);

  ctx.save();
  if (screenShakePower > 0.001) {
    const sx = rand(-screenShakePower, screenShakePower);
    const sy = rand(-screenShakePower, screenShakePower);
    ctx.translate(sx, sy);
  }

  const worldTier = getWorldTier(state.level);
  const field = ctx.createLinearGradient(0, 0, 0, arena.height);
  field.addColorStop(0, worldTier.fieldStops[0]);
  field.addColorStop(0.55, worldTier.fieldStops[1]);
  field.addColorStop(1, worldTier.fieldStops[2]);
  ctx.fillStyle = field;
  ctx.fillRect(0, 0, arena.width, arena.height);

  const moss = ctx.createRadialGradient(410, 220, 60, 410, 220, 360);
  moss.addColorStop(0, worldTier.hazeStops[0]);
  moss.addColorStop(0.6, worldTier.hazeStops[1]);
  moss.addColorStop(1, worldTier.hazeStops[2]);
  ctx.fillStyle = moss;
  ctx.fillRect(0, 0, arena.width, arena.height);

  drawWorldAtmosphere(worldTier);

  const activeZone = getCurrentPackZone();
  for (const zone of PACK_ZONES) {
    const alpha = zone === activeZone ? worldTier.zoneAlphaActive : worldTier.zoneAlphaIdle;
    ctx.strokeStyle = `rgba(${worldTier.zoneTone[0]},${worldTier.zoneTone[1]},${worldTier.zoneTone[2]},${alpha.toFixed(3)})`;
    ctx.setLineDash(zone === activeZone ? worldTier.zoneDashActive : worldTier.zoneDashIdle);
    ctx.lineWidth = zone === activeZone ? 1.4 : 1;
    ctx.beginPath();
    ctx.arc(zone.x, zone.y, zone.spread * 0.72, 0, TAU);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  for (const tuft of groundTufts) {
    const sway = Math.sin(performance.now() / 900 + tuft.phase) * tuft.bend;
    const tuftR = clamp(worldTier.tuftBase[0] + tuft.shade * 0.22, 0, 255);
    const tuftG = clamp(worldTier.tuftBase[1] + tuft.shade * 0.16, 0, 255);
    const tuftB = clamp(worldTier.tuftBase[2] + tuft.shade * 0.08, 0, 255);
    ctx.strokeStyle = `rgba(${Math.round(tuftR)},${Math.round(tuftG)},${Math.round(tuftB)},0.42)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(tuft.x, tuft.y + tuft.size * 0.45);
    ctx.lineTo(tuft.x + sway * tuft.size * 0.55, tuft.y - tuft.size);
    ctx.stroke();
  }

  for (const burst of levelUpBursts) {
    const alpha = clamp(burst.t / burst.life, 0, 1);
    ctx.fillStyle = rgbaTone("levelUp", alpha * 0.34);
    ctx.fillRect(burst.x - 18, burst.y - 86, 36, 120);

    ctx.strokeStyle = rgbaTone("levelUp", alpha * 0.92);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(burst.x, burst.y, (1 - alpha) * 60 + 8, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (const burst of killTransitions) {
    const alpha = clamp(burst.t / burst.life, 0, 1);
    ctx.strokeStyle = rgbaTone("kill", alpha * 0.72);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(burst.x, burst.y, (1 - alpha) * 34 + 20, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (const pulse of dropPulses) {
    const alpha = clamp(pulse.t / pulse.life, 0, 1);
    ctx.strokeStyle = rgbaTone("drop", alpha * 0.6);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(pulse.x, pulse.y, (1 - alpha) * 24 + 10, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (const burst of targetSwitchBursts) {
    const alpha = clamp(burst.t / burst.life, 0, 1);
    ctx.strokeStyle = rgbaTone("targetNext", alpha * 0.65);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(burst.x, burst.y, (1 - alpha) * 20 + 21, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (const drop of state.drops) {
    ctx.save();
    ctx.translate(drop.x, drop.y);
    ctx.rotate(Math.sin(drop.wobble) * 0.15);
    ctx.strokeStyle = rarityColor[drop.rarity] || "#aaa";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7, 7);
    ctx.lineTo(6, -6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-2, 1);
    ctx.lineTo(2, 5);
    ctx.stroke();
    ctx.restore();
  }

  for (const coin of state.coins) {
    const reclaiming = coin.reclaiming || soulReclaimFx.timer > 0;
    if (reclaiming && !isLowFxMode()) {
      const trailAlpha = clamp(soulReclaimFx.timer / COIN_RECLAIM.duration, 0.18, 0.52);
      ctx.strokeStyle = `rgba(255,223,151,${trailAlpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(coin.x, coin.y);
      ctx.lineTo(state.playerX, state.playerY);
      ctx.stroke();
    }

    const pulse = 0.75 + Math.sin(coin.wobble * 1.5) * 0.25;
    ctx.fillStyle = `rgba(240,193,103,${pulse.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(coin.x, coin.y, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,229,158,0.82)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(coin.x, coin.y, 3, 0, Math.PI * 2);
    ctx.stroke();
  }

  const targetId = state.targetMonsterId;
  const nextTargetId = state.nextTargetMonsterId;
  const targetMonster = state.monsters.find((monster) => monster.id === targetId);
  const nextMonster = nextTargetId ? state.monsters.find((monster) => monster.id === nextTargetId) : null;
  let playerFacing = 0;
  if (targetMonster && targetMonster.alive) {
    playerFacing = Math.atan2(targetMonster.y - state.playerY, targetMonster.x - state.playerX);
  } else if (state.packTravelTimer > 0) {
    const zone = getCurrentPackZone();
    playerFacing = Math.atan2(zone.y - state.playerY, zone.x - state.playerX);
  }

  if (targetMonster && nextMonster) {
    const travelPulse = 0.45 + Math.sin(performance.now() / 160) * 0.2;
    ctx.save();
    ctx.setLineDash([6, 5]);
    ctx.strokeStyle = rgbaTone("targetNext", isLowFxMode() ? 0.3 : travelPulse);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(targetMonster.x, targetMonster.y);
    ctx.lineTo(nextMonster.x, nextMonster.y);
    ctx.stroke();
    ctx.restore();
  }

  for (const monster of state.monsters) {
    const isTarget = monster.id === targetId;
    const isNextTarget = nextTargetId && monster.id === nextTargetId;

    if (isTarget) {
      ctx.strokeStyle = rgbaTone("targetNow", 0.75);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(monster.x, monster.y, 25 + Math.sin(performance.now() / 130) * 2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = rgbaTone("targetNow", isLowFxMode() ? 0.5 : 0.82);
      ctx.beginPath();
      ctx.moveTo(monster.x, monster.y - 33);
      ctx.lineTo(monster.x - 5, monster.y - 42);
      ctx.lineTo(monster.x + 5, monster.y - 42);
      ctx.closePath();
      ctx.fill();
    }

    if (isNextTarget) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = rgbaTone("targetNext", 0.62);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(monster.x, monster.y, 28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    drawMonsterSprite(monster);

    ctx.fillStyle = "#151a24";
    ctx.fillRect(monster.x - 24, monster.y - 34, 48, 6);
    ctx.fillStyle = "#bf2c3d";
    ctx.fillRect(monster.x - 24, monster.y - 34, clamp(monster.hp / monster.maxHp, 0, 1) * 48, 6);

    ctx.fillStyle = "#d6dced";
    ctx.font = "12px Trebuchet MS";
    ctx.textAlign = "center";
    ctx.fillText(`${monster.name} Lv.${monster.level}`, monster.x, monster.y - 42);

    if (isNextTarget) {
      ctx.fillStyle = rgbaTone("targetNext", 0.92);
      ctx.font = "11px Trebuchet MS";
      ctx.fillText("다음", monster.x, monster.y + 34);
    }
  }

  const bladeProfile = getBladeProfile(getCombatStats());
  const bladePoints = getBladeContactPoints(bladeProfile);
  const bladeStyle = getAttackStyle();
  const bladePalette = getBladeStylePalette(bladeStyle);

  ctx.strokeStyle = `rgba(${bladePalette.trail},${isLowFxMode() ? "0.26" : "0.42"})`;
  ctx.lineWidth = bladeStyle === "광폭" ? 2.1 : 1.5;
  for (const blade of bladePoints) {
    ctx.beginPath();
    ctx.arc(
      state.playerX,
      state.playerY,
      bladeProfile.orbitRadius,
      blade.angle - 0.42,
      blade.angle + 0.08,
    );
    ctx.stroke();
  }

  for (const blade of bladePoints) {
    ctx.save();
    ctx.translate(blade.x, blade.y);
    ctx.rotate(blade.angle + Math.PI / 2);
    ctx.fillStyle = `rgba(${bladePalette.glow},0.76)`;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(4, 8);
    ctx.lineTo(0, 6);
    ctx.lineTo(-4, 8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = `rgba(${bladePalette.edge},0.92)`;
    ctx.lineWidth = bladeStyle === "암살" ? 2 : 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(0, 9);
    ctx.stroke();
    ctx.restore();
  }

  drawPlayerSprite(playerFacing, bladeStyle);

  if (state.skills.killer_instinct > 0) {
    const alpha = isLowFxMode() ? 0.2 : 0.38;
    const ring = 22 + Math.sin(performance.now() / Math.max(140, 220 - state.skills.killer_instinct * 28)) * 2;
    ctx.strokeStyle = `rgba(247,184,115,${alpha.toFixed(3)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(state.playerX, state.playerY, ring, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (state.respawnGraceTimer > 0) {
    const alpha = clamp(state.respawnGraceTimer / RESPAWN_GRACE.duration, 0.2, 0.85);
    ctx.strokeStyle = `rgba(116,212,255,${alpha.toFixed(3)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(state.playerX, state.playerY, 25 + Math.sin(performance.now() / 120) * 1.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = "#151a24";
  ctx.fillRect(state.playerX - 24, state.playerY - 31, 48, 6);
  ctx.fillStyle = "#4db56d";
  ctx.fillRect(state.playerX - 24, state.playerY - 31, (state.playerHp / state.playerMaxHp) * 48, 6);

  ctx.fillStyle = "#d8deee";
  ctx.font = "12px Trebuchet MS";
  ctx.textAlign = "center";
  ctx.fillText(`모험가 Lv.${state.level}`, state.playerX, state.playerY - 39);

  for (const spark of bloodSparks) {
    const alpha = clamp(spark.t / spark.life, 0, 1);
    ctx.fillStyle = `rgba(${spark.color},${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const item of floatingTexts) {
    const alpha = clamp(item.t / item.life, 0, 1);
    const [r, g, b] = hexToRgb(item.color);
    ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
    ctx.font = "bold 13px Trebuchet MS";
    ctx.textAlign = "center";
    ctx.fillText(item.text, item.x, item.y);
  }

  for (const fx of skillImpacts) {
    drawSkillImpactFx(fx);
  }

  ctx.restore();
}

function drawMonsterSprite(monster) {
  const facing = Math.atan2(state.playerY - monster.y, state.playerX - monster.x);
  const wobble = Math.sin(performance.now() / 210 + monster.x * 0.02) * 0.7;
  const scale = (Number.isFinite(monster.scale) ? monster.scale : 1)
    * (Number.isFinite(monster.bodyStretch) ? monster.bodyStretch : 1);
  const hornScale = Number.isFinite(monster.hornScale) ? monster.hornScale : 1;
  const finScale = Number.isFinite(monster.finScale) ? monster.finScale : 1;
  const baseProfile = {
    stalker: { front: 21, side: 13, back: 15, horn: 10, shadow: 19 },
    fiend: { front: 22, side: 15, back: 17, horn: 11, shadow: 21 },
    brute: { front: 24, side: 17, back: 19, horn: 7, shadow: 23 },
  }[monster.shape] || { front: 22, side: 15, back: 17, horn: 10, shadow: 21 };
  const silhouette = {
    eel: { front: 1.24, side: 0.84, back: 1.08 },
    ripper: { front: 1.16, side: 1.12, back: 0.92 },
    tank: { front: 0.96, side: 1.24, back: 1.18 },
    shield: { front: 1.06, side: 1.14, back: 1.22 },
    scythe: { front: 1.18, side: 0.96, back: 1.12 },
    standard: { front: 1, side: 1, back: 1 },
  }[monster.silhouette] || { front: 1, side: 1, back: 1 };
  const profile = {
    front: baseProfile.front * scale,
    side: baseProfile.side * scale,
    back: baseProfile.back * scale,
    horn: baseProfile.horn * hornScale * scale,
    shadow: baseProfile.shadow * scale,
  };
  const shell = {
    front: profile.front * silhouette.front,
    side: profile.side * silhouette.side,
    back: profile.back * silhouette.back,
  };

  const [r, g, b] = hexToRgb(monster.color || "#74252f");
  const bodyColor = `rgb(${Math.floor(r * 0.96)},${Math.floor(g * 0.96)},${Math.floor(b * 0.96)})`;
  const armorColor = monster.armorTint
    || `rgb(${Math.floor(r * 0.5)},${Math.floor(g * 0.38)},${Math.floor(b * 0.38)})`;
  const finColor = monster.finColor
    || `rgba(${Math.floor(r * 0.35)},${Math.floor(g * 0.24)},${Math.floor(b * 0.24)},0.84)`;
  const eyeGlow = monster.eyeColor
    || `rgba(${Math.min(255, r + 102)},${Math.min(255, g + 66)},${Math.min(255, b + 42)},0.82)`;
  const [sr, sg, sb] = hexToRgb(monster.secondaryColor || "#4e2229");
  const shadowAlpha = Number.isFinite(monster.shadowAlpha) ? monster.shadowAlpha : 0.3;
  const tailType = monster.tailType || "fin";
  const crestType = monster.crestType || "none";
  const patternType = monster.patternType || (monster.hasStripe ? "stripe" : "none");

  ctx.fillStyle = `rgba(10,12,17,${shadowAlpha.toFixed(3)})`;
  ctx.beginPath();
  ctx.ellipse(monster.x, monster.y + 16, profile.shadow, 7 * scale, 0, 0, TAU);
  ctx.fill();

  ctx.save();
  ctx.translate(monster.x, monster.y + wobble);
  ctx.rotate(facing);

  ctx.fillStyle = finColor;
  if (tailType === "fork") {
    ctx.beginPath();
    ctx.moveTo(-shell.back - 2, -shell.side * 0.62 * finScale);
    ctx.lineTo(-shell.back - 11 * scale * finScale, -3 * finScale);
    ctx.lineTo(-shell.back - 3, -shell.side * 0.18);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-shell.back - 2, shell.side * 0.62 * finScale);
    ctx.lineTo(-shell.back - 11 * scale * finScale, 3 * finScale);
    ctx.lineTo(-shell.back - 3, shell.side * 0.18);
    ctx.closePath();
    ctx.fill();
  } else if (tailType === "whip" || tailType === "needle") {
    const tailLen = (tailType === "whip" ? 18 : 15) * scale * finScale;
    ctx.beginPath();
    ctx.moveTo(-shell.back - 2, -shell.side * 0.2);
    ctx.lineTo(-shell.back - tailLen * 0.45, -shell.side * 0.1);
    ctx.lineTo(-shell.back - tailLen, 0);
    ctx.lineTo(-shell.back - tailLen * 0.45, shell.side * 0.1);
    ctx.lineTo(-shell.back - 2, shell.side * 0.2);
    ctx.closePath();
    ctx.fill();
  } else if (tailType === "club") {
    const tailLen = 15 * scale * finScale;
    ctx.beginPath();
    ctx.moveTo(-shell.back - 2, -shell.side * 0.38);
    ctx.lineTo(-shell.back - tailLen * 0.6, -shell.side * 0.44);
    ctx.lineTo(-shell.back - tailLen, 0);
    ctx.lineTo(-shell.back - tailLen * 0.6, shell.side * 0.44);
    ctx.lineTo(-shell.back - 2, shell.side * 0.38);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(-shell.back - 2, -shell.side * 0.64 * finScale);
    ctx.lineTo(-shell.back - 10 * scale * finScale, 0);
    ctx.lineTo(-shell.back - 2, shell.side * 0.64 * finScale);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  ctx.moveTo(shell.front, 0);
  ctx.lineTo(shell.side * 0.58, -shell.side);
  ctx.lineTo(-shell.back * 0.34, -shell.side * 1.1);
  ctx.lineTo(-shell.back, -shell.side * 0.52);
  ctx.lineTo(-shell.back, shell.side * 0.52);
  ctx.lineTo(-shell.back * 0.34, shell.side * 1.1);
  ctx.lineTo(shell.side * 0.58, shell.side);
  ctx.closePath();
  ctx.fill();

  if (crestType === "spine") {
    ctx.fillStyle = `rgba(${sr},${sg},${sb},0.64)`;
    for (let i = 0; i < 3; i += 1) {
      const px = -shell.back * 0.45 + i * shell.back * 0.22;
      ctx.beginPath();
      ctx.moveTo(px, -shell.side * 0.88);
      ctx.lineTo(px + shell.side * 0.12, -shell.side * 1.28);
      ctx.lineTo(px + shell.side * 0.24, -shell.side * 0.82);
      ctx.closePath();
      ctx.fill();
    }
  } else if (crestType === "plates") {
    ctx.fillStyle = `rgba(${sr},${sg},${sb},0.58)`;
    ctx.fillRect(-shell.back * 0.18, -shell.side * 0.78, shell.side * 0.34, shell.side * 0.24);
    ctx.fillRect(shell.side * 0.1, -shell.side * 0.72, shell.side * 0.34, shell.side * 0.22);
  } else if (crestType === "frill") {
    ctx.strokeStyle = `rgba(${sr},${sg},${sb},0.62)`;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-shell.back * 0.4, -shell.side * 0.92);
    ctx.lineTo(shell.side * 0.12, -shell.side * 1.08);
    ctx.lineTo(shell.front * 0.16, -shell.side * 0.44);
    ctx.stroke();
  }

  if (monster.shape !== "brute") {
    ctx.fillStyle = "rgba(18,12,14,0.72)";
    ctx.beginPath();
    ctx.moveTo(-shell.back * 0.08, -shell.side * 0.9);
    ctx.lineTo(-shell.back * 0.42, -shell.side - profile.horn);
    ctx.lineTo(shell.front * 0.02, -shell.side * 0.35);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-shell.back * 0.08, shell.side * 0.9);
    ctx.lineTo(-shell.back * 0.42, shell.side + profile.horn);
    ctx.lineTo(shell.front * 0.02, shell.side * 0.35);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = "rgba(27,18,20,0.68)";
    ctx.beginPath();
    ctx.moveTo(-2 * scale, -shell.side * 0.95);
    ctx.lineTo(shell.side * 0.5, -shell.side * 1.38);
    ctx.lineTo(shell.side * 0.6, -shell.side * 0.56);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-2 * scale, shell.side * 0.95);
    ctx.lineTo(shell.side * 0.5, shell.side * 1.38);
    ctx.lineTo(shell.side * 0.6, shell.side * 0.56);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = armorColor;
  ctx.beginPath();
  ctx.moveTo(shell.front * 0.2, 0);
  ctx.lineTo(-shell.back * 0.16, -shell.side * 0.62);
  ctx.lineTo(-shell.back * 0.47, 0);
  ctx.lineTo(-shell.back * 0.16, shell.side * 0.62);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = eyeGlow;
  ctx.beginPath();
  const eyeOffset = Number.isFinite(monster.eyeOffset) ? monster.eyeOffset : 0;
  ctx.moveTo(shell.front * 0.2, -4 + eyeOffset);
  ctx.lineTo(shell.front * 0.62, -0.5 + eyeOffset);
  ctx.lineTo(shell.front * 0.2, 2.9 + eyeOffset);
  ctx.lineTo(shell.front * 0.07, 0);
  ctx.closePath();
  ctx.fill();

  const eyeWidth = Math.max(2.5, shell.front * 0.15);
  ctx.fillStyle = "rgba(255,236,194,0.88)";
  ctx.fillRect(shell.front * 0.34, -4 + eyeOffset, eyeWidth, 2.2);
  ctx.fillRect(shell.front * 0.34, 1.8 + eyeOffset, eyeWidth, 2.2);

  if (patternType === "stripe") {
    const stripeShift = Math.sin((monster.patternSeed || 0) + performance.now() / 1500) * 0.8;
    ctx.strokeStyle = "rgba(255,236,198,0.22)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-shell.back * 0.25, -shell.side * 0.55 + stripeShift);
    ctx.lineTo(shell.front * 0.45, -shell.side * 0.15 + stripeShift);
    ctx.moveTo(-shell.back * 0.28, shell.side * 0.42 - stripeShift);
    ctx.lineTo(shell.front * 0.3, shell.side * 0.16 - stripeShift);
    ctx.stroke();
  } else if (patternType === "spots") {
    ctx.fillStyle = `rgba(${sr},${sg},${sb},0.4)`;
    ctx.beginPath();
    ctx.arc(-shell.back * 0.12, -shell.side * 0.18, 1.8 * scale, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(shell.front * 0.16, shell.side * 0.21, 1.6 * scale, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-shell.back * 0.3, shell.side * 0.05, 1.4 * scale, 0, TAU);
    ctx.fill();
  } else if (patternType === "vein") {
    ctx.strokeStyle = `rgba(${sr},${sg},${sb},0.36)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-shell.back * 0.42, -shell.side * 0.2);
    ctx.lineTo(-shell.back * 0.04, -shell.side * 0.38);
    ctx.lineTo(shell.front * 0.2, -shell.side * 0.06);
    ctx.moveTo(-shell.back * 0.26, shell.side * 0.22);
    ctx.lineTo(shell.front * 0.22, shell.side * 0.34);
    ctx.stroke();
  }

  if (monster.variant === "warden") {
    ctx.strokeStyle = "rgba(244,224,181,0.24)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-shell.back * 0.05, 0, shell.side * 0.48, 0.35, 2.75);
    ctx.stroke();
  } else if (monster.variant === "mauler") {
    ctx.fillStyle = "rgba(22,12,9,0.54)";
    ctx.beginPath();
    ctx.moveTo(shell.front * 0.08, -shell.side * 0.14);
    ctx.lineTo(shell.front * 0.45, -shell.side * 0.07);
    ctx.lineTo(shell.front * 0.48, shell.side * 0.07);
    ctx.lineTo(shell.front * 0.08, shell.side * 0.14);
    ctx.closePath();
    ctx.fill();
  } else if (monster.variant === "fang") {
    ctx.fillStyle = "rgba(245,221,195,0.65)";
    ctx.beginPath();
    ctx.moveTo(shell.front * 0.32, -1);
    ctx.lineTo(shell.front * 0.48, -4.8);
    ctx.lineTo(shell.front * 0.46, 0.7);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(shell.front * 0.32, 1);
    ctx.lineTo(shell.front * 0.48, 4.8);
    ctx.lineTo(shell.front * 0.46, -0.7);
    ctx.closePath();
    ctx.fill();
  } else if (monster.variant === "leech") {
    ctx.strokeStyle = "rgba(182,225,255,0.32)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(-shell.back * 0.18, 0, shell.side * 0.28, 0.1, 3.03);
    ctx.stroke();
  }

  ctx.restore();
}

function getPlayerPaletteByStyle(style) {
  if (style === "독살") {
    return { shell: "#5b7f6a", core: "#395043", trim: "#bce7c2" };
  }
  if (style === "그림자") {
    return { shell: "#6379a6", core: "#394562", trim: "#d0ddff" };
  }
  if (style === "광폭") {
    return { shell: "#90745e", core: "#5d4739", trim: "#ffd9b0" };
  }
  if (style === "수확") {
    return { shell: "#8f7d54", core: "#5e4e34", trim: "#ffe3a2" };
  }
  return { shell: "#7a849c", core: "#4b556b", trim: "#dee7fb" };
}

function drawPlayerSprite(facing, bladeStyle) {
  const palette = getPlayerPaletteByStyle(bladeStyle);
  const bob = Math.sin(performance.now() / 170) * 0.55;

  ctx.fillStyle = "rgba(8,12,19,0.34)";
  ctx.beginPath();
  ctx.ellipse(state.playerX, state.playerY + 15, 19, 8, 0, 0, TAU);
  ctx.fill();

  ctx.save();
  ctx.translate(state.playerX, state.playerY + bob);
  ctx.rotate(facing);

  ctx.fillStyle = palette.shell;
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.lineTo(8, -15);
  ctx.lineTo(-7, -14);
  ctx.lineTo(-18, -6);
  ctx.lineTo(-22, 0);
  ctx.lineTo(-18, 6);
  ctx.lineTo(-7, 14);
  ctx.lineTo(8, 15);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = palette.core;
  ctx.beginPath();
  ctx.moveTo(9, 0);
  ctx.lineTo(-1, -8);
  ctx.lineTo(-11, 0);
  ctx.lineTo(-1, 8);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#dce4f6";
  ctx.beginPath();
  ctx.moveTo(12, 0);
  ctx.lineTo(5, -8);
  ctx.lineTo(-2, -7);
  ctx.lineTo(-5, 0);
  ctx.lineTo(-2, 7);
  ctx.lineTo(5, 8);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#1b2435";
  ctx.fillRect(4, -2, 6.5, 4);

  ctx.strokeStyle = palette.trim;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-10, -8);
  ctx.lineTo(-4, -13);
  ctx.moveTo(-10, 8);
  ctx.lineTo(-4, 13);
  ctx.stroke();

  ctx.fillStyle = palette.trim;
  ctx.beginPath();
  ctx.moveTo(15, 0);
  ctx.lineTo(23, -3.8);
  ctx.lineTo(23, 3.8);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function hexToRgb(color) {
  if (!color || color[0] !== "#") return [244, 213, 213];
  const hex = color.length === 4
    ? `#${color[1]}${color[1]}${color[2]}${color[2]}${color[3]}${color[3]}`
    : color;
  const value = Number.parseInt(hex.slice(1), 16);
  if (!Number.isFinite(value)) return [244, 213, 213];
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function rgbaTone(tone, alpha) {
  const rgb = JUICE_TONE[tone] || JUICE_TONE.hit;
  const safeAlpha = clamp(alpha, 0, 1);
  return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${safeAlpha.toFixed(3)})`;
}

function drawSkillImpactFx(fx) {
  const alpha = clamp(fx.t / fx.life, 0, 1);
  const growth = (1 - alpha) * 24 * fx.power;
  const tone = {
    basic: "244,208,170",
    precise_strike: "255,227,162",
    murder_focus: "198,71,82",
    venom_edge: "139,224,129",
    executioner: "245,113,112",
    ambush: "173,129,222",
    shadow_dance: "136,184,255",
    blood_harvest: "211,130,87",
    phantom_rush: "255,193,120",
    respawn: "122,214,255",
    coin_drop: "255,207,118",
    coin_reclaim: "255,236,171",
    twin_slash: "253,210,145",
  }[fx.kind] || "244,208,170";

  if (fx.kind === "twin_slash") {
    ctx.strokeStyle = `rgba(${tone},${(alpha * 0.78).toFixed(3)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(fx.x, fx.y, 10 + growth, -0.7, 0.7);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fx.x, fx.y, 14 + growth, 2.45, 3.75);
    ctx.stroke();
    return;
  }

  ctx.strokeStyle = `rgba(${tone},${(alpha * 0.84).toFixed(3)})`;
  ctx.lineWidth = fx.kind === "executioner" ? 2.4 : 1.8;

  if (fx.kind === "executioner") {
    const slash = 10 + growth * 0.65;
    ctx.beginPath();
    ctx.moveTo(fx.x - slash, fx.y - slash);
    ctx.lineTo(fx.x + slash, fx.y + slash);
    ctx.moveTo(fx.x + slash, fx.y - slash);
    ctx.lineTo(fx.x - slash, fx.y + slash);
    ctx.stroke();
    return;
  }

  if (fx.kind === "venom_edge") {
    const spike = 8 + growth * 0.5;
    ctx.beginPath();
    ctx.moveTo(fx.x, fx.y - spike);
    ctx.lineTo(fx.x + spike * 0.5, fx.y + spike * 0.35);
    ctx.lineTo(fx.x, fx.y + spike * 0.8);
    ctx.lineTo(fx.x - spike * 0.5, fx.y + spike * 0.35);
    ctx.closePath();
    ctx.stroke();
    return;
  }

  if (fx.kind === "shadow_dance") {
    const orbit = 10 + growth * 0.35;
    ctx.beginPath();
    ctx.arc(fx.x, fx.y, orbit, 0.2, 2.8);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fx.x + 2, fx.y - 1, orbit + 4, 3.4, 5.95);
    ctx.stroke();
    return;
  }

  if (fx.kind === "murder_focus") {
    const size = 7 + growth * 0.4;
    ctx.beginPath();
    ctx.moveTo(fx.x, fx.y - size);
    ctx.lineTo(fx.x + size, fx.y);
    ctx.lineTo(fx.x, fx.y + size);
    ctx.lineTo(fx.x - size, fx.y);
    ctx.closePath();
    ctx.stroke();
    return;
  }

  if (fx.kind === "phantom_rush") {
    const radius = 8 + growth * 0.5;
    ctx.beginPath();
    ctx.arc(fx.x, fx.y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(fx.x - radius, fx.y);
    ctx.lineTo(fx.x - radius - 8, fx.y + 4);
    ctx.moveTo(fx.x + radius, fx.y);
    ctx.lineTo(fx.x + radius + 8, fx.y - 4);
    ctx.stroke();
    return;
  }

  if (fx.kind === "coin_reclaim") {
    const radius = 16 + growth * 0.45;
    ctx.strokeStyle = `rgba(${tone},${(alpha * 0.9).toFixed(3)})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(fx.x, fx.y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * TAU + performance.now() / 480;
      const sx = fx.x + Math.cos(angle) * (radius - 4);
      const sy = fx.y + Math.sin(angle) * (radius - 4);
      const ex = fx.x + Math.cos(angle) * (radius + 8);
      const ey = fx.y + Math.sin(angle) * (radius + 8);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
    return;
  }

  ctx.beginPath();
  ctx.arc(fx.x, fx.y, 8 + growth, 0, Math.PI * 2);
  ctx.stroke();

  if (fx.kind === "precise_strike" || fx.kind === "ambush") {
    ctx.beginPath();
    ctx.moveTo(fx.x - 8 - growth * 0.3, fx.y);
    ctx.lineTo(fx.x + 8 + growth * 0.3, fx.y);
    ctx.moveTo(fx.x, fx.y - 8 - growth * 0.3);
    ctx.lineTo(fx.x, fx.y + 8 + growth * 0.3);
    ctx.stroke();
  }
}

function getGrowthHintLabel() {
  if (state.skillPoints > 0) return `성장 유도: SP ${state.skillPoints} 사용 가능`;

  let candidate = null;
  for (const skill of skillDefs) {
    if ((state.skills[skill.id] || 0) >= skill.maxLevel) continue;
    if (skill.requiredLevel <= state.level) continue;
    if (!candidate || skill.requiredLevel < candidate.requiredLevel) {
      candidate = skill;
    }
  }

  if (!candidate) return "성장 유도: 다음 분기 준비 완료";
  const remain = candidate.requiredLevel - state.level;
  return `성장 유도: ${candidate.name}까지 Lv +${remain}`;
}

function buildWorldMapUi() {
  if (!worldMapTrackEl) return;
  worldMapTrackEl.innerHTML = "";
  worldMapCards.clear();

  for (const tier of WORLD_TIER_DEFS) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "world-card";
    card.dataset.tierId = tier.id;
    card.setAttribute("aria-label", `${tier.name} 맵 정보`);
    card.innerHTML = `
      <div class="world-thumb world-${tier.id}">
        <span class="world-lock" aria-hidden="true"></span>
        <span class="world-min-level">Lv.${tier.minLevel}+</span>
      </div>
      <div class="world-meta">
        <strong>${tier.name}</strong>
        <span class="world-meta-sub">구간 목표 ${tier.clearKills > 0 ? `${tier.clearKills} 처치` : "최종 전장"}</span>
      </div>
      <div class="world-progress"></div>
    `;
    card.addEventListener("click", () => {
      const unlocked = getUnlockedWorldTierIndex() >= WORLD_TIER_DEFS.findIndex((item) => item.id === tier.id);
      if (unlocked) {
        pushToast(`${tier.name} 정보 확인`);
      } else {
        const parentIndex = Math.max(0, WORLD_TIER_DEFS.findIndex((item) => item.id === tier.id) - 1);
        const parentTier = WORLD_TIER_DEFS[parentIndex];
        const killCount = getTierKillCount(parentTier.id);
        const clearGoal = Math.max(0, parentTier.clearKills || 0);
        const killNeed = Math.max(0, clearGoal - killCount);
        const levelNeed = Math.max(0, tier.minLevel - state.level);
        pushToast(`잠금: Lv +${levelNeed}, 처치 +${killNeed}`);
      }
    });
    worldMapTrackEl.appendChild(card);
    worldMapCards.set(tier.id, card);
  }
}

function updateWorldMapUi() {
  if (!worldMapTrackEl) return;

  const currentTier = getWorldTier(state.level);
  const unlockedIndex = getUnlockedWorldTierIndex();
  const currentIndex = WORLD_TIER_DEFS.findIndex((tier) => tier.id === currentTier.id);

  for (let i = 0; i < WORLD_TIER_DEFS.length; i += 1) {
    const tier = WORLD_TIER_DEFS[i];
    const card = worldMapCards.get(tier.id);
    if (!card) continue;

    const unlocked = i <= unlockedIndex;
    const active = i === currentIndex;
    const prevTier = i > 0 ? WORLD_TIER_DEFS[i - 1] : null;
    const progressEl = card.querySelector(".world-progress");

    card.classList.toggle("locked", !unlocked);
    card.classList.toggle("unlocked", unlocked);
    card.classList.toggle("active", active);
    card.setAttribute("aria-pressed", active ? "true" : "false");

    if (progressEl) {
      if (unlocked) {
        const ownKills = getTierKillCount(tier.id);
        const goal = tier.clearKills > 0 ? tier.clearKills : 0;
        progressEl.textContent = goal > 0 ? `정복 ${Math.min(ownKills, goal)}/${goal}` : "최종 전장";
      } else if (prevTier) {
        const killCount = getTierKillCount(prevTier.id);
        const prevGoal = Math.max(0, prevTier.clearKills || 0);
        progressEl.textContent = prevGoal > 0
          ? `잠금 · 이전 맵 ${Math.min(killCount, prevGoal)}/${prevGoal}`
          : "잠금";
      } else {
        progressEl.textContent = "잠금";
      }
    }
  }

  if (worldStatusEl) {
    worldStatusEl.textContent = `현재 전장: ${currentTier.name} (Lv.${currentTier.minLevel}+ 구간)`;
  }

  if (worldNextUnlockEl) {
    const nextTier = getNextWorldTier();
    if (!nextTier) {
      worldNextUnlockEl.textContent = "다음 전장: 모든 전장 해금 완료";
    } else {
      const currentUnlockedTier = WORLD_TIER_DEFS[getUnlockedWorldTierIndex()];
      const killCount = getTierKillCount(currentUnlockedTier.id);
      const clearGoal = Math.max(0, currentUnlockedTier.clearKills || 0);
      const levelNeed = Math.max(0, nextTier.minLevel - state.level);
      const killNeed = Math.max(0, clearGoal - killCount);
      if (clearGoal > 0) {
        worldNextUnlockEl.textContent = `다음 전장: ${nextTier.name} · 레벨 ${state.level}/${nextTier.minLevel}, 정복 ${Math.min(killCount, clearGoal)}/${clearGoal} (남음 Lv +${levelNeed}, 처치 +${killNeed})`;
      } else {
        worldNextUnlockEl.textContent = `다음 전장: ${nextTier.name} · 레벨 ${state.level}/${nextTier.minLevel} (남음 Lv +${levelNeed})`;
      }
    }
  }
}

function updateHud() {
  const best = getBestDagger();
  const stats = getCombatStats();

  updatePauseUi();
  updateWorldMapUi();

  levelEl.textContent = String(state.level);
  skillPointsEl.textContent = String(state.skillPoints);
  goldEl.textContent = String(state.gold);
  dpsEl.textContent = String(Math.floor(stats.baseDamage * stats.attackSpeed));
  expFill.style.width = `${(state.exp / state.expToNext) * 100}%`;
  hpFill.style.width = `${(state.playerHp / state.playerMaxHp) * 100}%`;
  expText.textContent = `EXP ${Math.floor(state.exp)} / ${state.expToNext}`;
  hpText.textContent = `HP ${Math.floor(state.playerHp)} / ${state.playerMaxHp}`;
  equippedEl.textContent = `${best.name} Lv.${best.level} (공격력 ${best.damage})`;
  equippedEl.style.color = rarityColor[best.rarity] || "#d9deea";

  skillCta.classList.toggle("attention", state.skillPoints > 0);
  const currentTarget = state.monsters.find((monster) => monster.id === state.targetMonsterId);
  const nextTarget = state.monsters.find((monster) => monster.id === state.nextTargetMonsterId);
  if (targetCurrentEl) targetCurrentEl.textContent = currentTarget ? `${currentTarget.name} Lv.${currentTarget.level}` : "-";
  if (targetNextEl) targetNextEl.textContent = nextTarget ? `${nextTarget.name} Lv.${nextTarget.level}` : "-";
  if (currentTargetBadgeEl) {
    const zone = getCurrentPackZone();
    currentTargetBadgeEl.textContent = currentTarget
      ? `현재 타겟: ${currentTarget.name} Lv.${currentTarget.level}`
      : state.packTravelTimer > 0 ? `현재 타겟: ${zone.name} 이동 중` : "현재 타겟: 탐색 중";
    currentTargetBadgeEl.classList.toggle("active", Boolean(currentTarget));
    currentTargetBadgeEl.classList.toggle("hot", targetCue.swap > 0.02);
  }
  if (nextTargetBadgeEl) {
    nextTargetBadgeEl.textContent = nextTarget
      ? `다음 타겟: ${nextTarget.name} Lv.${nextTarget.level}`
      : "다음 타겟: 대기";
    nextTargetBadgeEl.classList.toggle("active", Boolean(nextTarget));
    nextTargetBadgeEl.classList.toggle("preview", targetCue.preview > 0.02 && Boolean(nextTarget));
  }
  if (audioToggleBtn) audioToggleBtn.textContent = `음향: ${state.audioSettings.mute ? "꺼짐" : "켜짐"}`;
  if (masterVolumeSlider) masterVolumeSlider.value = String(state.audioSettings.master);
  if (bgmVolumeSlider) bgmVolumeSlider.value = String(state.audioSettings.bgm);
  if (sfxVolumeSlider) sfxVolumeSlider.value = String(state.audioSettings.sfx);
  if (masterVolumeValueEl) masterVolumeValueEl.textContent = `${Math.round(state.audioSettings.master * 100)}%`;
  if (bgmVolumeValueEl) bgmVolumeValueEl.textContent = `${Math.round(state.audioSettings.bgm * 100)}%`;
  if (sfxVolumeValueEl) sfxVolumeValueEl.textContent = `${Math.round(state.audioSettings.sfx * 100)}%`;
  if (fieldCoinsEl) fieldCoinsEl.textContent = String(getFieldCoinValue());
  if (totalCoinsEl) totalCoinsEl.textContent = String(state.totalCoinsCollected);
  if (growthHintEl) {
    growthHintEl.textContent = getGrowthHintLabel();
  }
  if (graceStateEl) {
    const sec = Math.ceil(state.respawnGraceTimer);
    graceStateEl.textContent = sec > 0 ? `부활 보호 ${sec}s` : "부활 보호 없음";
    graceStateEl.classList.toggle("active", sec > 0);
  }
  if (respawnBoostUiEl && respawnBoostFillEl && respawnBoostTextEl) {
    const sec = Math.ceil(state.respawnGraceTimer);
    const active = sec > 0;
    const moveBoostPercent = Math.round(RESPAWN_GRACE.moveBoost * 100);
    respawnBoostUiEl.setAttribute("aria-hidden", active ? "false" : "true");
    respawnBoostFillEl.style.width = `${clamp(state.respawnGraceTimer / RESPAWN_GRACE.duration, 0, 1) * 100}%`;
    respawnBoostTextEl.textContent = active ? `이동 +${moveBoostPercent}% · ${sec}s` : `이동 +${moveBoostPercent}%`;
  }
  if (impactStateEl) {
    const kind = combatCue.impactTimer > 0 ? combatCue.impactKind : "basic";
    impactStateEl.dataset.impact = kind;
    impactStateEl.textContent = `타격 시그니처: ${IMPACT_LABEL[kind] || "기본"}`;
  }
  if (hitSoundStateEl) {
    const kind = combatCue.impactTimer > 0 ? combatCue.impactKind : "basic";
    hitSoundStateEl.dataset.impact = kind;
    hitSoundStateEl.textContent = `타격 사운드: ${HIT_SOUND_LABEL[kind] || "스틸 슬래시"}`;
  }
  if (coinFlowStateEl) {
    const flow = combatCue.coinFlowTimer > 0 ? combatCue.coinFlow : "idle";
    coinFlowStateEl.dataset.flow = flow;
    coinFlowStateEl.classList.toggle("active", flow !== "idle");
    coinFlowStateEl.textContent = `코인 상태: ${COIN_FLOW_LABEL[flow] || "드랍 대기"}`;
  }

  const sorted = [...state.inventory].sort((a, b) => b.damage - a.damage);
  inventoryGrid.innerHTML = "";
  for (const item of sorted.slice(0, 80)) {
    const slot = document.createElement("div");
    slot.className = "inv-item";
    slot.style.color = rarityColor[item.rarity] || "#dbe2f0";
    slot.textContent = `${item.name} Lv.${item.level} / ATK ${item.damage}`;
    inventoryGrid.appendChild(slot);
  }

  combatLog.innerHTML = "";
  for (const line of combatLogs) {
    const row = document.createElement("div");
    row.textContent = line;
    combatLog.appendChild(row);
  }
}

function setTreeFilter(filter) {
  skillTreeUiState.treeFilter = filter;
  if (treeFilterBarEl) {
    const buttons = treeFilterBarEl.querySelectorAll(".tree-filter-btn");
    for (const button of buttons) {
      const active = button.dataset.treeFilter === filter;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    }
  }
}

function setAvailableOnlyFilter(enabled) {
  skillTreeUiState.availableOnly = enabled;
  if (skillFilterAvailableBtn) {
    skillFilterAvailableBtn.classList.toggle("active", enabled);
    skillFilterAvailableBtn.setAttribute("aria-pressed", enabled ? "true" : "false");
  }
}

function findRecommendedSkill() {
  const candidates = [];
  for (const skill of skillDefs) {
    const ownLevel = state.skills[skill.id] || 0;
    if (ownLevel >= skill.maxLevel) continue;
    const learnable = canLearn(skill.id) && state.skillPoints > 0;
    const requiredGap = Math.max(0, skill.requiredLevel - state.level);
    candidates.push({
      skill,
      ownLevel,
      learnable,
      requiredGap,
    });
  }

  if (!candidates.length) return null;
  candidates.sort((a, b) => {
    if (a.learnable !== b.learnable) return a.learnable ? -1 : 1;
    if (a.requiredGap !== b.requiredGap) return a.requiredGap - b.requiredGap;
    if (a.ownLevel !== b.ownLevel) return b.ownLevel - a.ownLevel;
    return a.skill.requiredLevel - b.skill.requiredLevel;
  });
  return candidates[0].skill;
}

function getSkillFocusNarrative(skill) {
  if (!skill) {
    return {
      title: "노드를 선택하면 정보가 표시됩니다.",
      desc: "원하는 노드를 눌러 강화 조건을 확인하세요.",
      req: "조건: 노드 클릭 시 선행/레벨/SP 요구치 표시",
    };
  }

  const ownLevel = state.skills[skill.id] || 0;
  let stateText = "잠김";
  if (ownLevel >= skill.maxLevel) stateText = "습득 완료";
  else if (canLearn(skill.id) && state.skillPoints > 0) stateText = "지금 습득 가능";
  else if (state.level < skill.requiredLevel) stateText = `Lv.${skill.requiredLevel} 필요`;
  else if (state.skillPoints <= 0) stateText = "SP 필요";
  else stateText = "선행 스킬 필요";

  const reqParts = [];
  if (state.level < skill.requiredLevel) {
    reqParts.push(`레벨 ${state.level}/${skill.requiredLevel}`);
  }
  const costPoint = Number.isFinite(skill.costPoint) ? clamp(Math.floor(skill.costPoint), 1, 99) : 1;
  if (state.skillPoints < costPoint) {
    reqParts.push(`SP ${state.skillPoints}/${costPoint}`);
  }
  for (const req of skill.requires) {
    const own = state.skills[req.id] || 0;
    if (own < req.level) {
      const reqName = skillById[req.id] ? skillById[req.id].name : req.id;
      reqParts.push(`${reqName} ${own}/${req.level}`);
    }
  }
  const reqText = reqParts.length > 0 ? `미충족: ${reqParts.join(" · ")}` : "모든 조건 충족";

  return {
    title: `${skill.icon} ${skill.name} · Lv ${ownLevel}/${skill.maxLevel}`,
    desc: `${skill.desc} · 상태: ${stateText}`,
    req: `조건: ${reqText}`,
  };
}

function setSkillFocusPanel(skillId) {
  if (!treeFocusTitleEl || !treeFocusDescEl) return;
  const skill = skillId ? skillById[skillId] : null;
  const narrative = getSkillFocusNarrative(skill);
  treeFocusTitleEl.textContent = narrative.title;
  treeFocusDescEl.textContent = narrative.desc;
  if (treeFocusReqEl) treeFocusReqEl.textContent = narrative.req;
}

function refreshRecommendedSkillUi() {
  const recommended = findRecommendedSkill();
  if (treeRecommendTitleEl && treeRecommendReasonEl) {
    if (!recommended) {
      treeRecommendTitleEl.textContent = "모든 노드가 준비되었습니다";
      treeRecommendReasonEl.textContent = "현재 스킬트리 핵심 노드 투자 완료. 원하는 분기에서 세부 수치를 채우세요.";
    } else {
      const ownLevel = state.skills[recommended.id] || 0;
      const learnable = canLearn(recommended.id) && state.skillPoints > 0;
      treeRecommendTitleEl.textContent = `${recommended.icon} ${recommended.name} (${recommended.tree})`;
      treeRecommendReasonEl.textContent = learnable
        ? `지금 투자 가능 · Lv ${ownLevel}/${recommended.maxLevel}`
        : `준비 단계 · Lv.${recommended.requiredLevel}`;
    }
  }

  for (const skill of skillDefs) {
    const node = skillNodes.get(skill.id);
    if (!node) continue;
    const active = Boolean(recommended && recommended.id === skill.id);
    node.classList.toggle("recommended", active);
  }
}

function focusSkillNode(skillId) {
  const node = skillNodes.get(skillId);
  if (!node) return;
  if (typeof node.scrollIntoView === "function") {
    node.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
  }
  if (typeof node.focus === "function") {
    node.focus({ preventScroll: true });
  }
}

function applySkillTreeNodeFilter() {
  for (const skill of skillDefs) {
    const node = skillNodes.get(skill.id);
    if (!node) continue;
    const treeVisible = skillTreeUiState.treeFilter === "all" || skill.tree === skillTreeUiState.treeFilter;
    const available = node.dataset.available === "1";
    const learned = node.dataset.learned === "1";
    const visible = treeVisible && (!skillTreeUiState.availableOnly || available || learned);
    node.classList.toggle("filtered-out", !visible);
    node.setAttribute("aria-hidden", visible ? "false" : "true");
    node.tabIndex = visible ? 0 : -1;
  }

  if (!skillTree || typeof skillTree.querySelectorAll !== "function") return;
  const stages = skillTree.querySelectorAll(".skill-stage");
  for (const stage of stages) {
    const hasVisible = [...stage.querySelectorAll(".skill-node")]
      .some((node) => node.getAttribute("aria-hidden") === "false");
    stage.classList.toggle("filtered-out", !hasVisible);
    stage.setAttribute("aria-hidden", hasVisible ? "false" : "true");
  }

  const columns = skillTree.querySelectorAll(".skill-column");
  for (const column of columns) {
    const hasVisibleStage = [...column.querySelectorAll(".skill-stage")]
      .some((stage) => stage.getAttribute("aria-hidden") === "false");
    column.classList.toggle("filtered-out", !hasVisibleStage);
    column.setAttribute("aria-hidden", hasVisibleStage ? "false" : "true");
  }
}

function refreshSkillTree() {
  for (const skill of skillDefs) {
    const node = skillNodes.get(skill.id);
    if (!node) continue;
    const learned = state.skills[skill.id] > 0;
    const available = canLearn(skill.id) && state.skillPoints > 0;
    const costPoint = Number.isFinite(skill.costPoint) ? clamp(Math.floor(skill.costPoint), 1, 99) : 1;
    const ownLevel = state.skills[skill.id] || 0;
    const ownMax = skill.maxLevel;

    node.classList.toggle("learned", learned);
    node.classList.toggle("available", available);
    node.classList.toggle("locked", !learned && !available);
    node.dataset.available = available ? "1" : "0";
    node.dataset.learned = learned ? "1" : "0";

    const lv = node.querySelector(".lv");
    if (lv) lv.textContent = `Lv ${ownLevel} / ${ownMax}`;
    const stateLabel = node.querySelector(".skill-state");
    if (stateLabel) {
      let label = "잠김";
      let code = "locked";
      if (ownLevel >= ownMax) {
        label = "습득 완료";
        code = "learned";
      } else if (available) {
        label = "습득 가능";
        code = "available";
      } else if (state.level < skill.requiredLevel) {
        label = `Lv.${skill.requiredLevel}`;
      } else if (state.skillPoints < costPoint) {
        label = `SP ${costPoint}`;
      } else {
        const missingReq = skill.requires.find((req) => (state.skills[req.id] || 0) < req.level);
        if (missingReq) {
          const reqSkill = skillById[missingReq.id];
          const own = state.skills[missingReq.id] || 0;
          label = `${reqSkill ? reqSkill.name : missingReq.id} ${own}/${missingReq.level}`;
        } else {
          label = "선행 스킬 필요";
        }
      }
      stateLabel.textContent = label;
      node.dataset.state = code;
    }

    const cumulativeHint = node.querySelector(".lv");
    node.setAttribute(
      "aria-label",
      `${skill.name} ${cumulativeHint ? cumulativeHint.textContent : ""} ${stateLabel ? stateLabel.textContent : ""}`,
    );
    node.setAttribute("aria-disabled", (!available && ownLevel < ownMax).toString());
  }

  refreshRecommendedSkillUi();
  applySkillTreeNodeFilter();

  if (treeProgressEl) {
    const treeSummary = new Map();
    let availableCount = 0;
    let learnedCount = 0;
    for (const skill of skillDefs) {
      if (!treeSummary.has(skill.tree)) {
        treeSummary.set(skill.tree, {
          learned: 0,
          total: 0,
          currentLevels: 0,
          totalLevels: 0,
        });
      }
      const row = treeSummary.get(skill.tree);
      row.total += 1;
      const ownLevel = state.skills[skill.id] || 0;
      if (ownLevel > 0) {
        row.learned += 1;
        learnedCount += 1;
      }
      if (canLearn(skill.id) && ownLevel < skill.maxLevel && state.skillPoints > 0) {
        availableCount += 1;
      }
      row.currentLevels += state.skills[skill.id] || 0;
      row.totalLevels += skill.maxLevel;
    }

    treeProgressEl.innerHTML = "";
    const stateChip = document.createElement("span");
    stateChip.className = "tree-progress-chip active";
    stateChip.textContent = `진행 ${learnedCount}/${skillDefs.length} · 즉시 습득 ${availableCount}개`;
    treeProgressEl.appendChild(stateChip);
    for (const [treeName, row] of treeSummary) {
      const chip = document.createElement("span");
      chip.className = "tree-progress-chip";
      chip.textContent = `${treeName} ${row.learned}/${row.total}`;
      if (row.learned === row.total) chip.classList.add("complete");
      else if (row.learned > 0) chip.classList.add("active");
      treeProgressEl.appendChild(chip);
    }
  }
}

function getSkillTreeOrder() {
  const preferred = ["암살", "그림자", "독살", "광폭", "수확"];
  const seen = new Set();
  const ordered = [];
  for (const treeName of preferred) {
    if (skillDefs.some((skill) => skill.tree === treeName)) {
      ordered.push(treeName);
      seen.add(treeName);
    }
  }
  for (const skill of skillDefs) {
    if (seen.has(skill.tree)) continue;
    seen.add(skill.tree);
    ordered.push(skill.tree);
  }
  return ordered;
}

function getSkillTreeLayoutGroups() {
  const grouped = new Map();
  for (const treeName of getSkillTreeOrder()) {
    grouped.set(treeName, new Map());
  }
  for (const skill of skillDefs) {
    if (!grouped.has(skill.tree)) grouped.set(skill.tree, new Map());
    const treeStages = grouped.get(skill.tree);
    if (!treeStages.has(skill.requiredLevel)) treeStages.set(skill.requiredLevel, []);
    treeStages.get(skill.requiredLevel).push(skill);
  }
  for (const stageMap of grouped.values()) {
    for (const skills of stageMap.values()) {
      skills.sort((a, b) => {
        if (a.requiredLevel !== b.requiredLevel) return a.requiredLevel - b.requiredLevel;
        if (a.requires.length !== b.requires.length) return a.requires.length - b.requires.length;
        return a.name.localeCompare(b.name, "ko");
      });
    }
  }
  return grouped;
}

function buildSkillTree() {
  skillTree.innerHTML = "";
  lineLayer.innerHTML = "";
  lineLayer.setAttribute("viewBox", "0 0 1 1");
  skillTree.style.minHeight = "";
  skillTree.style.minWidth = "";
  skillNodes.clear();

  const grouped = getSkillTreeLayoutGroups();
  for (const treeName of getSkillTreeOrder()) {
    const stageMap = grouped.get(treeName);
    if (!stageMap || stageMap.size === 0) continue;

    const column = document.createElement("section");
    column.className = "skill-column";
    column.dataset.tree = treeName;

    const columnHead = document.createElement("div");
    columnHead.className = "skill-column-head";
    columnHead.textContent = `${treeName} 분기`;
    column.appendChild(columnHead);

    const stageLevels = [...stageMap.keys()].sort((a, b) => a - b);
    for (const stageLevel of stageLevels) {
      const stageWrap = document.createElement("section");
      stageWrap.className = "skill-stage";
      stageWrap.dataset.tree = treeName;
      stageWrap.dataset.stage = String(stageLevel);

      const stageHead = document.createElement("div");
      stageHead.className = "skill-stage-head";
      stageHead.textContent = `Lv.${stageLevel} 단계`;
      stageWrap.appendChild(stageHead);

      const cardList = document.createElement("div");
      cardList.className = "skill-card-list";
      for (const skill of stageMap.get(stageLevel)) {
        const node = document.createElement("button");
        node.type = "button";
        node.className = "skill-node locked";
        node.dataset.skillId = skill.id;
        node.dataset.tree = skill.tree;
        node.dataset.stage = String(skill.requiredLevel);

        const costPoint = Number.isFinite(skill.costPoint) ? clamp(Math.floor(skill.costPoint), 1, 99) : 1;
        node.title = `${skill.icon} ${skill.name}`;
        node.innerHTML = `<div class="tree-tag">${skill.tree}</div><h4>${skill.icon} ${skill.name}</h4><p class="skill-desc">${skill.desc}</p><div class="lv">Lv 0 / ${skill.maxLevel}</div><div class="skill-meta"><span class="meta-chip">Lv.${skill.requiredLevel}</span><span class="meta-chip">SP ${costPoint}</span></div><div class="skill-state">잠김</div>`;
        node.addEventListener("click", () => tryLearnSkill(skill.id));
        node.addEventListener("mouseenter", () => setSkillFocusPanel(skill.id));
        node.addEventListener("focus", () => setSkillFocusPanel(skill.id));
        cardList.appendChild(node);
        skillNodes.set(skill.id, node);
      }

      stageWrap.appendChild(cardList);
      column.appendChild(stageWrap);
    }

    skillTree.appendChild(column);
  }
  refreshSkillTree();
}

const arena = document.getElementById("arena");
const ctx = arena.getContext("2d");
const toastLayer = document.getElementById("toast-layer");
const combatLog = document.getElementById("combat-log");
const levelEl = document.getElementById("level");
const skillPointsEl = document.getElementById("skill-points");
const goldEl = document.getElementById("gold");
const dpsEl = document.getElementById("dps");
const fieldCoinsEl = document.getElementById("field-coins");
const totalCoinsEl = document.getElementById("total-coins");
const growthHintEl = document.getElementById("growth-hint");
const graceStateEl = document.getElementById("grace-state");
const respawnBoostUiEl = document.getElementById("respawn-boost-ui");
const respawnBoostFillEl = document.getElementById("respawn-boost-fill");
const respawnBoostTextEl = document.getElementById("respawn-boost-text");
const impactStateEl = document.getElementById("impact-state");
const hitSoundStateEl = document.getElementById("hit-sound-state");
const coinFlowStateEl = document.getElementById("coin-flow-state");
const expFill = document.getElementById("exp-fill");
const hpFill = document.getElementById("hp-fill");
const expText = document.getElementById("exp-text");
const hpText = document.getElementById("hp-text");
const equippedEl = document.getElementById("equipped");
const inventoryGrid = document.getElementById("inventory-grid");
const mergeBtn = document.getElementById("merge-btn");
const skillCta = document.getElementById("skill-cta");
const targetCurrentEl = document.getElementById("target-current");
const targetNextEl = document.getElementById("target-next");
const currentTargetBadgeEl = document.getElementById("current-target-badge");
const nextTargetBadgeEl = document.getElementById("next-target-badge");
const pauseToggleBtn = document.getElementById("toggle-pause");
const pauseStateEl = document.getElementById("pause-state");
const pauseOverlayEl = document.getElementById("pause-overlay");
const pauseResumeBtn = document.getElementById("pause-resume-btn");
const audioToggleBtn = document.getElementById("toggle-audio");
const masterVolumeSlider = document.getElementById("audio-master-slider");
const bgmVolumeSlider = document.getElementById("audio-bgm-slider");
const sfxVolumeSlider = document.getElementById("audio-sfx-slider");
const masterVolumeValueEl = document.getElementById("audio-master-value");
const bgmVolumeValueEl = document.getElementById("audio-bgm-value");
const sfxVolumeValueEl = document.getElementById("audio-sfx-value");
const worldStatusEl = document.getElementById("world-status");
const worldNextUnlockEl = document.getElementById("world-next-unlock");
const worldMapTrackEl = document.getElementById("world-map-track");
const openSkillTreeBtn = document.getElementById("open-skill-tree");
const modal = document.getElementById("skill-modal");
const closeSkillTreeBtn = document.getElementById("close-skill-tree");
const skillTree = document.getElementById("skill-tree");
const lineLayer = document.getElementById("skill-lines");
const treeProgressEl = document.getElementById("tree-progress");
const treeWrapEl = document.getElementById("tree-wrap");
const treeFilterBarEl = document.getElementById("tree-filter-bar");
const skillFilterAvailableBtn = document.getElementById("skill-filter-available");
const skillFocusNextBtn = document.getElementById("skill-focus-next");
const treeFocusTitleEl = document.getElementById("tree-focus-title");
const treeFocusDescEl = document.getElementById("tree-focus-desc");
const treeFocusReqEl = document.getElementById("tree-focus-req");
const treeRecommendTitleEl = document.getElementById("tree-recommend-title");
const treeRecommendReasonEl = document.getElementById("tree-recommend-reason");

const state = loadState();
state.nextSpawn = 0.45;
if (!Array.isArray(state.monsters)) state.monsters = [];
if (!Array.isArray(state.drops)) state.drops = [];
if (!Array.isArray(state.coins)) state.coins = [];
state.targetMonsterId = null;
state.nextTargetMonsterId = null;
state.packZoneIndex = Number.isFinite(state.packZoneIndex)
  ? clamp(Math.floor(state.packZoneIndex), 0, PACK_ZONES.length - 1)
  : 0;
state.packTravelTimer = Number.isFinite(state.packTravelTimer)
  ? clamp(state.packTravelTimer, 0, 20)
  : 0;
state.frenzyTimer = Number.isFinite(state.frenzyTimer) ? state.frenzyTimer : 0;
state.bladeAngle = Number.isFinite(state.bladeAngle) ? state.bladeAngle : rand(0, TAU);
state.deathStreak = Number.isFinite(state.deathStreak) ? clamp(Math.floor(state.deathStreak), 0, 50) : 0;
state.respawnGraceTimer = Number.isFinite(state.respawnGraceTimer)
  ? clamp(state.respawnGraceTimer, 0, RESPAWN_GRACE.duration)
  : 0;
const minimumMaxHp = getPlayerMaxHpForLevel(state.level);
if (state.playerMaxHp < minimumMaxHp) {
  state.playerMaxHp = minimumMaxHp;
}
state.playerHp = clamp(state.playerHp, 1, state.playerMaxHp);
state.totalCoinsCollected = Number.isFinite(state.totalCoinsCollected)
  ? clamp(Math.floor(state.totalCoinsCollected), 0, 9_999_999_999)
  : 0;
if (!state.audioSettings || typeof state.audioSettings !== "object") {
  state.audioSettings = { master: 0.85, bgm: 0.72, sfx: 0.9, mute: false };
}
state.audioSettings.master = Number.isFinite(state.audioSettings.master)
  ? clamp(state.audioSettings.master, 0, 1)
  : 0.85;
state.audioSettings.bgm = Number.isFinite(state.audioSettings.bgm)
  ? clamp(state.audioSettings.bgm, 0, 1)
  : 0.72;
state.audioSettings.sfx = Number.isFinite(state.audioSettings.sfx)
  ? clamp(state.audioSettings.sfx, 0, 1)
  : 0.9;
state.fxQuality = FX_QUALITY.HIGH;
state.unlockedWorldTierIndex = Number.isFinite(state.unlockedWorldTierIndex)
  ? clamp(Math.floor(state.unlockedWorldTierIndex), 0, WORLD_TIER_DEFS.length - 1)
  : getWorldTierIndexFromLevel(state.level);
if (!state.tierKillCounts || typeof state.tierKillCounts !== "object") {
  state.tierKillCounts = {};
}
for (const tier of WORLD_TIER_DEFS) {
  const rawCount = state.tierKillCounts[tier.id];
  state.tierKillCounts[tier.id] = Number.isFinite(rawCount)
    ? clamp(Math.floor(rawCount), 0, 999_999)
    : 0;
}

const combatLogs = [];
const bloodSparks = [];
const floatingTexts = [];
const levelUpBursts = [];
const killTransitions = [];
const targetSwitchBursts = [];
const dropPulses = [];
const skillImpacts = [];
const soulReclaimFx = { timer: 0 };
const groundTufts = buildGroundTufts();
const combatCue = {
  impactKind: "basic",
  impactTimer: 0,
  coinFlow: "idle",
  coinFlowTimer: 0,
};
const targetCue = {
  swap: 0,
  preview: 0,
};
const skillTreeUiState = {
  treeFilter: "all",
  availableOnly: false,
};
const juiceCounters = {
  hit: 0,
  kill: 0,
  drop: 0,
  levelUp: 0,
  targetSwap: 0,
};
const skillNodes = new Map();
const worldMapCards = new Map();
const recentSpawnPoints = [];

let autoSaveTimer = 2;
let lastFrame = performance.now();
let screenShakePower = 0;
let shakeCooldown = 0;
let frameDtAverage = 1 / 60;
let frameDropDuration = 0;
const PAUSE_REASON = {
  MANUAL: "manual",
  HIDDEN: "hidden",
  MODAL: "modal",
  BLUR: "blur",
};
const pauseReasons = new Set();
let isPaused = false;
let rafId = 0;
let bgmNode = null;
let bgmNextNode = null;
let bgmCrossfadeTimer = 0;
let bgmTrackSrc = null;
let bgmUnlocked = false;
let activeWorldTierId = null;
let autoMergeTimer = 0.85;

function applyFxQualityClass() {
  if (!document.body || !document.body.classList) return;
  document.body.classList.remove("low-fx");
}

function updatePauseUi() {
  if (pauseToggleBtn) {
    pauseToggleBtn.textContent = isPaused ? "게임 재개" : "일시정지";
    pauseToggleBtn.classList.toggle("is-paused", isPaused);
  }
  if (pauseStateEl) {
    pauseStateEl.textContent = isPaused ? "게임 상태: 일시정지" : "게임 상태: 진행 중";
    pauseStateEl.classList.toggle("active", isPaused);
  }
  if (pauseOverlayEl) {
    pauseOverlayEl.setAttribute("aria-hidden", isPaused ? "false" : "true");
  }
  if (document.body && document.body.classList) {
    document.body.classList.toggle("game-paused", isPaused);
  }
}

function scheduleNextFrame() {
  if (isPaused || rafId !== 0) return;
  rafId = requestAnimationFrame(gameLoop);
}

function stopGameLoop() {
  if (rafId === 0) return;
  cancelAnimationFrame(rafId);
  rafId = 0;
}

function applyPauseState() {
  const nextPaused = pauseReasons.size > 0;
  if (nextPaused === isPaused) {
    updatePauseUi();
    return;
  }

  isPaused = nextPaused;
  if (isPaused) {
    stopGameLoop();
    saveState();
    stopBgmNode(bgmNode);
    stopBgmNode(bgmNextNode);
  } else {
    lastFrame = performance.now();
    syncBgmPlayback(true);
    scheduleNextFrame();
  }

  updatePauseUi();
  renderArena();
  updateHud();
}

function requestPause(reason) {
  if (!reason) return;
  pauseReasons.add(reason);
  applyPauseState();
}

function clearPause(reason) {
  if (!reason) return;
  pauseReasons.delete(reason);
  applyPauseState();
}

function bindAudioUnlock() {
  const onFirstInput = () => {
    unlockAudioForBgm();
    document.removeEventListener("pointerdown", onFirstInput);
    document.removeEventListener("keydown", onFirstInput);
  };
  document.addEventListener("pointerdown", onFirstInput);
  document.addEventListener("keydown", onFirstInput);
}

applyFxQualityClass();
prepareAudioPool();
prepareBgm();
syncWorldTierState();
bindAudioUnlock();
buildWorldMapUi();
buildSkillTree();
setTreeFilter("all");
setAvailableOnlyFilter(false);
setSkillFocusPanel(null);
refreshRecommendedSkillUi();
updateHud();
updatePauseUi();
addLog("방치 모드 시작: 모험가가 자동 사냥 중입니다.");
syncCoinState("boot");

function gameLoop(now) {
  rafId = 0;
  if (isPaused) return;
  const dt = clamp((now - lastFrame) / 1000, 0, 0.05);
  lastFrame = now;
  update(dt);
  renderArena();
  updateHud();
  if (modal && modal.getAttribute("aria-hidden") === "false") {
    refreshSkillTree();
  }
  scheduleNextFrame();
}

scheduleNextFrame();

function openSkillTree() {
  requestPause(PAUSE_REASON.MODAL);
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  setTreeFilter("all");
  setAvailableOnlyFilter(false);
  refreshSkillTree();
  applySkillTreeNodeFilter();
  const recommended = findRecommendedSkill();
  setSkillFocusPanel(recommended ? recommended.id : null);
  refreshRecommendedSkillUi();
  if (recommended) {
    focusSkillNode(recommended.id);
  }
}

function closeSkillTree() {
  clearPause(PAUSE_REASON.MODAL);
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}

mergeBtn.addEventListener("click", autoMergeDaggers);
skillCta.addEventListener("click", openSkillTree);
if (pauseToggleBtn) {
  pauseToggleBtn.addEventListener("click", () => {
    if (isPaused) clearPause(PAUSE_REASON.MANUAL);
    else requestPause(PAUSE_REASON.MANUAL);
  });
}
if (pauseResumeBtn) {
  pauseResumeBtn.addEventListener("click", () => {
    clearPause(PAUSE_REASON.MANUAL);
    clearPause(PAUSE_REASON.MODAL);
    closeSkillTree();
  });
}
if (audioToggleBtn) {
  audioToggleBtn.addEventListener("click", () => {
    state.audioSettings.mute = !state.audioSettings.mute;
    if (!state.audioSettings.mute) unlockAudioForBgm();
    syncBgmPlayback(!state.audioSettings.mute);
    saveState();
    pushToast(`음향 ${state.audioSettings.mute ? "끄기" : "켜기"}`);
  });
}
if (masterVolumeSlider) {
  masterVolumeSlider.addEventListener("input", () => {
    state.audioSettings.master = clamp(Number(masterVolumeSlider.value), 0, 1);
    syncBgmPlayback(true);
    updateHud();
  });
  masterVolumeSlider.addEventListener("change", saveState);
}
if (bgmVolumeSlider) {
  bgmVolumeSlider.addEventListener("input", () => {
    state.audioSettings.bgm = clamp(Number(bgmVolumeSlider.value), 0, 1);
    syncBgmPlayback(true);
    updateHud();
  });
  bgmVolumeSlider.addEventListener("change", saveState);
}
if (sfxVolumeSlider) {
  sfxVolumeSlider.addEventListener("input", () => {
    state.audioSettings.sfx = clamp(Number(sfxVolumeSlider.value), 0, 1);
    updateHud();
  });
  sfxVolumeSlider.addEventListener("change", saveState);
}
if (treeFilterBarEl) {
  treeFilterBarEl.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const filter = target.dataset.treeFilter;
    if (!filter) return;
    setTreeFilter(filter);
    applySkillTreeNodeFilter();
  });
}
if (skillFilterAvailableBtn) {
  skillFilterAvailableBtn.addEventListener("click", () => {
    setAvailableOnlyFilter(!skillTreeUiState.availableOnly);
    applySkillTreeNodeFilter();
  });
}
if (skillFocusNextBtn) {
  skillFocusNextBtn.addEventListener("click", () => {
    const recommended = findRecommendedSkill();
    if (!recommended) return;
    setSkillFocusPanel(recommended.id);
    focusSkillNode(recommended.id);
  });
}
openSkillTreeBtn.addEventListener("click", openSkillTree);
closeSkillTreeBtn.addEventListener("click", closeSkillTree);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeSkillTree();
});

window.addEventListener("beforeunload", saveState);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    const wasPaused = isPaused;
    requestPause(PAUSE_REASON.HIDDEN);
    if (wasPaused) saveState();
  } else {
    clearPause(PAUSE_REASON.HIDDEN);
  }
});
window.addEventListener("blur", () => requestPause(PAUSE_REASON.BLUR));
window.addEventListener("focus", () => clearPause(PAUSE_REASON.BLUR));
