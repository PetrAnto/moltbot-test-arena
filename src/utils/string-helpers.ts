/**
 * Capitalizes the first character of a string and lowercases the rest.
 * Returns an empty string if input is empty.
 *
 * @param str - The input string
 * @returns The capitalized string
 */
export function capitalize(str: string): string {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

/**
 * Converts a string into a URL-friendly slug.
 * Lowercases, strips accents, replaces non-alphanumeric characters with hyphens,
 * and trims leading/trailing hyphens.
 *
 * @param str - The input string
 * @returns The slugified string
 */
export function slugify(str: string): string {
  if (!str) return ''
  return str
    .normalize('NFD')                        // decompose accented chars
    .replace(/[\u0300-\u036f]/g, '')         // strip accent marks
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')           // remove non-alphanumeric (except spaces/hyphens)
    .replace(/[\s]+/g, '-')                  // spaces → hyphens
    .replace(/-+/g, '-')                     // collapse multiple hyphens
    .replace(/^-+|-+$/g, '')                 // trim leading/trailing hyphens
}

/**
 * Truncates a string to a maximum length, appending a suffix if truncated.
 *
 * @param str    - The input string
 * @param maxLen - Maximum allowed length (including suffix)
 * @param suffix - String appended when truncated (default: '…')
 * @returns The (possibly truncated) string
 */
export function truncate(str: string, maxLen: number, suffix = '\u2026'): string {
  if (!str) return ''
  if (maxLen <= 0) return suffix
  if (str.length <= maxLen) return str
  const cutAt = maxLen - suffix.length
  if (cutAt <= 0) return suffix.slice(0, maxLen)
  return str.slice(0, cutAt) + suffix
}

/**
 * Converts a camelCase string to kebab-case.
 * Handles consecutive uppercase letters (e.g. acronyms) gracefully.
 *
 * @param str - The camelCase input string
 * @returns The kebab-case string
 */
export function camelToKebab(str: string): string {
  if (!str) return ''
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')    // camel boundary: lower→upper
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2') // acronym boundary: e.g. XMLParser → XML-Parser
    .toLowerCase()
}

/**
 * Escapes HTML special characters to their entity equivalents,
 * preventing XSS when inserting untrusted content into HTML.
 *
 * Characters escaped: & < > " '
 *
 * @param str - The input string
 * @returns The HTML-escaped string
 */
export function escapeHtml(str: string): string {
  if (!str) return ''
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
