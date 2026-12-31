/**
 * Safely stringifies an object for use in a script tag, escaping HTML-sensitive characters.
 * This prevents XSS attacks when using dangerouslySetInnerHTML for JSON-LD.
 *
 * @param data The data to stringify.
 * @returns A stringified and escaped JSON string.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replaceAll("<", String.raw`\u003c`)
    .replaceAll(">", String.raw`\u003e`)
    .replaceAll("&", String.raw`\u0026`)
    .replaceAll("\u2028", String.raw`\u2028`)
    .replaceAll("\u2029", String.raw`\u2029`);
}
