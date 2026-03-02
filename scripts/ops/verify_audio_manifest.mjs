import fs from "node:fs";
import path from "node:path";

const spdxPath = path.resolve("docs/audio-assets-spdx-round3.md");
const ledgerPath = path.resolve("docs/assets-audio-license-ledger-round3.md");
const lockPath = path.resolve("security/asset-hash-lock.json");
const ALLOWED_LICENSE = "CC0-1.0";
const ALLOWED_SOURCE_PREFIXES = [
  "https://kenney.nl/",
  "https://opengameart.org/",
];

const spdxText = fs.readFileSync(spdxPath, "utf-8");
const ledgerText = fs.readFileSync(ledgerPath, "utf-8");
const lock = JSON.parse(fs.readFileSync(lockPath, "utf-8"));

const stripTicks = (value) => value.replace(/`/g, "").trim();
const isSha256 = (value) => /^[a-f0-9]{64}$/i.test(value);
const parseCells = (line) =>
  line
    .split("|")
    .slice(1, -1)
    .map((cell) => cell.trim());
const isDividerRow = (cells) =>
  cells.length > 0 &&
  cells.every((cell) => /^:?-{3,}:?$/.test(cell));

if (lock.licenseSpdx !== ALLOWED_LICENSE) {
  throw new Error(
    `Asset hash lock license must be ${ALLOWED_LICENSE}, got ${String(lock.licenseSpdx)}`
  );
}

for (const prefix of ALLOWED_SOURCE_PREFIXES) {
  if (!String(lock.source || "").includes(prefix)) {
    throw new Error(`Asset hash lock source is missing required domain: ${prefix}`);
  }
}

if (/\bTBD\b/i.test(spdxText) || /\bTBD\b/i.test(ledgerText)) {
  throw new Error("Audio manifest documents contain TBD placeholders.");
}

if (!spdxText.includes("SPDX license identifier: `CC0-1.0`")) {
  throw new Error("SPDX manifest must declare CC0-1.0 as the license identifier.");
}

const spdxRows = spdxText
  .split(/\r?\n/)
  .filter((line) => line.trim().startsWith("|") && line.includes("assets/"))
  .map(parseCells)
  .filter((cells) => !isDividerRow(cells));
const spdxMap = new Map();
for (const row of spdxRows) {
  const localPathCell = row.find((cell) => stripTicks(cell).startsWith("assets/"));
  const shaCell = [...row].reverse().find((cell) => isSha256(stripTicks(cell)));
  if (!localPathCell || !shaCell) {
    continue;
  }
  const localPath = stripTicks(localPathCell);
  const sha = stripTicks(shaCell);
  if (!isSha256(sha)) {
    throw new Error(`SPDX manifest has invalid sha256 for ${localPath}: ${sha}`);
  }
  if (spdxMap.has(localPath) && spdxMap.get(localPath) !== sha) {
    throw new Error(`SPDX manifest has conflicting sha256 for ${localPath}`);
  }
  if (localPath && sha) {
    spdxMap.set(localPath, sha);
  }
}

const ledgerRows = ledgerText
  .split(/\r?\n/)
  .filter((line) => line.trim().startsWith("|") && line.includes("assets/"))
  .map(parseCells)
  .filter((cells) => !isDividerRow(cells))
  .filter((cells) => cells[0] !== "assetId");

const ledgerPaths = new Map();
const invalidLedgerRows = [];
for (const row of ledgerRows) {
  if (row.length < 8) {
    invalidLedgerRows.push(`Malformed row: ${row.join(" | ")}`);
    continue;
  }
  const localPath = stripTicks(row[1]);
  const sourceUrl = stripTicks(row[2]);
  const licenseSpdx = stripTicks(row[3]);
  const usageCondition = stripTicks(row[4]);
  const downloadedAt = stripTicks(row[5]);
  const sha = stripTicks(row[6]);
  const malwareScan = stripTicks(row[7]);

  if (!localPath.startsWith("assets/")) {
    invalidLedgerRows.push(`Invalid localPath: ${localPath}`);
    continue;
  }
  if (!ALLOWED_SOURCE_PREFIXES.some((prefix) => sourceUrl.startsWith(prefix))) {
    invalidLedgerRows.push(`${localPath} has unsupported sourceUrl: ${sourceUrl}`);
  }
  if (licenseSpdx !== ALLOWED_LICENSE) {
    invalidLedgerRows.push(`${localPath} must use ${ALLOWED_LICENSE}, got ${licenseSpdx}`);
  }
  if (!usageCondition.includes("상업 사용 가능")) {
    invalidLedgerRows.push(`${localPath} usageCondition must include '상업 사용 가능'`);
  }
  if (!/^\d{4}-\d{2}-\d{2}/.test(downloadedAt)) {
    invalidLedgerRows.push(`${localPath} downloadedAt must be YYYY-MM-DD`);
  }
  if (!isSha256(sha)) {
    invalidLedgerRows.push(`${localPath} has invalid sha256: ${sha}`);
  }
  if (!/CI:\s*clamav/i.test(malwareScan)) {
    invalidLedgerRows.push(`${localPath} malwareScan must reference CI clamav`);
  }
  if (ledgerPaths.has(localPath) && ledgerPaths.get(localPath) !== sha) {
    invalidLedgerRows.push(`${localPath} has conflicting sha256 in ledger`);
  }
  ledgerPaths.set(localPath, sha);
}

if (invalidLedgerRows.length) {
  throw new Error(
    `License ledger validation failed:\n${invalidLedgerRows.join("\n")}`
  );
}

const requiredCriticalAssets = [
  "assets/audio/bgm_oriented.ogg",
  "assets/vendor/kenney_impact-sounds.zip",
];
for (const assetPath of requiredCriticalAssets) {
  if (!ledgerPaths.has(assetPath)) {
    throw new Error(`License ledger missing required asset: ${assetPath}`);
  }
}

const missingInSpdx = [];
const missingInLedger = [];
const hashMismatch = [];

for (const asset of lock.assets) {
  if (!spdxMap.has(asset.path)) {
    missingInSpdx.push(asset.path);
  } else if (spdxMap.get(asset.path) !== asset.sha256) {
    hashMismatch.push(asset.path);
  }
  if (!ledgerPaths.has(asset.path)) {
    missingInLedger.push(asset.path);
  } else if (ledgerPaths.get(asset.path) !== asset.sha256) {
    hashMismatch.push(asset.path);
  }
}

if (missingInSpdx.length) {
  throw new Error(`SPDX manifest missing entries: ${missingInSpdx.join(", ")}`);
}
if (hashMismatch.length) {
  throw new Error(
    `SPDX manifest sha256 mismatch: ${hashMismatch.join(", ")}`
  );
}
if (missingInLedger.length) {
  throw new Error(
    `License ledger missing entries: ${missingInLedger.join(", ")}`
  );
}

console.log(
  `Audio license ledger and SPDX manifest verified for ${lock.assets.length} locked assets.`
);
