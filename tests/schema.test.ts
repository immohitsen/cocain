import {
  PortfolioDataSchema,
  ResumeParsedDataSchema,
  SlugSchema,
  defaultPortfolioData,
} from "../lib/schema";
import { isReservedSlug, isValidSlugFormat } from "../lib/reserved-slugs";

// 1. Validate defaultPortfolioData
const parsedPortfolio = PortfolioDataSchema.safeParse(defaultPortfolioData);
if (!parsedPortfolio.success) {
  console.error("defaultPortfolioData validation failed:", parsedPortfolio.error.format());
  process.exit(1);
}

// 2. Validate ResumeParsedDataSchema
const { settings, ...withoutSettings } = defaultPortfolioData;
const parsedResume = ResumeParsedDataSchema.safeParse(withoutSettings);
if (!parsedResume.success) {
  console.error("ResumeParsedDataSchema validation failed:", parsedResume.error.format());
  process.exit(1);
}

// 3. Validate Slug formats and reserved list
const validSlugs = ["alexander", "elena-rostova", "portfolio-2026"];
for (const s of validSlugs) {
  if (!SlugSchema.safeParse(s).success) {
    console.error(`Expected '${s}' to be valid`);
    process.exit(1);
  }
}

const invalidSlugs = ["a", "ab", "a".repeat(31), "invalid_slug", "admin", "api", "dashboard", "new"];
for (const s of invalidSlugs) {
  if (SlugSchema.safeParse(s).success) {
    console.error(`Expected '${s}' to be invalid`);
    process.exit(1);
  }
}

console.log("SUCCESS: All schema and slug validation tests passed perfectly!");
