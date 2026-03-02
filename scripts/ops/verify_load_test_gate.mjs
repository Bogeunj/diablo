import fs from "node:fs";
import path from "node:path";

const DEFAULT_REPORT = "ops/loadtest/loadtest-report.json";
const THRESHOLDS = {
  eventProcessingLagP95Ms: 250,
  eventBurstRatePerMin: 1500,
  duplicateRewardRate: 0.001,
  duplicateRewardCount: 0,
};

function parseArgs(argv) {
  const args = { report: DEFAULT_REPORT };
  for (let i = 2; i < argv.length; i += 1) {
    if (argv[i] === "--report") {
      args.report = argv[i + 1] || DEFAULT_REPORT;
      i += 1;
    }
  }
  return args;
}

function requireNumber(value, label) {
  if (!Number.isFinite(value)) {
    throw new Error(`load test report missing numeric field: ${label}`);
  }
  return value;
}

function requireString(value, label) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`load test report missing string field: ${label}`);
  }
  return value;
}

function main() {
  const args = parseArgs(process.argv);
  const reportPath = path.resolve(args.report);
  if (!fs.existsSync(reportPath)) {
    throw new Error(`load test report not found: ${reportPath}`);
  }

  const raw = fs.readFileSync(reportPath, "utf8");
  const report = JSON.parse(raw);

  requireString(report.scenario, "scenario");
  requireString(report.generatedAt, "generatedAt");
  requireNumber(report.durationSec, "durationSec");

  const eventProcessingLagP95Ms = requireNumber(
    report.eventProcessingLagP95Ms,
    "eventProcessingLagP95Ms"
  );
  const eventBurstRatePerMin = requireNumber(
    report.eventBurstRatePerMin,
    "eventBurstRatePerMin"
  );
  const duplicateRewardRate = requireNumber(
    report.duplicateRewardRate,
    "duplicateRewardRate"
  );
  const duplicateRewardCount = requireNumber(
    report.duplicateRewardCount,
    "duplicateRewardCount"
  );

  if (String(report.result).toLowerCase() !== "pass") {
    throw new Error(`load test result is not pass: ${report.result}`);
  }

  if (eventProcessingLagP95Ms > THRESHOLDS.eventProcessingLagP95Ms) {
    throw new Error(
      `eventProcessingLagP95Ms ${eventProcessingLagP95Ms} exceeds ${THRESHOLDS.eventProcessingLagP95Ms}`
    );
  }
  if (eventBurstRatePerMin > THRESHOLDS.eventBurstRatePerMin) {
    throw new Error(
      `eventBurstRatePerMin ${eventBurstRatePerMin} exceeds ${THRESHOLDS.eventBurstRatePerMin}`
    );
  }
  if (duplicateRewardRate > THRESHOLDS.duplicateRewardRate) {
    throw new Error(
      `duplicateRewardRate ${duplicateRewardRate} exceeds ${THRESHOLDS.duplicateRewardRate}`
    );
  }
  if (duplicateRewardCount > THRESHOLDS.duplicateRewardCount) {
    throw new Error(
      `duplicateRewardCount ${duplicateRewardCount} exceeds ${THRESHOLDS.duplicateRewardCount}`
    );
  }

  process.stdout.write(
    `${JSON.stringify(
      {
        report: reportPath,
        scenario: report.scenario,
        generatedAt: report.generatedAt,
        durationSec: report.durationSec,
        thresholds: THRESHOLDS,
        metrics: {
          eventProcessingLagP95Ms,
          eventBurstRatePerMin,
          duplicateRewardRate,
          duplicateRewardCount,
        },
        status: "pass",
      },
      null,
      2
    )}\n`
  );
}

main();
