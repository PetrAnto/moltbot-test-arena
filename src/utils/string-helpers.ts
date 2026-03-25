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
 * Lowercases, trims, replaces spaces/special chars with hyphens, removes consecutive hyphens.
 * @param str - The input string
 * @returns The slugified string
 */
export function slugify(str: string): string {
  if (!str) return str;
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')   // remove non-word chars (except spaces and hyphens)
    .replace(/[\s_]+/g, '-')    // replace spaces and underscores with hyphens
    .replace(/-+/g, '-')        // collapse consecutive hyphens
    .replace(/^-+|-+$/g, '');   // trim leading/trailing hyphens
}

/**
 * Truncates a string to a maximum length, appending a suffix if truncated.
 * @param str - The input string
 * @param maxLen - Maximum length of the result (including suffix)
 * @param suffix - Suffix to append when truncated (default: '...')
 * @returns The truncated string
 */
export function truncate(str: string, maxLen: number, suffix: string = '...'): string {
  if (!str) return str;
  if (str.length <= maxLen) return str;
  const trimLen = maxLen - suffix.length;
  if (trimLen <= 0) return suffix.slice(0, maxLen);
  return str.slice(0, trimLen) + suffix;
}

/**
 * Converts a camelCase string to kebab-case.
 * @param str - The camelCase input string
 * @returns The kebab-case string
 */
export function camelToKebab(str: string): string {
  if (!str) return str;
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')    // insert hyphen before uppercase after lowercase/digit
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2') // handle consecutive uppercase (e.g. XMLParser → XML-Parser)
    .toLowerCase();
}

/**
 * Escapes HTML special characters to prevent XSS.
 * Replaces &, <, >, ", and ' with their HTML entity equivalents.
 * @param str - The input string
 * @returns The HTML-escaped string
 */
export function escapeHtml(str: string): string {
  if (!str) return str;
  const escapeMap: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return str.replace(/[&<>"']/g, (char) => escapeMap[char]);
}
