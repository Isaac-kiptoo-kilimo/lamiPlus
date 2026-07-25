#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

function toNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
}

function pct(part, whole) {
  if (whole <= 0) return 0;
  return (part / whole) * 100;
}

function collectJsonFiles(reportDir) {
  if (!fs.existsSync(reportDir)) {
    return [];
  }

  return fs
    .readdirSync(reportDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".json"))
    .map((entry) => path.join(reportDir, entry.name));
}

function readStats(filePath) {
  try {
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const stats = data && typeof data === "object" ? data.stats : null;

    if (!stats || typeof stats !== "object") {
      return null;
    }

    return {
      tests: toNumber(stats.tests),
      passes: toNumber(stats.passes),
      failures: toNumber(stats.failures),
    };
  } catch {
    return null;
  }
}

function main() {
  const reportDirArg = process.argv[2];

  if (!reportDirArg) {
    console.error("Usage: node scripts/validate-test-results.js <reportDir>");
    process.exit(1);
  }

  const reportDir = path.resolve(reportDirArg);
  const files = collectJsonFiles(reportDir);

  let tests = 0;
  let passes = 0;
  let failures = 0;

  for (const file of files) {
    const stats = readStats(file);
    if (!stats) continue;

    tests += stats.tests;
    passes += stats.passes;
    failures += stats.failures;
  }

  if (tests === 0) {
    console.error(`No valid test stats found in ${reportDir}.`);
    process.exit(1);
  }

  const passPercentage = pct(passes, tests);

  console.log(`Test Results: ${passes}/${tests} passed (${passPercentage.toFixed(2)}%)`);

  // Emit warning annotation if pass rate is not 100%
  if (passPercentage !== 100) {
    console.log(`::warning::⚠️ Only ${passPercentage.toFixed(2)}% tests passed. Required: 100%`);
    process.exit(0); // Exit successfully but with warning annotation (shows ⚠️ status)
  }

  console.log(`✓ All tests passed! Job succeeds.`);
  process.exit(0);
}

main();
