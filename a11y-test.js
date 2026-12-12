// Automated accessibility audit: loads the page in headless Chromium and
// runs axe-core against the WCAG 2.2 A and AA rule sets. Exits non-zero
// (failing CI) if any violation is found.

const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('http://localhost:8080', { waitUntil: 'networkidle' });

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  await browser.close();

  if (results.violations.length === 0) {
    console.log('✓ No accessibility violations found (WCAG 2.2 AA).');
    process.exit(0);
  }

  console.error(`✗ ${results.violations.length} accessibility violation(s) found:\n`);
  for (const v of results.violations) {
    console.error(`  [${v.impact}] ${v.id} — ${v.help}`);
    console.error(`    ${v.helpUrl}`);
    for (const node of v.nodes) {
      console.error(`    at: ${node.target.join(' ')}`);
    }
    console.error('');
  }
  process.exit(1);
})();