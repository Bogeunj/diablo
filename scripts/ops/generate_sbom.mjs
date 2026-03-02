import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const args = new Set(process.argv.slice(2));
const checkMode = args.has("--check");

const packagePath = path.resolve("package.json");
const lockPath = path.resolve("security/asset-hash-lock.json");
const outputPath = path.resolve("security/sbom-cyclonedx-round3.json");

const pkg = JSON.parse(fs.readFileSync(packagePath, "utf8"));
const lock = JSON.parse(fs.readFileSync(lockPath, "utf8"));

if (!Array.isArray(lock.assets) || lock.assets.length === 0) {
  throw new Error("Asset hash lock is missing or empty; cannot build SBOM.");
}

const normalize = (value) => value.replace(/\\/g, "/");
const isSha256 = (value) => /^[a-f0-9]{64}$/i.test(String(value));

function hashFile(filePath) {
  return crypto
    .createHash("sha256")
    .update(fs.readFileSync(filePath))
    .digest("hex");
}

function toDeterministicUuid(hex) {
  const h = String(hex).replace(/[^a-f0-9]/gi, "").toLowerCase().padEnd(32, "0");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

const appName = pkg.name || "project-diablo-idle-prototype";
const appVersion = pkg.version || "0.0.0";
const appRef = `pkg:generic/${encodeURIComponent(appName)}@${appVersion}`;

const sortedAssets = [...lock.assets].sort((a, b) =>
  normalize(a.path).localeCompare(normalize(b.path))
);
const lockDigest = crypto
  .createHash("sha256")
  .update(JSON.stringify(sortedAssets))
  .digest("hex");

const components = [];
for (const asset of sortedAssets) {
  const assetPath = normalize(asset.path);
  if (!isSha256(asset.sha256)) {
    throw new Error(`Invalid sha256 in asset lock: ${assetPath}`);
  }
  if (!fs.existsSync(assetPath)) {
    throw new Error(`Asset listed in lockfile is missing on disk: ${assetPath}`);
  }
  const actualHash = hashFile(assetPath);
  if (actualHash !== asset.sha256) {
    throw new Error(
      `Asset hash drift detected while generating SBOM: ${assetPath} expected ${asset.sha256} got ${actualHash}`
    );
  }

  const component = {
    type: "file",
    name: assetPath,
    bomRef: `file:${assetPath}`,
    hashes: [
      {
        alg: "SHA-256",
        content: asset.sha256,
      },
    ],
  };
  if (lock.licenseSpdx) {
    component.licenses = [{ license: { id: lock.licenseSpdx } }];
  }
  components.push(component);
}

const bom = {
  bomFormat: "CycloneDX",
  specVersion: "1.5",
  serialNumber: `urn:uuid:${toDeterministicUuid(lockDigest)}`,
  version: 1,
  metadata: {
    timestamp: lock.generatedAt || "2026-03-01T00:00:00Z",
    tools: {
      components: [
        {
          type: "application",
          name: "project-diablo-ops-sbom-generator",
          version: "1.0.0",
        },
      ],
    },
    component: {
      type: "application",
      name: appName,
      version: appVersion,
      bomRef: appRef,
      purl: appRef,
    },
    properties: [
      {
        name: "asset.source",
        value: String(lock.source || ""),
      },
      {
        name: "asset.licenseSpdx",
        value: String(lock.licenseSpdx || "NOASSERTION"),
      },
    ],
  },
  components,
  dependencies: [
    {
      ref: appRef,
      dependsOn: components.map((component) => component.bomRef),
    },
  ],
};

const rendered = `${JSON.stringify(bom, null, 2)}\n`;

if (checkMode) {
  if (!fs.existsSync(outputPath)) {
    throw new Error(
      `SBOM file is missing: ${outputPath}. Run 'node scripts/ops/generate_sbom.mjs' first.`
    );
  }
  const current = fs.readFileSync(outputPath, "utf8");
  if (current !== rendered) {
    throw new Error(
      "SBOM is out of date. Re-generate with: node scripts/ops/generate_sbom.mjs"
    );
  }
  console.log(`SBOM verified: ${path.relative(process.cwd(), outputPath)}`);
} else {
  fs.writeFileSync(outputPath, rendered);
  console.log(`SBOM generated: ${path.relative(process.cwd(), outputPath)}`);
}
