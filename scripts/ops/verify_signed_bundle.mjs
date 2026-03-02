import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const manifestPath = path.resolve("security/signed-bundle-manifest.json");
const publicKeyPath = path.resolve("security/signed-bundle-public.pem");

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const publicKeyPem = fs.readFileSync(publicKeyPath, "utf8");

const requiredFields = [
  "version",
  "generatedAt",
  "bundleId",
  "hashAlgo",
  "signedBy",
  "publicKeyFingerprint",
  "files",
  "signature",
];

for (const field of requiredFields) {
  if (!(field in manifest)) {
    throw new Error(`Signed bundle manifest missing field: ${field}`);
  }
}

if (manifest.hashAlgo !== "sha256") {
  throw new Error(`Signed bundle hashAlgo must be sha256, got ${manifest.hashAlgo}`);
}

const fingerprint = crypto
  .createHash("sha256")
  .update(publicKeyPem)
  .digest("hex");
const expectedFingerprint = `sha256:${fingerprint}`;
if (manifest.publicKeyFingerprint !== expectedFingerprint) {
  throw new Error(
    `Public key fingerprint mismatch. expected ${expectedFingerprint}, got ${manifest.publicKeyFingerprint}`
  );
}

const isSha256 = (value) => /^[a-f0-9]{64}$/i.test(String(value));

if (!Array.isArray(manifest.files) || manifest.files.length === 0) {
  throw new Error("Signed bundle files list is missing or empty.");
}

const normalize = (value) => String(value).replace(/\\/g, "/");
const seenPaths = new Set();
for (const entry of manifest.files) {
  const normalizedPath = normalize(entry.path);
  if (seenPaths.has(normalizedPath)) {
    throw new Error(`Signed bundle contains duplicated path: ${normalizedPath}`);
  }
  seenPaths.add(normalizedPath);
  if (!isSha256(entry.sha256)) {
    throw new Error(`Signed bundle entry has invalid sha256: ${normalizedPath}`);
  }
  if (!fs.existsSync(normalizedPath)) {
    throw new Error(`Signed bundle file missing on disk: ${normalizedPath}`);
  }
}

const hashFile = (filePath) => {
  const data = fs.readFileSync(filePath);
  return crypto.createHash("sha256").update(data).digest("hex");
};

const mismatches = [];
for (const entry of manifest.files) {
  const relPath = normalize(entry.path);
  const actual = hashFile(relPath);
  if (actual !== entry.sha256) {
    mismatches.push(`${relPath} expected ${entry.sha256} got ${actual}`);
  }
}

if (mismatches.length) {
  throw new Error(`Signed bundle checksum mismatch:\n${mismatches.join("\n")}`);
}

const stableStringify = (value) => {
  if (Array.isArray(value)) {
    return `[${value.map((item) => stableStringify(item)).join(",")}]`;
  }
  if (value && typeof value === "object") {
    const keys = Object.keys(value).sort();
    return `{${keys.map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(",")}}`;
  }
  return JSON.stringify(value);
};

const { signature, ...unsignedManifest } = manifest;
const payload = stableStringify(unsignedManifest);
const signatureOk = crypto.verify(
  null,
  Buffer.from(payload),
  publicKeyPem,
  Buffer.from(signature, "base64")
);

if (!signatureOk) {
  throw new Error("Signed bundle signature verification failed.");
}

console.log(
  `Signed bundle verified (${manifest.files.length} files, ${manifest.bundleId}).`
);
