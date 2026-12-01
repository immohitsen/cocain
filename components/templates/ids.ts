/**
 * The canonical list of template ids.
 *
 * This module deliberately imports NOTHING. `lib/schema.ts` builds its zod enum
 * from it, and `registry.ts` maps each id to a component. Keeping the ids free
 * of component imports is what stops `schema.ts` from pulling the whole
 * template tree (and its CSS) into the API routes and the node test runner.
 *
 * To add a template: add its id here, then add its entry in `registry.ts`.
 * The registry is typed `Record<TemplateId, TemplateDef>`, so an id without an
 * entry is a compile error rather than a runtime surprise.
 */
export const TEMPLATE_IDS = ["magic"] as const;

export type TemplateId = (typeof TEMPLATE_IDS)[number];

export const DEFAULT_TEMPLATE_ID: TemplateId = "magic";
