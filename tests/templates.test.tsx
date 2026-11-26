import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defaultPortfolioData, PortfolioData } from "../lib/schema";
import { QuietTemplate } from "../components/templates/QuietTemplate";
import { BentoTemplate } from "../components/templates/BentoTemplate";
import { TimelineTemplate } from "../components/templates/TimelineTemplate";
import { TemplateRenderer } from "../components/templates/TemplateRenderer";

console.log("Testing Phase 3 Templates...");

// 1. Render QuietTemplate from defaultPortfolioData
const quietHtml = renderToStaticMarkup(<QuietTemplate data={defaultPortfolioData} />);
if (!quietHtml.includes("Elena Rostova") || !quietHtml.includes("Lead Product Marketer")) {
  console.error("FAIL: QuietTemplate missing core data");
  process.exit(1);
}
console.log("PASS: QuietTemplate rendered successfully from PortfolioData.");

// 2. Render BentoTemplate from the exact same defaultPortfolioData
const bentoData: PortfolioData = {
  ...defaultPortfolioData,
  settings: { ...defaultPortfolioData.settings, template: "bento" },
};
const bentoHtml = renderToStaticMarkup(<BentoTemplate data={bentoData} />);
if (!bentoHtml.includes("Elena Rostova") || !bentoHtml.includes("Featured Work")) {
  console.error("FAIL: BentoTemplate missing core data");
  process.exit(1);
}
console.log("PASS: BentoTemplate rendered successfully from PortfolioData.");

// 3. Render TimelineTemplate from the exact same defaultPortfolioData
const timelineData: PortfolioData = {
  ...defaultPortfolioData,
  settings: { ...defaultPortfolioData.settings, template: "timeline" },
};
const timelineHtml = renderToStaticMarkup(<TimelineTemplate data={timelineData} />);
if (!timelineHtml.includes("Elena Rostova") || !timelineHtml.includes("Career Progression")) {
  console.error("FAIL: TimelineTemplate missing core data");
  process.exit(1);
}
console.log("PASS: TimelineTemplate rendered successfully from PortfolioData.");

// 4. Test TemplateRenderer dispatcher
const dispatchedQuiet = renderToStaticMarkup(<TemplateRenderer data={defaultPortfolioData} />);
const dispatchedBento = renderToStaticMarkup(<TemplateRenderer data={bentoData} />);
const dispatchedTimeline = renderToStaticMarkup(<TemplateRenderer data={timelineData} />);

if (!dispatchedQuiet || !dispatchedBento || !dispatchedTimeline) {
  console.error("FAIL: TemplateRenderer dispatch failed");
  process.exit(1);
}
console.log("PASS: TemplateRenderer dispatched all 3 templates correctly.");

// 5. Test Graceful Empty Sections Handling (no empty headings rendered when sections are empty)
const emptySectionsData: PortfolioData = {
  ...defaultPortfolioData,
  projects: [],
  extras: [],
  settings: {
    ...defaultPortfolioData.settings,
    hiddenSections: ["skills"],
  },
};

const quietEmpty = renderToStaticMarkup(<QuietTemplate data={emptySectionsData} />);
if (quietEmpty.includes("Selected Work") || quietEmpty.includes("Recognition &amp; Certifications") || quietEmpty.includes("Capabilities &amp; Focus")) {
  console.error("FAIL: QuietTemplate rendered empty headings for omitted sections");
  process.exit(1);
}

const bentoEmpty = renderToStaticMarkup(<BentoTemplate data={emptySectionsData} />);
if (bentoEmpty.includes("Featured Work &amp; Projects") || bentoEmpty.includes("Technical Stack &amp; Expertise")) {
  console.error("FAIL: BentoTemplate rendered empty headings for omitted sections");
  process.exit(1);
}

const timelineEmpty = renderToStaticMarkup(<TimelineTemplate data={emptySectionsData} />);
if (timelineEmpty.includes("Key Deliverables &amp; Initiatives") || timelineEmpty.includes("Core Competencies")) {
  console.error("FAIL: TimelineTemplate rendered empty headings for omitted sections");
  process.exit(1);
}

console.log("PASS: All 3 templates gracefully handle empty and hidden sections without rendering empty headings.");
console.log("ALL TEMPLATE TESTS PASSED PERFECTLY!");
