import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { performance } from "node:perf_hooks";

const GAME_PATH = path.resolve("game.js");
const GAME_SOURCE = fs.readFileSync(GAME_PATH, "utf8");
const INDEX_PATH = path.resolve("index.html");
const INDEX_SOURCE = fs.readFileSync(INDEX_PATH, "utf8");

class FakeClassList {
  constructor() {
    this.classes = new Set();
  }

  add(...values) {
    for (const value of values) this.classes.add(value);
  }

  remove(...values) {
    for (const value of values) this.classes.delete(value);
  }

  toggle(value, force) {
    if (force === true) {
      this.classes.add(value);
      return true;
    }
    if (force === false) {
      this.classes.delete(value);
      return false;
    }
    if (this.classes.has(value)) {
      this.classes.delete(value);
      return false;
    }
    this.classes.add(value);
    return true;
  }
}

class FakeElement {
  constructor(tagName = "div") {
    this.tagName = tagName.toUpperCase();
    this.children = [];
    this.dataset = {};
    this.style = {};
    this.attributes = new Map();
    this.classList = new FakeClassList();
    this.className = "";
    this.textContent = "";
    this._innerHTML = "";
    this._lvNode = null;
  }

  set innerHTML(value) {
    this._innerHTML = value;
    this.children = [];
    this._lvNode = value.includes("class=\"lv\"") ? new FakeElement("div") : null;
  }

  get innerHTML() {
    return this._innerHTML;
  }

  appendChild(node) {
    this.children.push(node);
    return node;
  }

  addEventListener() {}

  removeEventListener() {}

  remove() {}

  setAttribute(name, value) {
    this.attributes.set(name, String(value));
  }

  getAttribute(name) {
    return this.attributes.get(name);
  }

  querySelector(selector) {
    if (selector === ".lv") return this._lvNode;
    return null;
  }
}

function createCanvasContext() {
  return {
    clearRect() {},
    fillRect() {},
    beginPath() {},
    closePath() {},
    arc() {},
    ellipse() {},
    fill() {},
    stroke() {},
    moveTo() {},
    lineTo() {},
    setLineDash() {},
    save() {},
    restore() {},
    translate() {},
    rotate() {},
    fillText() {},
    createRadialGradient() {
      return {
        addColorStop() {},
      };
    },
    set fillStyle(_) {},
    set strokeStyle(_) {},
    set lineWidth(_) {},
    set font(_) {},
    set textAlign(_) {},
  };
}

function createHarness({
  storage = new Map(),
  random = () => 0.5,
  failSetItem = false,
  enableBridge = true,
  enableAudio = false,
  audioThrowOn = null,
} = {}) {
  const domIds = [
    "arena",
    "toast-layer",
    "combat-log",
    "level",
    "skill-points",
    "gold",
    "total-coins",
    "dps",
    "grace-state",
    "exp-fill",
    "hp-fill",
    "exp-text",
    "hp-text",
    "equipped",
    "inventory-grid",
    "merge-btn",
    "skill-cta",
    "toggle-fx-quality",
    "toggle-audio",
    "open-skill-tree",
    "skill-modal",
    "close-skill-tree",
    "skill-tree",
    "skill-lines",
    "tree-progress",
    "target-current",
    "target-next",
    "current-target-badge",
    "next-target-badge",
  ];

  const elements = new Map();
  for (const id of domIds) {
    const element = new FakeElement(id === "arena" ? "canvas" : "div");
    if (id === "arena") {
      element.width = 820;
      element.height = 440;
      element.getContext = () => createCanvasContext();
    }
    elements.set(id, element);
  }

  let randomFn = random;
  const bridgeMessages = [];
  const audioNodes = [];
  const math = Object.create(Math);
  math.random = () => randomFn();

  class FakeAudio {
    constructor(src) {
      this.src = src;
      this.preload = "none";
      this.crossOrigin = "";
      this.volume = 1;
      this.playbackRate = 1;
      this.currentTime = 0;
      this.pauseCount = 0;
      this.playCount = 0;
      audioNodes.push(this);
    }

    pause() {
      this.pauseCount += 1;
      if (audioThrowOn === "pause") {
        throw new Error("forced audio pause failure");
      }
    }

    play() {
      this.playCount += 1;
      if (audioThrowOn === "play") {
        throw new Error("forced audio play failure");
      }
      return Promise.resolve();
    }
  }

  const localStorage = {
    getItem(key) {
      return storage.has(key) ? storage.get(key) : null;
    },
    setItem(key, value) {
      if (failSetItem) {
        throw new Error("forced localStorage setItem failure");
      }
      storage.set(key, String(value));
    },
    removeItem(key) {
      storage.delete(key);
    },
    clear() {
      storage.clear();
    },
  };

  const windowObject = {
    addEventListener() {},
  };
  if (enableBridge) {
    windowObject.ReactNativeWebView = {
      postMessage(payload) {
        bridgeMessages.push(String(payload));
      },
    };
  }

  const context = {
    Math: math,
    performance: {
      now: () => 0,
    },
    requestAnimationFrame() {
      return 0;
    },
    document: {
      visibilityState: "visible",
      getElementById(id) {
        return elements.get(id) || null;
      },
      createElement(tag) {
        return new FakeElement(tag);
      },
      createElementNS() {
        return new FakeElement("line");
      },
      addEventListener() {},
      body: new FakeElement("body"),
    },
    window: windowObject,
    localStorage,
    console,
  };
  if (enableAudio) {
    context.Audio = FakeAudio;
  }

  vm.createContext(context);
  const script = `${GAME_SOURCE}\n;globalThis.__qa__ = {\n  get state() { return state; },\n  get combatLogs() { return combatLogs; },\n  get bloodSparks() { return bloodSparks; },\n  get floatingTexts() { return floatingTexts; },\n  get skillImpacts() { return skillImpacts; },\n  get combatCue() { return combatCue; },\n  get skillDefs() { return skillDefs; },\n  get soundKey() { return SOUND_KEY; },\n  get soundAssets() { return SOUND_ASSETS; },\n  get audioPool() { return audioPool; },\n  get juiceCounters() { return juiceCounters; },\n  validateSave,\n  loadState,\n  saveState,\n  canLearn,\n  tryLearnSkill,\n  grantExp,\n  dropDagger,\n  onMonsterKilled,\n  update,\n  expForLevel,\n  getCombatStats,\n  getEnemyLevelForWave,\n  getLevelAssistStats,\n  pickAttackEffect,\n  prepareAudioPool,\n  playSfx,\n  clamp\n};`;
  vm.runInContext(script, context, { filename: "game.js" });

  return {
    api: context.__qa__,
    storage,
    bridgeMessages,
    audioNodes,
    setRandom(fn) {
      randomFn = fn;
    },
    setRandomConstant(value) {
      randomFn = () => value;
    },
  };
}

function stableProjection(state) {
  return {
    level: state.level,
    exp: state.exp,
    expToNext: state.expToNext,
    skillPoints: state.skillPoints,
    gold: state.gold,
    playerHp: state.playerHp,
    playerMaxHp: state.playerMaxHp,
    wave: state.wave,
    inventory: state.inventory.map((item) => ({
      id: item.id,
      level: item.level,
      rarity: item.rarity,
      damage: item.damage,
      name: item.name,
    })),
    skills: { ...state.skills },
  };
}

function makeMonster(overrides = {}) {
  return {
    id: `m-${Math.random().toString(36).slice(2, 8)}`,
    name: "테스트 악마",
    level: 5,
    maxHp: 200,
    hp: 200,
    damage: 20,
    x: 400,
    y: 220,
    speed: 0,
    attackCd: 0,
    attackInterval: 1,
    alive: true,
    color: "#74252f",
    poisonTimer: 0,
    poisonDps: 0,
    ...overrides,
  };
}

function parseBridgeEvents(rawMessages) {
  return rawMessages
    .map((raw) => {
      try {
        return JSON.parse(raw);
      } catch {
        return null;
      }
    })
    .filter(Boolean);
}

test("save/load integrity: immediate restart restores all key progression fields", () => {
  const sharedStorage = new Map();
  const a = createHarness({ storage: sharedStorage, random: () => 0.5 });
  const s = a.api.state;

  s.level = 12;
  s.exp = 78;
  s.expToNext = a.api.expForLevel(12);
  s.skillPoints = 4;
  s.gold = 9876;
  s.wave = 24;
  s.playerMaxHp = 444;
  s.playerHp = 321;
  s.skills.precise_strike = 3;
  s.skills.twin_slash = 1;
  s.skills.executioner = 2;
  s.inventory = [
    { id: "d-1", type: "dagger", level: 3, rarity: "magic", name: "핏빛 단검", damage: 19 },
    { id: "d-2", type: "dagger", level: 5, rarity: "rare", name: "어둠 단검", damage: 34 },
  ];

  a.api.saveState();

  const b = createHarness({ storage: sharedStorage, random: () => 0.5 });
  assert.equal(
    JSON.stringify(stableProjection(b.api.state)),
    JSON.stringify(stableProjection(s)),
  );
});

test("save validation clamps 0/min/max/overflow boundaries", () => {
  const h = createHarness();
  const restored = h.api.validateSave({
    level: -999,
    exp: 9_999_999_999,
    expToNext: -1,
    skillPoints: -20,
    gold: Number.MAX_SAFE_INTEGER,
    playerHp: -10,
    playerMaxHp: 9_999_999,
    playerX: 100000,
    playerY: -500,
    wave: Number.MAX_SAFE_INTEGER,
    skills: {
      precise_strike: 999,
      twin_slash: -8,
    },
    inventory: new Array(300).fill(0).map((_, idx) => ({
      id: `inv-${idx}`,
      type: "dagger",
      level: 10_000,
      rarity: "invalid",
    })),
  });

  assert.equal(restored.level, 1);
  assert.equal(restored.expToNext, 20);
  assert.equal(restored.exp, 20);
  assert.equal(restored.skillPoints, 0);
  assert.equal(restored.gold, 9_999_999);
  assert.equal(restored.playerMaxHp, 1_000_000);
  assert.equal(restored.playerHp, 1);
  assert.equal(restored.playerX, 780);
  assert.equal(restored.playerY, 40);
  assert.equal(restored.wave, 50_000);
  assert.equal(restored.skills.precise_strike, 5);
  assert.equal(restored.skills.twin_slash, 0);
  assert.equal(restored.inventory.length, 160);
  assert.ok(restored.inventory.every((item) => item.rarity === "common"));
});

test("webview bridge save_load emits missing/corrupted status for storage sync", () => {
  const missing = createHarness({ storage: new Map() });
  const missingEvents = parseBridgeEvents(missing.bridgeMessages);
  assert.ok(missingEvents.some((event) => event.type === "save_load" && event.payload?.result === "missing"));

  const corruptedStorage = new Map([["project_diablo_idle_v1", "{invalid-json"]]);
  const corrupted = createHarness({ storage: corruptedStorage });
  const corruptedEvents = parseBridgeEvents(corrupted.bridgeMessages);
  assert.ok(corruptedEvents.some((event) => event.type === "save_load" && event.payload?.result === "corrupted"));
  assert.equal(corrupted.api.state.level, 1);
  assert.equal(corrupted.api.state.skillPoints, 0);
});

test("auto-combat state transitions: spawn, kill, death-respawn", () => {
  const h = createHarness();
  const s = h.api.state;

  s.monsters = [];
  s.nextSpawn = 0;
  h.api.update(0.016);
  assert.ok(s.monsters.length > 0, "monster should spawn when nextSpawn <= 0");

  const oldWave = s.wave;
  const killed = s.monsters[0];
  h.api.onMonsterKilled(killed);
  assert.equal(s.wave, oldWave + 1);
  assert.equal(s.monsters.find((monster) => monster.id === killed.id), undefined);
  assert.ok(s.nextSpawn <= 0.15);

  s.monsters = [makeMonster({
    id: "death-test",
    level: 999,
    maxHp: 9999,
    hp: 9999,
    damage: 500,
    x: s.playerX,
    y: s.playerY,
    speed: 0,
    attackCd: 0,
    attackInterval: 1,
  })];
  s.targetMonsterId = "death-test";
  s.playerHp = 1;
  s.playerMaxHp = 200;
  h.setRandomConstant(1);
  h.api.update(0.016);

  assert.equal(s.playerHp, s.playerMaxHp);
  assert.equal(s.monsters.length, 0);
  assert.equal(s.targetMonsterId, null);
  assert.equal(s.nextSpawn, 0.9);
});

test("multi-monster targeting: focused kill removes only current target", () => {
  const h = createHarness();
  const s = h.api.state;

  s.monsters = [
    makeMonster({ id: "target-a", hp: 1, maxHp: 100, x: s.playerX + 20, y: s.playerY }),
    makeMonster({ id: "target-b", hp: 999, maxHp: 999, x: s.playerX + 30, y: s.playerY + 8 }),
  ];
  s.targetMonsterId = "target-a";
  h.setRandomConstant(0);
  h.api.update(0.016);

  assert.equal(s.monsters.find((monster) => monster.id === "target-a"), undefined);
  assert.ok(s.monsters.find((monster) => monster.id === "target-b"));
});

test("multi-monster sequential kill: retargets one-by-one with next target preview", () => {
  const h = createHarness();
  const s = h.api.state;

  s.playerX = 160;
  s.playerY = 220;
  s.monsters = [
    makeMonster({ id: "m-1", x: 180, y: 220 }),
    makeMonster({ id: "m-2", x: 210, y: 220 }),
    makeMonster({ id: "m-3", x: 260, y: 220 }),
  ];
  s.targetMonsterId = "m-1";
  s.nextTargetMonsterId = "m-2";

  h.api.onMonsterKilled(s.monsters[0]);

  assert.equal(s.targetMonsterId, "m-2");
  assert.equal(s.nextTargetMonsterId, "m-3");
  assert.equal(s.monsters.length, 2);
  assert.equal(h.api.juiceCounters.targetSwap, 1);
});

test("next-target preview stays sticky until current queue member is unavailable", () => {
  const h = createHarness();
  const s = h.api.state;

  s.playerX = 160;
  s.playerY = 220;
  s.monsters = [
    makeMonster({ id: "q-1", x: 330, y: 220, speed: 0, attackCd: 99 }),
    makeMonster({ id: "q-2", x: 520, y: 220, speed: 0, attackCd: 99 }),
    makeMonster({ id: "q-3", x: 250, y: 220, speed: 0, attackCd: 99 }),
  ];
  s.targetMonsterId = "q-1";
  s.nextTargetMonsterId = "q-2";

  h.api.update(0.016);
  assert.equal(s.nextTargetMonsterId, "q-2");

  s.monsters = [
    makeMonster({ id: "q-1", x: 330, y: 220, speed: 0, attackCd: 99 }),
    makeMonster({ id: "q-3", x: 250, y: 220, speed: 0, attackCd: 99 }),
  ];
  h.api.update(0.016);
  assert.equal(s.nextTargetMonsterId, "q-3");
});

test("level-up threshold boundaries: 0, exact, overflow", () => {
  const h = createHarness();
  const s = h.api.state;
  const needed = s.expToNext;

  h.api.grantExp(0);
  assert.equal(s.level, 1);
  assert.equal(s.exp, 0);

  h.api.grantExp(needed - 1);
  assert.equal(s.level, 1);
  assert.equal(s.exp, needed - 1);

  h.api.grantExp(1);
  assert.equal(s.level, 2);
  assert.equal(s.exp, 0);
  assert.equal(s.skillPoints, 1);

  h.api.grantExp(10_000_000);
  assert.ok(s.level > 2);
  assert.ok(s.exp >= 0 && s.exp < s.expToNext);
});

test("drop chance boundaries: below chance fails, threshold passes, overflow bonus clamps to cap", () => {
  const h = createHarness();
  const s = h.api.state;
  const monster = { x: 500, y: 220 };

  s.skills.blood_harvest = 0;
  h.setRandomConstant(0.34);
  h.api.dropDagger(monster);
  assert.equal(s.drops.length, 0);

  h.setRandomConstant(0.33);
  h.api.dropDagger(monster);
  assert.equal(s.drops.length, 1);

  s.skills.blood_harvest = 999;
  h.setRandomConstant(0.99);
  h.api.dropDagger(monster);
  assert.equal(s.drops.length, 1);
});

test("skill unlock boundaries: prereq, max cap, point deduction", () => {
  const h = createHarness();
  const s = h.api.state;

  s.skillPoints = 0;
  h.api.tryLearnSkill("precise_strike");
  assert.equal(s.skills.precise_strike, 0);

  s.skillPoints = 1;
  h.api.tryLearnSkill("twin_slash");
  assert.equal(s.skills.twin_slash, 0);
  assert.equal(s.skillPoints, 1);

  s.skills.precise_strike = 2;
  h.api.tryLearnSkill("twin_slash");
  assert.equal(s.skills.twin_slash, 1);
  assert.equal(s.skillPoints, 0);

  s.skills.twin_slash = 3;
  s.skillPoints = 10;
  h.api.tryLearnSkill("twin_slash");
  assert.equal(s.skills.twin_slash, 3);
  assert.equal(s.skillPoints, 10);

  s.skills.precise_strike = 0;
  s.skillPoints = 999;
  h.api.tryLearnSkill("precise_strike");
  assert.equal(s.skills.precise_strike, 1);
  assert.equal(s.skillPoints, 998);
});

test("skill branch effect values: extended tree stats apply exact coefficients", () => {
  const h = createHarness();
  const s = h.api.state;

  const baseline = h.api.getCombatStats();
  s.skills.murder_focus = 3;
  s.skills.shadow_dance = 2;
  s.skills.venom_edge = 3;
  s.skills.executioner = 2;
  s.skills.ambush = 2;
  s.skills.blood_harvest = 2;
  s.skills.killer_instinct = 2;
  s.skills.phantom_rush = 2;
  s.frenzyTimer = 4;

  const boosted = h.api.getCombatStats();

  assert.equal(boosted.executionerBonus, 0.5);
  assert.equal(boosted.dropBonus, 0.24);
  assert.equal(boosted.magnetBonus, 28);
  assert.equal(boosted.poisonChance, 0.6);
  assert.ok(Math.abs(boosted.poisonScale - 0.3) < 1e-9);
  assert.equal(boosted.frenzyDuration, 4.6);
  assert.ok(boosted.baseDamage > baseline.baseDamage * 1.4);
  assert.ok(boosted.attackSpeed > baseline.attackSpeed);
  assert.ok(boosted.critMultiplier > baseline.critMultiplier);
  assert.ok(boosted.dodgeChance > baseline.dodgeChance);
});

test("skill tree schema: all planned branches and advanced nodes exist", () => {
  const h = createHarness();
  const trees = new Set(h.api.skillDefs.map((skill) => skill.tree));
  assert.deepEqual([...trees].sort(), ["광폭", "그림자", "독살", "수확", "암살"].sort());
  assert.ok(h.api.skillDefs.some((skill) => skill.id === "killer_instinct"));
  assert.ok(h.api.skillDefs.some((skill) => skill.id === "phantom_rush"));
});

test("level-up skill point grant/spend persists through localStorage reload", () => {
  const sharedStorage = new Map();
  const a = createHarness({ storage: sharedStorage, random: () => 0.25 });
  const s = a.api.state;

  s.exp = s.expToNext - 1;
  s.skillPoints = 0;
  a.api.grantExp(1);
  assert.equal(s.level, 2);
  assert.equal(s.skillPoints, 1);

  a.api.tryLearnSkill("precise_strike");
  assert.equal(s.skills.precise_strike, 1);
  assert.equal(s.skillPoints, 0);

  a.api.saveState();
  const b = createHarness({ storage: sharedStorage, random: () => 0.25 });
  assert.equal(b.api.state.level, 2);
  assert.equal(b.api.state.skills.precise_strike, 1);
  assert.equal(b.api.state.skillPoints, 0);
});

test("save failure rollback: skill purchase reverts and bridge emits save_write error", () => {
  const h = createHarness({ failSetItem: true });
  const s = h.api.state;

  s.level = 10;
  s.skillPoints = 2;
  s.skills.precise_strike = 0;
  s.gold = 0;

  h.api.tryLearnSkill("precise_strike");
  assert.equal(s.skills.precise_strike, 0);
  assert.equal(s.skillPoints, 2);

  const events = parseBridgeEvents(h.bridgeMessages);
  assert.ok(events.some((event) => event.type === "save_write" && event.payload?.result === "error"));
});

test("juice triggers: hit/kill/drop/level-up/targetSwap counters and bridge events are emitted", () => {
  const h = createHarness();
  const s = h.api.state;

  s.monsters = [
    makeMonster({ id: "hit-target", hp: 99_999, maxHp: 99_999, x: s.playerX + 10, y: s.playerY }),
    makeMonster({ id: "preview-target", hp: 99_999, maxHp: 99_999, x: s.playerX + 40, y: s.playerY + 5 }),
  ];
  s.targetMonsterId = null;
  h.setRandomConstant(0.4);
  h.api.update(0.016);

  h.api.onMonsterKilled(makeMonster({ id: "kill-target", x: 400, y: 220 }));
  h.setRandomConstant(0.01);
  h.api.dropDagger({ x: 420, y: 220 });
  h.api.grantExp(s.expToNext);

  assert.ok(h.api.juiceCounters.hit >= 1);
  assert.ok(h.api.juiceCounters.kill >= 1);
  assert.ok(h.api.juiceCounters.drop >= 1);
  assert.ok(h.api.juiceCounters.levelUp >= 1);
  assert.ok(h.api.juiceCounters.targetSwap >= 1);

  const juiceTypes = parseBridgeEvents(h.bridgeMessages)
    .filter((event) => event.type === "juice_trigger")
    .map((event) => event.payload?.type);
  assert.ok(juiceTypes.includes("hit"));
  assert.ok(juiceTypes.includes("kill"));
  assert.ok(juiceTypes.includes("drop"));
  assert.ok(juiceTypes.includes("levelUp"));
  assert.ok(juiceTypes.includes("targetSwap"));
});

test("coin loop: kill drops coins and stays on field until reclaim", () => {
  const h = createHarness({ random: () => 0.25 });
  const s = h.api.state;
  s.gold = 0;
  s.totalCoinsCollected = 0;

  h.api.onMonsterKilled(makeMonster({ id: "coin-drop-target", level: 9, x: s.playerX, y: s.playerY }));
  assert.equal(s.gold, 0);
  assert.ok(s.coins.length > 0);

  for (const coin of s.coins) {
    coin.x = s.playerX;
    coin.y = s.playerY;
  }
  h.api.update(0.016);

  assert.ok(s.coins.length > 0);
  assert.equal(s.gold, 0);
  assert.equal(s.totalCoinsCollected, 0);

  s.monsters = [makeMonster({ id: "coin-reclaim-trigger", x: s.playerX, y: s.playerY, damage: 999 })];
  s.targetMonsterId = "coin-reclaim-trigger";
  s.playerHp = 1;
  h.api.update(0.016);

  for (let i = 0; i < 240; i += 1) {
    h.api.update(0.016);
    if (!s.coins.length) break;
  }

  assert.equal(s.coins.length, 0);
  assert.ok(s.gold > 0);
  assert.equal(s.totalCoinsCollected, s.gold);
});

test("coin reclaim: death triggers reclaim and consumes field coins", () => {
  const h = createHarness({ random: () => 0.99 });
  const s = h.api.state;

  s.coins = [
    { id: "coin-a", x: 650, y: 80, vx: 0, vy: 0, wobble: 0, value: 5, reclaiming: false },
    { id: "coin-b", x: 700, y: 100, vx: 0, vy: 0, wobble: 0, value: 8, reclaiming: false },
  ];
  s.monsters = [makeMonster({ id: "death-reclaim", x: s.playerX, y: s.playerY, damage: 999 })];
  s.targetMonsterId = "death-reclaim";
  s.playerHp = 1;
  s.playerMaxHp = 200;
  const beforeGold = s.gold;

  h.api.update(0.016);
  assert.ok(s.deathStreak >= 1);

  for (let i = 0; i < 300; i += 1) {
    h.api.update(0.016);
    if (!s.coins.length) break;
  }

  assert.equal(s.coins.length, 0);
  assert.equal(s.gold, beforeGold + 13);
});

test("level assist catch-up: lower-level player gets guaranteed damage floor versus higher-level enemy", () => {
  const h = createHarness({ random: () => 0.5 });
  const s = h.api.state;

  s.level = 1;
  s.playerX = 160;
  s.playerY = 220;
  s.monsters = [makeMonster({ id: "assist-target", level: 8, hp: 500, maxHp: 500, x: 180, y: 220, speed: 0, attackCd: 99 })];
  s.targetMonsterId = "assist-target";

  const assist = h.api.getLevelAssistStats(8);
  const beforeHp = s.monsters[0].hp;
  h.api.update(0.05);
  const afterHp = s.monsters[0].hp;

  assert.ok(assist.gap > 0);
  assert.ok(assist.minDamage > 0);
  assert.ok(beforeHp - afterHp >= assist.minDamage);
});

test("rotating blade contact: all nearby enemies are hit in the same combat tick", () => {
  const h = createHarness({ random: () => 0.5 });
  const s = h.api.state;

  s.playerX = 410;
  s.playerY = 220;
  s.monsters = [
    makeMonster({ id: "aoe-a", hp: 300, maxHp: 300, x: 456, y: 220, speed: 0, attackCd: 99, attackInterval: 99 }),
    makeMonster({ id: "aoe-b", hp: 300, maxHp: 300, x: 364, y: 220, speed: 0, attackCd: 99, attackInterval: 99 }),
  ];
  s.targetMonsterId = "aoe-a";

  h.api.update(0.05);

  const monsterA = s.monsters.find((monster) => monster.id === "aoe-a");
  const monsterB = s.monsters.find((monster) => monster.id === "aoe-b");
  assert.ok(monsterA && monsterA.hp < 300, "first enemy should take blade damage in this tick");
  assert.ok(monsterB && monsterB.hp < 300, "second enemy should take blade damage in this tick");
  assert.ok(h.api.juiceCounters.hit >= 2, "hit counter should increment for each contacted enemy");
});

test("death-repeat growth loop: repeated respawns still recover into kill+exp progression", () => {
  const h = createHarness({ random: () => 0.5 });
  const s = h.api.state;

  s.level = 1;
  s.exp = 0;
  s.expToNext = h.api.expForLevel(1);
  s.playerHp = 1;

  for (let i = 0; i < 3; i += 1) {
    const id = `burst-death-${i}`;
    s.monsters = [makeMonster({ id, level: 12, hp: 999, maxHp: 999, damage: 999, x: s.playerX, y: s.playerY, speed: 0, attackCd: 0 })];
    s.targetMonsterId = id;
    h.api.update(0.016);
  }
  assert.ok(s.deathStreak >= 3, "death streak should accumulate during repeated respawns");

  const beforeProgress = s.level * 1_000_000 + s.exp;
  s.monsters = [makeMonster({ id: "catchup-kill", level: 7, hp: 260, maxHp: 260, damage: 6, x: s.playerX + 20, y: s.playerY, speed: 0, attackCd: 99 })];
  s.targetMonsterId = "catchup-kill";

  for (let i = 0; i < 360; i += 1) {
    h.api.update(0.05);
    if (!s.monsters.find((monster) => monster.id === "catchup-kill")) break;
  }

  const afterProgress = s.level * 1_000_000 + s.exp;
  assert.equal(s.monsters.find((monster) => monster.id === "catchup-kill"), undefined);
  assert.ok(afterProgress > beforeProgress, "player progression should increase after catch-up kill");
});

test("audio playback: per-key channel pool rotates for duplicate plays and emits telemetry", () => {
  const h = createHarness({ enableAudio: true });
  const hitPool = h.api.audioPool.get(h.api.soundKey.HIT);
  assert.ok(hitPool);
  assert.equal(hitPool.channel.length, 3);

  const hitNodes = hitPool.channel;
  const executePool = h.api.audioPool.get(h.api.soundKey.EXECUTE);
  assert.ok(executePool);
  assert.equal(executePool.channel.length, 3);

  h.api.playSfx(h.api.soundKey.HIT, { volume: 0.5, playbackRate: 1 });
  h.api.playSfx(h.api.soundKey.HIT, { volume: 0.5, playbackRate: 1 });
  h.api.playSfx(h.api.soundKey.HIT, { volume: 0.5, playbackRate: 1 });
  h.api.playSfx(h.api.soundKey.HIT, { volume: 0.5, playbackRate: 1 });

  assert.equal(hitNodes.map((node) => node.playCount).join(","), "2,1,1");
  const audioEvents = parseBridgeEvents(h.bridgeMessages)
    .filter((event) => event.type === "audio_play" && event.payload?.key === h.api.soundKey.HIT);
  assert.equal(audioEvents.length, 4);
  assert.ok(audioEvents.every((event) => event.payload?.error !== true));
});

test("spawn randomization: repeated spawn cycles produce varied in-bounds positions", () => {
  const randomTable = [0.07, 0.31, 0.53, 0.79, 0.17, 0.43, 0.67, 0.91, 0.23, 0.59, 0.83, 0.37];
  let cursor = 0;
  const h = createHarness({
    random: () => {
      const value = randomTable[cursor % randomTable.length];
      cursor += 1;
      return value;
    },
  });
  const s = h.api.state;
  const positions = [];

  for (let i = 0; i < 12; i += 1) {
    s.packTravelTimer = 0;
    s.monsters = [];
    s.nextSpawn = 0;
    h.api.update(0.016);
    const spawned = s.monsters[0];
    assert.ok(spawned, "spawn cycle should create at least one monster");
    positions.push(`${Math.round(spawned.x)}:${Math.round(spawned.y)}`);
  }

  const uniquePositions = new Set(positions);
  assert.ok(uniquePositions.size >= 4, `spawn variance too low: ${uniquePositions.size}`);
});

test("audio playback error path: runtime exception reports error telemetry", () => {
  const h = createHarness({ enableAudio: true, audioThrowOn: "pause" });
  h.api.playSfx(h.api.soundKey.HIT, { volume: 0.5, playbackRate: 1.1 });

  const audioEvents = parseBridgeEvents(h.bridgeMessages)
    .filter((event) => event.type === "audio_play" && event.payload?.key === h.api.soundKey.HIT);
  assert.ok(audioEvents.some((event) => event.payload?.error === true));
});

test("audio license evidence: SPDX manifest covers every runtime audio key", () => {
  const h = createHarness();
  const manifestPath = path.resolve("docs/audio-assets-spdx-round3.md");
  const manifest = fs.readFileSync(manifestPath, "utf8");

  assert.ok(manifest.includes("SPDX license identifier: `CC0-1.0`"));
  assert.ok(manifest.includes("Source pack: Kenney `Impact Sounds`"));
  for (const runtimeKey of Object.values(h.api.soundKey)) {
    const rowPattern = new RegExp(`\\|\\s*` + "`" + `${runtimeKey}` + "`" + `\\s*\\|`);
    assert.ok(rowPattern.test(manifest), `SPDX manifest missing runtime key row: ${runtimeKey}`);
  }
});

test("skill attack FX uniqueness: tree-stage contexts resolve to distinct effect kinds", () => {
  const h = createHarness();
  const s = h.api.state;
  const scenarios = [];

  s.skills = Object.fromEntries(Object.keys(s.skills).map((key) => [key, 0]));
  scenarios.push(h.api.pickAttackEffect({}, { hpRatio: 1, isCrit: false, appliedPoison: false }).kind);

  s.skills.murder_focus = 1;
  scenarios.push(h.api.pickAttackEffect({}, { hpRatio: 1, isCrit: false, appliedPoison: false }).kind);

  s.skills.twin_slash = 1;
  scenarios.push(h.api.pickAttackEffect({}, { hpRatio: 1, isCrit: false, appliedPoison: false }).kind);

  s.skills.precise_strike = 1;
  scenarios.push(h.api.pickAttackEffect({}, { hpRatio: 1, isCrit: true, appliedPoison: false }).kind);

  s.skills.ambush = 1;
  scenarios.push(h.api.pickAttackEffect({}, { hpRatio: 1, isCrit: true, appliedPoison: false }).kind);

  s.skills.venom_edge = 1;
  scenarios.push(h.api.pickAttackEffect({}, { hpRatio: 1, isCrit: false, appliedPoison: true }).kind);

  s.skills.executioner = 1;
  scenarios.push(h.api.pickAttackEffect({}, { hpRatio: 0.2, isCrit: false, appliedPoison: false }).kind);

  assert.deepEqual(new Set(scenarios), new Set([
    "basic",
    "murder_focus",
    "twin_slash",
    "precise_strike",
    "ambush",
    "venom_edge",
    "executioner",
  ]));
});

test("combat hit feedback: impact cue, floating damage text, and hit telemetry stay aligned", () => {
  const h = createHarness({ random: () => 0.5 });
  const s = h.api.state;

  s.skills.twin_slash = 2;
  s.skills.precise_strike = 0;
  s.skills.ambush = 0;
  s.monsters = [makeMonster({ id: "feedback-target", hp: 999, maxHp: 999, x: s.playerX + 20, y: s.playerY, speed: 0, attackCd: 99 })];
  s.targetMonsterId = "feedback-target";

  h.api.update(0.05);

  assert.equal(h.api.combatCue.impactKind, "twin_slash");
  assert.ok(h.api.combatCue.impactTimer > 0);
  assert.ok(h.api.floatingTexts.some((item) => typeof item.text === "string" && item.text.startsWith("-")));

  const events = parseBridgeEvents(h.bridgeMessages);
  assert.ok(events.some((event) => event.type === "juice_trigger" && event.payload?.type === "hit"));
  assert.ok(events.some((event) => event.type === "audio_play" && event.payload?.key === h.api.soundKey.HIT));
});

test("coin flow sync: drop -> death -> reclaim emits reasoned coin_sync snapshots", () => {
  const h = createHarness({ random: () => 0.5 });
  const s = h.api.state;

  s.gold = 0;
  s.totalCoinsCollected = 0;
  h.api.onMonsterKilled(makeMonster({ id: "coin-sync-drop", level: 10, x: s.playerX, y: s.playerY }));
  assert.ok(s.coins.length > 0);

  for (const coin of s.coins) {
    coin.x = 700;
    coin.y = 80;
  }

  s.monsters = [makeMonster({ id: "coin-sync-death", x: s.playerX, y: s.playerY, damage: 999 })];
  s.targetMonsterId = "coin-sync-death";
  s.playerHp = 1;
  h.api.update(0.016);

  for (let i = 0; i < 120; i += 1) {
    h.api.update(0.016);
  }

  const syncEvents = parseBridgeEvents(h.bridgeMessages)
    .filter((event) => event.type === "coin_sync");
  const reasons = syncEvents.map((event) => event.payload?.reason);
  assert.ok(reasons.includes("drop"));
  assert.ok(reasons.includes("death"));
  assert.ok(reasons.includes("reclaim"));

  const latest = syncEvents[syncEvents.length - 1].payload;
  assert.equal(latest.gold, s.gold);
  assert.equal(latest.totalCoinsCollected, s.totalCoinsCollected);
  assert.equal(latest.fieldCoinCount, s.coins.length);
});

test("[CRITICAL] skill unlock schema must include level/currency costs", () => {
  const h = createHarness();
  const missingRequirementSchema = h.api.skillDefs.filter(
    (skill) => !("requiredLevel" in skill) || !("costGold" in skill),
  );
  assert.equal(
    missingRequirementSchema.length,
    0,
    `requiredLevel/costGold missing on ${missingRequirementSchema.length} skills`,
  );
});

test("effect stress regression: sustained multi-hit combat keeps tick budget and bounded FX queues", (t) => {
  const h = createHarness({ random: () => 0.45 });
  const s = h.api.state;

  s.skills.twin_slash = 3;
  s.skills.murder_focus = 3;
  s.skills.ambush = 2;
  s.skills.precise_strike = 3;
  s.skills.venom_edge = 2;
  s.monsters = new Array(8).fill(0).map((_, idx) => (
    makeMonster({
      id: `fx-stress-${idx}`,
      hp: 5000,
      maxHp: 5000,
      x: s.playerX + 18 + idx,
      y: s.playerY + idx,
      speed: 0,
      attackCd: 999,
      attackInterval: 999,
      damage: 0,
    })
  ));
  s.targetMonsterId = "fx-stress-0";

  const ticks = 2400;
  const start = performance.now();
  for (let i = 0; i < ticks; i += 1) {
    h.api.update(0.016);
  }
  const avgTickMs = (performance.now() - start) / ticks;
  t.diagnostic(`fxStress.avgTickMs=${avgTickMs.toFixed(4)} skillImpacts=${h.api.skillImpacts.length}`);

  assert.ok(avgTickMs < 2.5, `fx stress average tick exceeded budget: ${avgTickMs.toFixed(3)}ms`);
  assert.ok(h.api.skillImpacts.length < 120, `skill impact queue too large: ${h.api.skillImpacts.length}`);
  assert.ok(h.api.bloodSparks.length <= 320, `blood spark queue exceeded cap: ${h.api.bloodSparks.length}`);
});

test("2-hour idle soak: tick stability and memory growth budget", (t) => {
  const h = createHarness({ random: () => 0.25 });
  const s = h.api.state;
  const ticks = Math.ceil((2 * 60 * 60) / 0.05);
  const warmupTicks = 8000;
  const measuredTicks = ticks - warmupTicks;

  for (let i = 0; i < warmupTicks; i += 1) {
    h.api.update(0.05);
    if (i % 5000 === 0) {
      assert.ok(Number.isFinite(s.playerHp));
      assert.ok(Number.isFinite(s.playerX));
      assert.ok(Number.isFinite(s.playerY));
    }
  }

  if (typeof global.gc === "function") {
    global.gc();
  }

  const startHeap = process.memoryUsage().heapUsed;
  const start = performance.now();

  for (let i = 0; i < measuredTicks; i += 1) {
    h.api.update(0.05);
    if (i % 5000 === 0) {
      assert.ok(Number.isFinite(s.playerHp));
      assert.ok(Number.isFinite(s.playerX));
      assert.ok(Number.isFinite(s.playerY));
    }
  }

  if (typeof global.gc === "function") {
    global.gc();
  }

  const elapsedMs = performance.now() - start;
  const endHeap = process.memoryUsage().heapUsed;
  const heapGrowthMb = (endHeap - startHeap) / (1024 * 1024);
  const avgTickMs = elapsedMs / measuredTicks;

  t.diagnostic(`avgTickMs=${avgTickMs.toFixed(4)} heapGrowthMb=${heapGrowthMb.toFixed(2)}`);

  assert.ok(avgTickMs < 2, `average tick time exceeded: ${avgTickMs.toFixed(3)}ms`);
  assert.ok(heapGrowthMb < 110, `heap growth exceeded budget: ${heapGrowthMb.toFixed(2)}MB`);
});

test("fx mode is fixed to normal even under sustained frame drop", () => {
  const h = createHarness({ random: () => 0.25 });
  const s = h.api.state;
  s.fxQuality = "high";

  for (let i = 0; i < 70; i += 1) {
    h.api.update(0.05);
  }

  assert.equal(s.fxQuality, "high");
  const events = parseBridgeEvents(h.bridgeMessages);
  assert.equal(events.some((event) => event.type === "fx_auto_downgrade"), false);
});

test("[CRITICAL] HUD exposes coin flow labels but keeps internal-only mechanics hidden", () => {
  const requiredIds = ["id=\"field-coins\"", "id=\"coin-flow-state\"", "id=\"hit-sound-state\""];
  for (const requiredId of requiredIds) {
    assert.equal(
      INDEX_SOURCE.includes(requiredId),
      true,
      `required HUD id should be rendered: ${requiredId}`,
    );
  }

  const requiredLabels = ["필드 코인", "코인 상태", "타격 사운드"];
  for (const label of requiredLabels) {
    assert.equal(
      INDEX_SOURCE.includes(label),
      true,
      `required HUD label should be rendered: ${label}`,
    );
  }

  const forbiddenIds = ["id=\"assist-state\""];
  for (const forbiddenId of forbiddenIds) {
    assert.equal(
      INDEX_SOURCE.includes(forbiddenId),
      false,
      `forbidden HUD id must not be rendered: ${forbiddenId}`,
    );
  }

  const forbiddenLabels = ["레벨 보정", "동기화 상태"];
  for (const label of forbiddenLabels) {
    assert.equal(
      INDEX_SOURCE.includes(label),
      false,
      `forbidden HUD label must not be rendered: ${label}`,
    );
  }
});
