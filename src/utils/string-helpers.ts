/**
 * Capitalizes the first letter of a string and lowercases the rest.
 * @param str - The input string
 * @returns The capitalized string
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Converts a string into a URL-friendly slug.
 * Lowercases, removes non-alphanumeric characters (except hyphens), and replaces spaces with hyphens.
 * @param str - The input string
 * @returns The slugified string
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncates a string to a maximum length, appending a suffix if truncated.
 * @param str - The input string
 * @param maxLen - Maximum allowed length (including suffix)
 * @param suffix - String to append when truncated (default: '...')
 * @returns The truncated string
 */
export function truncate(str: string, maxLen: number, suffix: string = '...'): string {
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen - suffix.length) + suffix;
}

/**
 * Converts a camelCase string to kebab-case.
 * @param str - The camelCase input string
 * @returns The kebab-case string
 */
export function camelToKebab(str: string): string {
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
}

/**
 * Escapes HTML special characters to prevent XSS.
 * Replaces &, <, >, ", and ' with their HTML entity equivalents.
 * @param str - The input string
 * @returns The HTML-escaped string
 */
export function escapeHtml(str: string): string {
  const htmlEntities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return str.replace(/[&<>"']/g, (char) => htmlEntities[char]);
}
