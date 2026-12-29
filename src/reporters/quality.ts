import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import type { FullConfig, FullResult, Reporter, Suite } from "@playwright/test/reporter";

export default class QualityReporter implements Reporter {
  private projects: Suite[] = [];

  onBegin(_config: FullConfig, suite: Suite) {
    this.projects = suite.suites;
  }

  onEnd(result: FullResult) {
    const summary = process.env.GITHUB_STEP_SUMMARY;
    if (!summary || process.argv.includes("--list")) return;

    const scope = process.env.TEST_SCOPE ?? "full";
    const rows = [
      `## Playwright · ${scope} · ${result.status} · ${Math.round(result.duration / 1000)}s`,
      "",
      "| Project | Total | Expected | Flaky | Unexpected | Skipped |",
      "|---|---:|---:|---:|---:|---:|",
    ];
    for (const project of this.projects) {
      const tests = project.allTests();
      const counts = { expected: 0, flaky: 0, unexpected: 0, skipped: 0 };
      for (const test of tests) counts[test.outcome()]++;
      rows.push(`| ${project.title} | ${tests.length} | ${counts.expected} | ${counts.flaky} | ${counts.unexpected} | ${counts.skipped} |`);
    }
    rows.push("", "Retries count once. Download **allure-single-file** for offline review or **playwright-diagnostics** for traces and JUnit.", "");
    appendFileSync(summary, rows.join("\n"));

    mkdirSync("allure-results", { recursive: true });
    writeFileSync("allure-results/environment.properties", [
      `Suite=${scope}`,
      `Node=${process.version}`,
      `OS=${process.platform}`,
      `Commit=${process.env.GITHUB_SHA}`,
      `Trigger=${process.env.GITHUB_EVENT_NAME}`,
      `Run=${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`,
      "",
    ].join("\n"));
  }
}
