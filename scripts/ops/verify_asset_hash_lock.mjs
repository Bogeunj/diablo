import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const lockPath = path.resolve("security/asset-hash-lock.json");
const lockRaw = fs.readFileSync(lockPath, "utf-8");
const lock = JSON.parse(lockRaw);
const ALLOWED_LICENSE = "CC0-1.0";
const REQUIRED_SOURCE_DOMAINS = [
  "https://kenney.nl/",
  "https://opengameart.org/",
];

if (!lock || !Array.isArray(lock.assets) || lock.assets.length === 0) {
  throw new Error("Asset hash lock is missing or empty.");
}
if (lock.licenseSpdx !== ALLOWED_LICENSE) {
  throw new Error(
    `Asset hash lock license must be ${ALLOWED_LICENSE}, got ${String(lock.licenseSpdx)}`
  );
}

for (const domain of REQUIRED_SOURCE_DOMAINS) {
  if (!String(lock.source || "").includes(domain)) {
    throw new Error(`Asset hash lock source is missing required domain: ${domain}`);
  }
}

const normalize = (value) => value.replace(/\\/g, "/");
const isSha256 = (value) => /^[a-f0-9]{64}$/i.test(String(value));

const requiredDirs = [
  { dir: "assets/audio", extensions: [".ogg"] },
  { dir: "assets/vendor", extensions: [".zip"] }
];

const listFiles = (dir, extensions) => {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => path.join(dir, entry.name))
    .filter((filePath) =>
      extensions.length === 0
        ? true
        : extensions.includes(path.extname(filePath).toLowerCase())
    )
    .map((filePath) => normalize(filePath));
};

const expectedFiles = new Set(
  requiredDirs.flatMap(({ dir, extensions }) => listFiles(dir, extensions))
);

const duplicatePaths = [];
const pathSet = new Set();
for (const asset of lock.assets) {
  const normalizedPath = normalize(asset.path);
  if (pathSet.has(normalizedPath)) {
    duplicatePaths.push(normalizedPath);
  }
  pathSet.add(normalizedPath);
  if (!isSha256(asset.sha256)) {
    throw new Error(`Asset hash lock has invalid sha256: ${normalizedPath}`);
  }
}
if (duplicatePaths.length) {
  throw new Error(
    `Asset hash lock contains duplicated paths: ${duplicatePaths.join(", ")}`
  );
}

const lockFiles = new Set(lock.assets.map((asset) => normalize(asset.path)));

const missingInLock = [...expectedFiles].filter((file) => !lockFiles.has(file));
if (missingInLock.length) {
  throw new Error(
    `Asset hash lock missing entries: ${missingInLock.join(", ")}`
  );
}

const missingOnDisk = [...lockFiles].filter((file) => !expectedFiles.has(file));
if (missingOnDisk.length) {
  throw new Error(
    `Asset hash lock references missing files: ${missingOnDisk.join(", ")}`
  );
}

const hashFile = (filePath) => {
  const data = fs.readFileSync(filePath);
  return crypto.createHash("sha256").update(data).digest("hex");
};

const mismatches = [];
for (const asset of lock.assets) {
  const relPath = normalize(asset.path);
  const actual = hashFile(relPath);
  if (actual !== asset.sha256) {
    mismatches.push(`${relPath} expected ${asset.sha256} got ${actual}`);
  }
}

if (mismatches.length) {
  throw new Error(`Asset hash mismatch:\n${mismatches.join("\n")}`);
}

console.log(
  `Asset hash lock verified (${lock.assets.length} assets, license ${lock.licenseSpdx}).`
);
