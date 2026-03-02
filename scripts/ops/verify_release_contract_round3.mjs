import fs from "node:fs";
import path from "node:path";

const gamePath = path.resolve("game.js");
const indexPath = path.resolve("index.html");
const stylePath = path.resolve("style.css");
const qaPath = path.resolve("qa/game.qa.test.mjs");
const lockPath = path.resolve("security/asset-hash-lock.json");
const planningRound4Path = path.resolve("docs/planning-recheck-submission-round4-attack-issue.md");
const designCapturePath = path.resolve("docs/design-qa-capture-round4-attack-issue.md");
const securityAuthorityPath = path.resolve("docs/security-round4-authority-audit.md");

const gameSource = fs.readFileSync(gamePath, "utf8");
const indexSource = fs.readFileSync(indexPath, "utf8");
const styleSource = fs.readFileSync(stylePath, "utf8");
const qaSource = fs.readFileSync(qaPath, "utf8");
const planningRound4Source = fs.readFileSync(planningRound4Path, "utf8");
const designCaptureSource = fs.readFileSync(designCapturePath, "utf8");
const securityAuthoritySource = fs.readFileSync(securityAuthorityPath, "utf8");
const lock = JSON.parse(fs.readFileSync(lockPath, "utf8"));

const failures = [];

function fail(message) {
  failures.push(message);
}

function requirePattern(source, pattern, message) {
  if (!pattern.test(source)) {
    fail(message);
  }
}

function forbidPattern(source, pattern, message) {
  if (pattern.test(source)) {
    fail(message);
  }
}

function requireText(source, text, message) {
  if (!source.includes(text)) {
    fail(message);
  }
}

function requireQaCoverage(testName, requirementId) {
  if (!qaSource.includes(testName)) {
    fail(`[HIGH][${requirementId}] QA release coverage missing test: ${testName}`);
  }
}

function requireRound4Completed(requirementId) {
  const rowPattern = new RegExp(`\\|\\s*\\\`${requirementId}\\\`\\s*\\|[^\\n]*\\|\\s*Completed\\s*\\|`);
  if (!rowPattern.test(planningRound4Source)) {
    fail(`[CRITICAL][${requirementId}] Planning Round4 matrix is missing Completed evidence row.`);
  }
}

// [CRITICAL][R4-ATK-01] Rotating weapon must hit all nearby enemies in the same tick.
requirePattern(
  gameSource,
  /function\s+getBladeContactPoints\s*\(/,
  "[CRITICAL][R4-ATK-01] Rotating blade contact-point generator is missing."
);
requirePattern(
  gameSource,
  /for\s*\(const monster of state\.monsters\)\s*{[\s\S]*monster\.bladeHitCd[\s\S]*onMonsterKilled\(monster\);/s,
  "[CRITICAL][R4-ATK-01] Combat loop no longer applies blade checks across all nearby monsters."
);
requireQaCoverage(
  "rotating blade contact: all nearby enemies are hit in the same combat tick",
  "R4-ATK-01"
);
requireRound4Completed("R4-ATK-01");

// [CRITICAL][R4-ATK-02] Survivability tuning must reduce frequent death/respawn loops.
requirePattern(
  gameSource,
  /const\s+SURVIVAL_TUNING\s*=\s*{[\s\S]*incomingDamageScale:\s*0\.[0-9]+/s,
  "[CRITICAL][R4-ATK-02] Incoming damage scaling survivability contract is missing."
);
requirePattern(
  gameSource,
  /const\s+RESPAWN_GRACE\s*=\s*{[\s\S]*moveBoost:\s*0\.[0-9]+/s,
  "[CRITICAL][R4-ATK-02] Respawn grace move boost contract is missing."
);
requirePattern(
  gameSource,
  /function\s+getLevelAssistStats\s*\(/,
  "[CRITICAL][R4-ATK-02] Level-assist catch-up calculator is missing."
);
requirePattern(
  indexSource,
  /id="respawn-boost-ui"/,
  "[CRITICAL][R4-ATK-02] Respawn acceleration feedback UI is missing."
);
requireQaCoverage(
  "level assist catch-up: lower-level player gets guaranteed damage floor versus higher-level enemy",
  "R4-ATK-02"
);
requireQaCoverage(
  "death-repeat growth loop: repeated respawns still recover into kill+exp progression",
  "R4-ATK-02"
);
requireRound4Completed("R4-ATK-02");

// [CRITICAL][R4-ATK-03] Enemy spawn positions must remain randomized.
requirePattern(
  gameSource,
  /const\s+SPAWN_RANDOMNESS\s*=\s*{[\s\S]*candidates:\s*[0-9]+/s,
  "[CRITICAL][R4-ATK-03] Spawn randomness configuration block is missing."
);
requirePattern(
  gameSource,
  /function\s+makeSpawnPointCandidate\s*\(/,
  "[CRITICAL][R4-ATK-03] Spawn candidate generator is missing."
);
requirePattern(
  gameSource,
  /function\s+getSpawnPoint\s*\(/,
  "[CRITICAL][R4-ATK-03] Spawn point random selector is missing."
);
requirePattern(
  gameSource,
  /const\s+spawnPoint\s*=\s*getSpawnPoint\(\);/,
  "[CRITICAL][R4-ATK-03] Monster spawn path is not wired to randomized spawn points."
);
requireQaCoverage(
  "spawn randomization: repeated spawn cycles produce varied in-bounds positions",
  "R4-ATK-03"
);
requireRound4Completed("R4-ATK-03");

// [CRITICAL][R4-ATK-04] Hit sound replacement must remain locked.
requirePattern(
  gameSource,
  /\[SOUND_KEY\.HIT\]:\s*"\.\/assets\/audio\/sfx_execute_cut\.ogg"/,
  "[CRITICAL][R4-ATK-04] Runtime hit SFX mapping is not locked to the replaced sound asset."
);
forbidPattern(
  gameSource,
  /\[SOUND_KEY\.HIT\]:\s*"\.\/assets\/audio\/sfx_hit_basic\.ogg"/,
  "[CRITICAL][R4-ATK-04] Runtime hit SFX regressed to the previous asset."
);
requirePattern(
  indexSource,
  /id="hit-sound-state"/,
  "[HIGH][R4-ATK-04] Hit-sound HUD status node is missing."
);
requireQaCoverage(
  "audio playback: per-key channel pool rotates for duplicate plays and emits telemetry",
  "R4-ATK-04"
);
requireQaCoverage(
  "audio playback error path: runtime exception reports error telemetry",
  "R4-ATK-04"
);
requireRound4Completed("R4-ATK-04");

// [CRITICAL][R4-ATK-05] Skill tree must avoid verbose cumulative-level explanations.
forbidPattern(
  gameSource,
  /getSkillCumulativeCurrent|getSkillCumulativeMax|cumulativeCurrent|cumulativeMax/,
  "[CRITICAL][R4-ATK-05] Deprecated cumulative-level calculator contract must remain removed."
);
forbidPattern(
  `${indexSource}\n${gameSource}`,
  /누적 Lv/,
  "[CRITICAL][R4-ATK-05] Skill tree cumulative-level UI text has regressed."
);
forbidPattern(
  gameSource,
  /node\.innerHTML\s*=\s*`[^`]*\$\{skill\.desc\}/s,
  "[CRITICAL][R4-ATK-05] Skill tree node still renders detailed skill descriptions."
);
requireText(
  indexSource,
  "핵심 정보만 보고 빠르게 투자하세요.",
  "[HIGH][R4-ATK-05] Skill tree subtitle does not match the simplified UX copy baseline."
);
requireQaCoverage(
  "[CRITICAL] HUD exposes coin flow labels but keeps internal-only mechanics hidden",
  "R4-ATK-05"
);
requireText(
  designCaptureSource,
  "스킬트리 상세 누적 설명 제거",
  "[HIGH][R4-ATK-05] Design capture evidence for simplified skill-tree copy is missing."
);
requireRound4Completed("R4-ATK-05");

// [CRITICAL][R4-ATK-06] Skill-tree layout must keep overlap-free, user-friendly structure.
requirePattern(
  indexSource,
  /id="tree-filter-bar"/,
  "[CRITICAL][R4-ATK-06] Skill tree branch-filter toolbar is missing."
);
requirePattern(
  indexSource,
  /id="skill-filter-available"/,
  "[CRITICAL][R4-ATK-06] Skill tree available-only quick filter is missing."
);
requirePattern(
  indexSource,
  /id="skill-focus-next"/,
  "[CRITICAL][R4-ATK-06] Skill tree next-focus quick action is missing."
);
requirePattern(
  styleSource,
  /\.tree-wrap\s*{[\s\S]*overflow:\s*auto;[\s\S]*min-height:\s*620px;/s,
  "[CRITICAL][R4-ATK-06] Skill-tree scroll-safe wrapper layout contract is missing."
);
requirePattern(
  styleSource,
  /\.skill-node\s*{[\s\S]*width:\s*176px;[\s\S]*min-height:\s*100px;/s,
  "[CRITICAL][R4-ATK-06] Desktop skill-node readability sizing baseline is missing."
);
requirePattern(
  styleSource,
  /@media\s*\(max-width:\s*640px\)\s*{[\s\S]*\.skill-node\s*{[\s\S]*width:\s*152px;/s,
  "[CRITICAL][R4-ATK-06] Mobile skill-node overlap guard sizing baseline is missing."
);
requireText(
  designCaptureSource,
  "QA-R4-UI-01",
  "[HIGH][R4-ATK-06] Design/QA capture is missing readability checkpoint QA-R4-UI-01."
);
requireText(
  designCaptureSource,
  "QA-R4-UI-02",
  "[HIGH][R4-ATK-06] Design/QA capture is missing overlap checkpoint QA-R4-UI-02."
);
requireRound4Completed("R4-ATK-06");

// [CRITICAL][R4-ATK-07] Coin drop must persist and reclaim in one-shot on player death.
requirePattern(
  gameSource,
  /spawnCoinDrop\(monster,\s*goldGain\);/,
  "[CRITICAL][R4-ATK-07] Coin-drop trigger on monster kill is missing."
);
requirePattern(
  gameSource,
  /triggerSoulReclaim\(\);/,
  "[CRITICAL][R4-ATK-07] Soul reclaim trigger on player death is missing."
);
requirePattern(
  gameSource,
  /coin\.reclaiming\s*=\s*true;/,
  "[CRITICAL][R4-ATK-07] Ground coin reclaim flagging is missing."
);
requirePattern(
  gameSource,
  /spawnSkillImpact\("coin_reclaim",\s*state\.playerX,\s*state\.playerY,/,
  "[CRITICAL][R4-ATK-07] Coin reclaim effect trigger is missing."
);
requirePattern(
  indexSource,
  /id="field-coins"/,
  "[HIGH][R4-ATK-07] HUD field-coin counter is missing."
);
requirePattern(
  indexSource,
  /id="coin-flow-state"/,
  "[HIGH][R4-ATK-07] HUD coin-flow state panel is missing."
);
requireQaCoverage(
  "coin loop: kill drops coins and stays on field until reclaim",
  "R4-ATK-07"
);
requireQaCoverage(
  "coin reclaim: death triggers reclaim and consumes field coins",
  "R4-ATK-07"
);
requireQaCoverage(
  "coin flow sync: drop -> death -> reclaim emits reasoned coin_sync snapshots",
  "R4-ATK-07"
);
requireRound4Completed("R4-ATK-07");

// [CRITICAL][R4-SEC-01] Server authority + audit chain policy must be present.
requireText(
  securityAuthoritySource,
  "authorityMode=server",
  "[CRITICAL][R4-SEC-01] Server authority policy is missing authorityMode=server declaration."
);
requireText(
  securityAuthoritySource,
  "evt_spawn_seed_audit",
  "[CRITICAL][R4-SEC-01] Spawn seed audit event policy is missing."
);
requireText(
  securityAuthoritySource,
  "evt_coin_drop",
  "[CRITICAL][R4-SEC-01] Coin audit event policy is missing."
);
requireText(
  securityAuthoritySource,
  "evt_authority_state",
  "[CRITICAL][R4-SEC-01] Authority state audit event policy is missing."
);
requireText(
  securityAuthoritySource,
  "security/signed-bundle-manifest.json",
  "[HIGH][R4-SEC-01] Signed bundle manifest reference is missing from security policy."
);

// [HIGH] Audio/BGM release lock must remain CI-verifiable.
const requiredAudioPaths = [
  "assets/audio/bgm_oriented.ogg",
  "assets/audio/sfx_execute_cut.ogg",
  "assets/audio/sfx_coin_drop.ogg",
  "assets/audio/sfx_coin_reclaim.ogg",
  "assets/vendor/kenney_impact-sounds.zip",
];
const lockPaths = new Set((lock.assets || []).map((asset) => String(asset.path)));
for (const assetPath of requiredAudioPaths) {
  if (!lockPaths.has(assetPath)) {
    fail(`[HIGH] Asset hash lock is missing required Round4 audio asset: ${assetPath}`);
  }
}
requirePattern(
  gameSource,
  /\[SOUND_KEY\.BGM\]:\s*"\.\/assets\/audio\/bgm_oriented\.ogg"/,
  "[HIGH] Runtime BGM mapping is missing or changed."
);

if (failures.length) {
  throw new Error(`Release contract verification failed:\n${failures.join("\n")}`);
}

console.log("Round4 attack-issue release contract verified (ops gate).");
