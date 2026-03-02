import fs from "node:fs";
import path from "node:path";

const THRESHOLDS = {
  lowLevelKillRate: { warning: 0.35, critical: 0.2, direction: "below" },
  respawnSurvivalP50Sec: { warning: 18, critical: 10, direction: "below" },
  skillFxSuccessRate: { warning: 0.985, critical: 0.97, direction: "below" },
  coinDriftRate: { warning: 0.005, critical: 0.01, direction: "above" },
  sfxDedupeErrorRate: { warning: 0.008, critical: 0.015, direction: "above" },
  fpsP50: { warning: 45, critical: 30, direction: "below" },
  frameTimeP95Ms: { warning: 22, critical: 33, direction: "above" },
  contactTickP95Ms: { warning: 12, critical: 18, direction: "above" },
  heapMbHourGrowth: { warning: 5.0, critical: 8.0, direction: "above" },
  coinSyncAckP95Ms: { warning: 250, critical: 400, direction: "above" },
  deathLoopPerSession5m: { warning: 5, critical: 8, direction: "above_equal" },
  respawnFrequencyPerSession5m: { warning: 4, critical: 6, direction: "above_equal" },
  goldRetentionValueP95: { warning: 600, critical: 900, direction: "above" },
  postDeathReclaimSuccessRate: { warning: 0.98, critical: 0.95, direction: "below" },
  coinMismatchCount5m: { warning: 3, critical: 7, direction: "above_equal" },
};

function parseArgs(argv) {
  const args = {
    input: "",
    windowMin: 15,
    failOnCritical: true,
  };

  for (let i = 2; i < argv.length; i += 1) {
    const value = argv[i];
    if (value === "--input") args.input = argv[++i] || "";
    else if (value === "--window-min") args.windowMin = Number(argv[++i] || 15);
    else if (value === "--no-fail-on-critical") args.failOnCritical = false;
  }

  if (!args.input) {
    throw new Error("missing required --input <path-to-ndjson>");
  }
  if (!Number.isFinite(args.windowMin) || args.windowMin <= 0) {
    throw new Error("--window-min must be a positive number");
  }

  return args;
}

function asIso(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

function mapBridgeEvent(raw) {
  if (!raw || typeof raw !== "object") return null;
  if (raw.eventName) return raw;
  if (!raw.type) return null;

  const base = {
    ts: raw.ts || new Date().toISOString(),
    sessionId: raw.sessionId || "unknown",
    playerIdHash: raw.playerIdHash || "00000000000000000000000000000000",
    schemaVersion: "2.0.0",
    buildVersion: raw.buildVersion || "unknown",
    severity: "info",
    payload: raw.payload || {},
  };

  switch (raw.type) {
    case "audio_play":
      return {
        ...base,
        eventName: "evt_sfx_played",
        payload: {
          sfxKey: String(raw.payload?.key || "unknown"),
          dedupeEligible: Boolean(raw.payload?.dedupeEligible),
          dedupeFailed: Boolean(raw.payload?.dedupeFailed),
          error: Boolean(raw.payload?.error),
        },
      };
    case "coin_sync": {
      const reason = String(raw.payload?.reason || "sync");
      const eventName = reason === "drop"
        ? "evt_coin_drop"
        : reason === "reclaim" || reason === "death"
          ? "evt_coin_reclaim"
          : "evt_coin_reconcile";
      return {
        ...base,
        eventName,
        payload: {
          reason,
          coinValue: Number(raw.payload?.coinValue || 0),
          fieldCoinValue: Number(raw.payload?.fieldCoinValue || 0),
          fieldCoinCount: Number(raw.payload?.fieldCoinCount || 0),
          coinAgeMs: Number(raw.payload?.coinAgeMs ?? raw.payload?.fieldCoinAgeMs ?? 0),
          serverGold: Number(raw.payload?.serverGold || raw.payload?.gold || 0),
          localGold: Number(raw.payload?.localGold || raw.payload?.gold || 0),
          driftRate: Number(raw.payload?.driftRate || 0),
          ackP95Ms: Number(
            raw.payload?.ackP95Ms ??
              raw.payload?.ackMs ??
              raw.payload?.responseMs ??
              0
          ),
        },
      };
    }
    default:
      return null;
  }
}

function loadEvents(inputPath) {
  const absolutePath = path.resolve(inputPath);
  const content = fs.readFileSync(absolutePath, "utf8");
  const lines = content.split(/\r?\n/).filter(Boolean);
  const output = [];

  for (const line of lines) {
    try {
      const parsed = JSON.parse(line);
      const normalized = mapBridgeEvent(parsed) || parsed;
      if (!normalized || typeof normalized !== "object") continue;
      const ts = asIso(normalized.ts);
      if (!ts) continue;
      output.push({ ...normalized, ts });
    } catch {
      // ignore malformed lines
    }
  }

  output.sort((a, b) => new Date(a.ts).getTime() - new Date(b.ts).getTime());
  return output;
}

function percentile(values, p) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx];
}

function avg(values) {
  if (!values.length) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function evaluate(value, threshold) {
  if (value == null) return "no_data";
  if (threshold.direction === "below") {
    if (value < threshold.critical) return "critical";
    if (value < threshold.warning) return "warning";
    return "ok";
  }
  if (threshold.direction === "above") {
    if (value > threshold.critical) return "critical";
    if (value > threshold.warning) return "warning";
    return "ok";
  }
  if (threshold.direction === "above_equal") {
    if (value >= threshold.critical) return "critical";
    if (value >= threshold.warning) return "warning";
    return "ok";
  }
  return "no_data";
}

function filterWindow(events, minutes) {
  if (!events.length) return [];
  const end = new Date(events[events.length - 1].ts).getTime();
  const start = end - minutes * 60 * 1000;
  return events.filter((event) => new Date(event.ts).getTime() >= start);
}

function isRespawnSignal(event) {
  if (event.eventName === "evt_respawn_grace_start") return true;
  return (
    event.eventName === "evt_coin_reclaim" &&
    String(event.payload?.reason || "").toLowerCase() === "death"
  );
}

function computeMetrics(events) {
  const lowLevel = events.filter((event) => event.eventName === "evt_balance_adjust_applied");
  const lowLevelKills = lowLevel.reduce((sum, event) => sum + Number(event.payload?.lowLevelKills || 0), 0);
  const lowLevelEncounters = lowLevel.reduce((sum, event) => sum + Number(event.payload?.lowLevelEncounters || 0), 0);
  const lowLevelKillRate = lowLevelEncounters > 0 ? lowLevelKills / lowLevelEncounters : null;

  const respawnSamples = events
    .filter((event) => event.eventName === "evt_respawn_grace_start")
    .map((event) => Number(event.payload?.survivalSeconds))
    .filter((value) => Number.isFinite(value));

  const fxSamples = events.filter((event) => event.eventName === "evt_skill_fx_triggered");
  const fxOk = fxSamples.filter((event) => event.payload?.ok === true).length;
  const skillFxSuccessRate = fxSamples.length ? fxOk / fxSamples.length : null;

  const coinDriftSamples = events
    .filter((event) => event.eventName === "evt_coin_reconcile")
    .map((event) => Number(event.payload?.driftRate))
    .filter((value) => Number.isFinite(value));

  const sfxEligible = events.filter((event) => event.eventName === "evt_sfx_played" && event.payload?.dedupeEligible === true);
  const sfxFailed = sfxEligible.filter((event) => event.payload?.dedupeFailed === true).length;
  const sfxDedupeErrorRate = sfxEligible.length ? sfxFailed / sfxEligible.length : null;

  const fpsSamples = events
    .filter((event) => event.eventName === "evt_perf_sample")
    .map((event) => Number(event.payload?.fpsP50))
    .filter((value) => Number.isFinite(value));

  const frameTimeSamples = events
    .filter((event) => event.eventName === "evt_perf_sample")
    .map((event) =>
      Number(event.payload?.tickP95Ms ?? event.payload?.frameTimeP95Ms)
    )
    .filter((value) => Number.isFinite(value));

  const contactTickSamples = events
    .filter((event) => event.eventName === "evt_perf_sample")
    .map((event) =>
      Number(
        event.payload?.contactTickP95Ms ??
          event.payload?.multiHitTickP95Ms ??
          event.payload?.tickP95Ms
      )
    )
    .filter((value) => Number.isFinite(value));

  const heapGrowthSamples = events
    .filter((event) => event.eventName === "evt_perf_sample")
    .map((event) =>
      Number(event.payload?.heapMbHourGrowth ?? event.payload?.heapGrowthMbPerHour)
    )
    .filter((value) => Number.isFinite(value));

  const coinAckSamples = events
    .filter((event) => event.eventName === "evt_coin_reconcile")
    .map((event) => Number(event.payload?.ackP95Ms ?? event.payload?.ackMs))
    .filter((value) => Number.isFinite(value));

  const fiveMinWindow = filterWindow(events, 5);
  const deathBySession = new Map();
  for (const event of fiveMinWindow) {
    if (!isRespawnSignal(event)) continue;
    const key = String(event.sessionId || "unknown");
    deathBySession.set(key, (deathBySession.get(key) || 0) + 1);
  }
  let deathLoopPerSession5m = 0;
  for (const count of deathBySession.values()) {
    if (count > deathLoopPerSession5m) deathLoopPerSession5m = count;
  }
  const respawnFrequencyPerSession5m = deathLoopPerSession5m;

  const fieldCoinSamples = events
    .filter((event) =>
      event.eventName === "evt_coin_drop" ||
      event.eventName === "evt_coin_reclaim" ||
      event.eventName === "evt_coin_reconcile"
    )
    .map((event) => Number(event.payload?.fieldCoinValue))
    .filter((value) => Number.isFinite(value));

  const deathReclaimRequested = events.filter((event) => {
    if (event.eventName !== "evt_coin_reclaim") return false;
    const reason = String(event.payload?.reason || "").toLowerCase();
    return reason === "death" || event.payload?.reclaimRequested === true;
  }).length;

  const reclaimSucceeded = events.filter((event) => {
    if (event.eventName !== "evt_coin_reclaim") return false;
    const reason = String(event.payload?.reason || "").toLowerCase();
    return reason === "reclaim" || event.payload?.reclaimSuccess === true;
  }).length;

  let postDeathReclaimSuccessRate = null;
  if (deathReclaimRequested > 0) {
    postDeathReclaimSuccessRate = Math.min(reclaimSucceeded / deathReclaimRequested, 1);
  } else if (reclaimSucceeded > 0) {
    postDeathReclaimSuccessRate = 1;
  }

  const coinMismatchCount5m = fiveMinWindow
    .filter((event) => event.eventName === "evt_coin_reconcile")
    .filter((event) => Number(event.payload?.driftRate || 0) > THRESHOLDS.coinDriftRate.critical)
    .length;

  return {
    lowLevelKillRate,
    respawnSurvivalP50Sec: percentile(respawnSamples, 50),
    skillFxSuccessRate,
    coinDriftRate: avg(coinDriftSamples),
    sfxDedupeErrorRate,
    fpsP50: percentile(fpsSamples, 50),
    frameTimeP95Ms: percentile(frameTimeSamples, 95),
    contactTickP95Ms: percentile(contactTickSamples, 95),
    heapMbHourGrowth: avg(heapGrowthSamples),
    coinSyncAckP95Ms: percentile(coinAckSamples, 95),
    deathLoopPerSession5m,
    respawnFrequencyPerSession5m,
    goldRetentionValueP95: percentile(fieldCoinSamples, 95),
    postDeathReclaimSuccessRate,
    coinMismatchCount5m,
  };
}

function classify(metrics) {
  const status = {};
  for (const [key, threshold] of Object.entries(THRESHOLDS)) {
    status[key] = evaluate(metrics[key], threshold);
  }
  return status;
}

function main() {
  const args = parseArgs(process.argv);
  const events = loadEvents(args.input);
  const windowed = filterWindow(events, args.windowMin);
  const metrics = computeMetrics(windowed);
  const status = classify(metrics);

  const criticalRules = Object.entries(status)
    .filter(([, level]) => level === "critical")
    .map(([key]) => key);

  const output = {
    input: path.resolve(args.input),
    eventsTotal: events.length,
    eventsInWindow: windowed.length,
    windowMin: args.windowMin,
    metrics,
    status,
    criticalRules,
    generatedAt: new Date().toISOString(),
  };

  process.stdout.write(`${JSON.stringify(output, null, 2)}\n`);

  if (args.failOnCritical && criticalRules.length > 0) {
    process.exitCode = 2;
  }
}

main();
