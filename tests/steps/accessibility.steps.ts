import { AxeBuilder } from "@axe-core/playwright";
import { Then, expect } from "../../src/fixtures/test.js";

Then("axe should detect no critical WCAG violations", async ({ page, $testInfo }) => {
  const { violations, incomplete } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  await $testInfo.attach("axe-findings.json", {
    body: JSON.stringify({ violations, incomplete }, null, 2),
    contentType: "application/json",
  });
  const critical = violations.filter(({ impact }) => impact === "critical");
  expect(critical.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([]);
});
