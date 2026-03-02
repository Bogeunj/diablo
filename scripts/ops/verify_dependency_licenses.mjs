import fs from "node:fs";
import path from "node:path";

const packagePath = path.resolve("package.json");
const lockPath = path.resolve("package-lock.json");
const licenseLockPath = path.resolve("security/dependency-license-lock.json");

const pkg = JSON.parse(fs.readFileSync(packagePath, "utf-8"));
const lockExists = fs.existsSync(lockPath);
const lock = lockExists ? JSON.parse(fs.readFileSync(lockPath, "utf-8")) : null;
const licenseLock = JSON.parse(fs.readFileSync(licenseLockPath, "utf-8"));

const runtimeDeps = new Map();
for (const [name, range] of Object.entries(pkg.dependencies || {})) {
  runtimeDeps.set(name, range);
}
for (const [name, range] of Object.entries(pkg.optionalDependencies || {})) {
  runtimeDeps.set(name, range);
}
for (const [name, range] of Object.entries(pkg.peerDependencies || {})) {
  runtimeDeps.set(name, range);
}

const allowedLicenses = new Set(licenseLock.allowedLicenses || []);
if (!allowedLicenses.size) {
  throw new Error("Dependency license lock must declare allowedLicenses.");
}

const licenseEntries = Array.isArray(licenseLock.dependencies)
  ? licenseLock.dependencies
  : [];
const licenseMap = new Map();
const invalidEntries = [];

for (const entry of licenseEntries) {
  if (!entry || typeof entry !== "object") {
    invalidEntries.push("Non-object entry in dependency license lock.");
    continue;
  }
  const name = String(entry.name || "").trim();
  const version = String(entry.version || "").trim();
  const license = String(entry.licenseSpdx || "").trim();
  const sourceUrl = String(entry.sourceUrl || "").trim();
  const reviewedAt = String(entry.reviewedAt || "").trim();

  if (!name) {
    invalidEntries.push("Entry missing name.");
    continue;
  }
  if (!version) {
    invalidEntries.push(`${name} missing version.`);
  }
  if (!license) {
    invalidEntries.push(`${name} missing licenseSpdx.`);
  } else if (!allowedLicenses.has(license)) {
    invalidEntries.push(`${name} license ${license} not in allowlist.`);
  }
  if (!sourceUrl.startsWith("https://")) {
    invalidEntries.push(`${name} sourceUrl must be https://`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(reviewedAt)) {
    invalidEntries.push(`${name} reviewedAt must be YYYY-MM-DD`);
  }
  if (licenseMap.has(name)) {
    invalidEntries.push(`${name} duplicated in dependency license lock.`);
  }
  licenseMap.set(name, entry);
}

if (invalidEntries.length) {
  throw new Error(
    `Dependency license lock validation failed:\n${invalidEntries.join("\n")}`
  );
}

const resolvedVersions = new Map();
if (lockExists && lock && lock.packages) {
  for (const [pkgPath, pkgInfo] of Object.entries(lock.packages)) {
    if (!pkgPath.startsWith("node_modules/")) {
      continue;
    }
    const name = pkgPath.replace(/^node_modules\//, "");
    if (!name || !pkgInfo || !pkgInfo.version) {
      continue;
    }
    resolvedVersions.set(name, pkgInfo.version);
  }
}

const missingInLock = [];
const extraInLock = [];
const versionMismatch = [];

for (const name of runtimeDeps.keys()) {
  if (!licenseMap.has(name)) {
    missingInLock.push(name);
    continue;
  }
  const entry = licenseMap.get(name);
  const resolved = resolvedVersions.get(name);
  if (resolved && entry.version !== resolved) {
    versionMismatch.push(`${name} expected ${resolved} got ${entry.version}`);
  }
}

for (const name of licenseMap.keys()) {
  if (!runtimeDeps.has(name)) {
    extraInLock.push(name);
  }
}

if (!runtimeDeps.size && licenseMap.size) {
  throw new Error(
    `Dependency license lock has entries but no runtime dependencies: ${[...licenseMap.keys()].join(", ")}`
  );
}

if (missingInLock.length) {
  throw new Error(
    `Dependency license lock missing runtime dependencies: ${missingInLock.join(", ")}`
  );
}

if (extraInLock.length) {
  throw new Error(
    `Dependency license lock contains unused entries: ${extraInLock.join(", ")}`
  );
}

if (versionMismatch.length) {
  throw new Error(
    `Dependency license lock version mismatch:\n${versionMismatch.join("\n")}`
  );
}

console.log(
  `Dependency license gate verified (${runtimeDeps.size} runtime dependencies).`
);
