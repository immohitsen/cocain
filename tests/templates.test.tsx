import { renderToStaticMarkup } from "react-dom/server";
import { defaultPortfolioData, PortfolioData } from "../lib/schema";
import { TemplateRenderer } from "../components/templates/TemplateRenderer";
import { TEMPLATES } from "../components/templates/registry";
import { TEMPLATE_IDS } from "../components/templates/ids";

/**
 * Registry-driven: every template in components/templates/registry.ts is held to the
 * same contract automatically. Adding a template needs no change in this file.
 */

console.log("Testing templates (registry-driven)...");

let failed = false;
const fail = (msg: string) => {
  console.error(`FAIL: ${msg}`);
  failed = true;
};

const FIRST_NAME = defaultPortfolioData.profile.fullName.split(" ")[0];

const withTemplate = (id: string): PortfolioData => ({
  ...defaultPortfolioData,
  settings: { ...defaultPortfolioData.settings, template: id as PortfolioData["settings"]["template"] },
});

// 0. The registry covers exactly the declared ids, in order.
if (TEMPLATES.length !== TEMPLATE_IDS.length) {
  fail(`registry has ${TEMPLATES.length} entries for ${TEMPLATE_IDS.length} ids`);
}
TEMPLATES.forEach((t, i) => {
  if (t.id !== TEMPLATE_IDS[i]) fail(`registry order: expected ${TEMPLATE_IDS[i]} at ${i}, got ${t.id}`);
  if (!t.name || !t.audience || !t.description) fail(`${t.id}: incomplete metadata`);
  if (!/^#[0-9A-Fa-f]{6}$/.test(t.ground)) fail(`${t.id}: ground must be a #rrggbb colour, got ${t.ground}`);
});
console.log(`PASS: registry covers all ${TEMPLATE_IDS.length} ids with complete metadata.`);

// 1. Every template renders the core profile facts.
for (const t of TEMPLATES) {
  const Component = t.Component;
  const html = renderToStaticMarkup(<Component data={withTemplate(t.id)} />);
  // Templates may greet by first name only (the magic hero does, by design),
  // so assert on the part every template must show rather than the full string.
  if (!html.includes(FIRST_NAME)) {
    fail(`${t.id} did not render the profile name`);
  }
  if (!html.includes(defaultPortfolioData.experience[0].company)) {
    fail(`${t.id} did not render the first experience entry`);
  }
  console.log(`PASS: ${t.name} rendered from PortfolioData.`);
}

// 2. The dispatcher reaches every template, and falls back on an unknown id.
for (const t of TEMPLATES) {
  const html = renderToStaticMarkup(<TemplateRenderer data={withTemplate(t.id)} />);
  if (!html.includes(FIRST_NAME)) {
    fail(`TemplateRenderer failed to dispatch ${t.id}`);
  }
}
const fallback = renderToStaticMarkup(
  <TemplateRenderer data={withTemplate("does-not-exist")} />
);
if (!fallback.includes(FIRST_NAME)) {
  fail("TemplateRenderer did not fall back on an unknown template id");
}
console.log(`PASS: TemplateRenderer dispatched all ${TEMPLATES.length} templates and fell back safely.`);

// 3. Empty and hidden sections must not leave empty headings behind.
const emptyData: PortfolioData = {
  ...defaultPortfolioData,
  projects: [],
  extras: [],
  settings: {
    ...defaultPortfolioData.settings,
    hiddenSections: ["education", "skills"],
  },
};

const BANNED_WHEN_EMPTY = ["Projects", "Featured Work", "Education", "Skills"];
for (const t of TEMPLATES) {
  const Component = t.Component;
  const html = renderToStaticMarkup(<Component data={{ ...emptyData, settings: { ...emptyData.settings, template: t.id } }} />);
  for (const heading of BANNED_WHEN_EMPTY) {
    if (html.includes(`>${heading}<`)) {
      fail(`${t.id} rendered an empty "${heading}" heading`);
    }
  }
}
console.log("PASS: all templates handle empty and hidden sections without empty headings.");

if (failed) {
  console.error("TEMPLATE TESTS FAILED");
  process.exit(1);
}
console.log("ALL TEMPLATE TESTS PASSED.");
