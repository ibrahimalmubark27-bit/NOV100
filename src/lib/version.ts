/**
 * Build identity — lets you confirm which codebase a deployment is running.
 * Shown on `/admin/setup` and in `/api/health`, never on the storefront UI.
 */
export const APP_NAME = "NOV100";
export const APP_VERSION = "1.0.0";
export const OPTION = "A";
export const DESIGN_ID = "editorial-1";
export const BUILD_LABEL = `${APP_NAME} · Option ${OPTION} · ${DESIGN_ID} · v${APP_VERSION}`;
