import fs from "node:fs";
import path from "node:path";

const schemaPath = path.resolve("ops/monitoring/event-schema-v2.json");
const schema = JSON.parse(fs.readFileSync(schemaPath, "utf-8"));

const requiredEvents = [
  "evt_coin_drop",
  "evt_coin_reclaim",
  "evt_coin_reconcile",
  "evt_perf_sample",
  "evt_spawn_seed_audit",
  "evt_authority_state"
];

const eventEnum = schema?.properties?.eventName?.enum || [];
const missingEvents = requiredEvents.filter((evt) => !eventEnum.includes(evt));
if (missingEvents.length) {
  throw new Error(
    `Event schema missing required audit events: ${missingEvents.join(", ")}`
  );
}

const findRule = (predicate) =>
  (schema.allOf || []).find((rule) => predicate(rule?.if?.properties?.eventName));

const coinDropRule = findRule((eventName) =>
  Array.isArray(eventName?.enum)
    ? eventName.enum.includes("evt_coin_drop")
    : false
);
const coinReconcileRule = findRule(
  (eventName) => eventName?.const === "evt_coin_reconcile"
);
const perfSampleRule = findRule(
  (eventName) => eventName?.const === "evt_perf_sample"
);
const spawnSeedRule = findRule(
  (eventName) => eventName?.const === "evt_spawn_seed_audit"
);
const authorityStateRule = findRule(
  (eventName) => eventName?.const === "evt_authority_state"
);

const requireFields = (rule, fields, label) => {
  const required =
    rule?.then?.properties?.payload?.required || [];
  const missing = fields.filter((field) => !required.includes(field));
  if (missing.length) {
    throw new Error(
      `${label} payload missing required fields: ${missing.join(", ")}`
    );
  }
};

requireFields(
  coinDropRule,
  [
    "coinValue",
    "fieldCoinValue",
    "fieldCoinCount",
    "serverAuthority",
    "decisionId",
    "auditHash",
    "prevAuditHash"
  ],
  "Coin drop/reclaim"
);
requireFields(
  coinReconcileRule,
  ["serverGold", "localGold", "driftRate", "ackP95Ms"],
  "Coin reconcile"
);
requireFields(
  perfSampleRule,
  ["fpsP50", "tickP95Ms", "heapMbHourGrowth"],
  "Perf sample"
);
requireFields(
  spawnSeedRule,
  [
    "rngSeed",
    "rngStreamId",
    "spawnBatchId",
    "serverAuthority",
    "auditHash",
    "prevAuditHash"
  ],
  "Spawn seed audit"
);
requireFields(
  authorityStateRule,
  [
    "domain",
    "authorityMode",
    "serverDecisionId",
    "auditHash",
    "prevAuditHash"
  ],
  "Authority state"
);

console.log("Event schema audit fields verified.");
