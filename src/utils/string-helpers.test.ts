import { describe, it, expect } from 'vitest';
import {
  capitalize,
  slugify,
  truncate,
  camelToKebab,
  escapeHtml,
} from './string-helpers';

// ---------------------------------------------------------------------------
// capitalize
// ---------------------------------------------------------------------------
describe('capitalize', () => {
  it('capitalizes the first letter and lowercases the rest', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('WORLD')).toBe('World');
    expect(capitalize('hELLO wORLD')).toBe('Hello world');
  });

  it('handles a single character', () => {
    expect(capitalize('a')).toBe('A');
    expect(capitalize('Z')).toBe('Z');
  });

  it('returns an empty string unchanged', () => {
    expect(capitalize('')).toBe('');
  });

  it('handles strings that start with a number', () => {
    expect(capitalize('123abc')).toBe('123abc');
  });

  it('handles strings with leading spaces', () => {
    expect(capitalize(' hello')).toBe(' hello');
  });
});

// ---------------------------------------------------------------------------
// slugify
// ---------------------------------------------------------------------------
describe('slugify', () => {
  it('converts a basic phrase to a slug', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('removes special characters', () => {
    expect(slugify('Hello, World!')).toBe('hello-world');
    expect(slugify('Cafe au lait')).toBe('cafe-au-lait');
  });

  it('replaces underscores with hyphens', () => {
    expect(slugify('hello_world')).toBe('hello-world');
  });

  it('collapses multiple spaces/hyphens into one hyphen', () => {
    expect(slugify('hello   world')).toBe('hello-world');
    expect(slugify('hello---world')).toBe('hello-world');
  });

  it('trims leading and trailing hyphens', () => {
    expect(slugify('  hello world  ')).toBe('hello-world');
  });

  it('returns an empty string unchanged', () => {
    expect(slugify('')).toBe('');
  });

  it('handles already-slugified strings', () => {
    expect(slugify('already-a-slug')).toBe('already-a-slug');
  });

  it('handles numeric strings', () => {
    expect(slugify('42 is the answer')).toBe('42-is-the-answer');
  });
});

// ---------------------------------------------------------------------------
// truncate
// ---------------------------------------------------------------------------
describe('truncate', () => {
  it('returns the string unchanged when within maxLen', () => {
    expect(truncate('hello', 10)).toBe('hello');
    expect(truncate('hello', 5)).toBe('hello');
  });

  it('truncates and appends the default suffix "..."', () => {
    expect(truncate('Hello, World!', 8)).toBe('Hello...');
  });

  it('truncates and appends a custom suffix', () => {
    expect(truncate('Hello, World!', 9, '\u2026')).toBe('Hello, W\u2026');
  });

  it('handles maxLen equal to suffix length', () => {
    expect(truncate('Hello', 3)).toBe('...');
  });

  it('handles maxLen smaller than suffix length', () => {
    // trimLen <= 0 → return suffix sliced to maxLen
    expect(truncate('Hello', 2)).toBe('..');
  });

  it('returns an empty string unchanged', () => {
    expect(truncate('', 5)).toBe('');
  });

  it('handles empty suffix', () => {
    expect(truncate('Hello, World!', 5, '')).toBe('Hello');
  });

  it('does not truncate when string length equals maxLen', () => {
    expect(truncate('Hello', 5)).toBe('Hello');
  });
});

// ---------------------------------------------------------------------------
// camelToKebab
// ---------------------------------------------------------------------------
describe('camelToKebab', () => {
  it('converts simple camelCase to kebab-case', () => {
    expect(camelToKebab('helloWorld')).toBe('hello-world');
    expect(camelToKebab('myVariableName')).toBe('my-variable-name');
  });

  it('handles PascalCase', () => {
    expect(camelToKebab('HelloWorld')).toBe('hello-world');
  });

  it('handles consecutive uppercase letters (acronyms)', () => {
    expect(camelToKebab('parseXMLDocument')).toBe('parse-xml-document');
    expect(camelToKebab('getHTTPSResponse')).toBe('get-https-response');
  });

  it('returns an already-lowercase string unchanged', () => {
    expect(camelToKebab('hello')).toBe('hello');
  });

  it('returns an empty string unchanged', () => {
    expect(camelToKebab('')).toBe('');
  });

  it('handles strings with digits', () => {
    expect(camelToKebab('version2Update')).toBe('version2-update');
  });
});

// ---------------------------------------------------------------------------
// escapeHtml
// ---------------------------------------------------------------------------
describe('escapeHtml', () => {
  it('escapes ampersands', () => {
    expect(escapeHtml('Tom & Jerry')).toBe('Tom &amp; Jerry');
  });

  it('escapes less-than and greater-than signs', () => {
    expect(escapeHtml('<div>')).toBe('&lt;div&gt;');
    expect(escapeHtml('</div>')).toBe('&lt;/div&gt;');
  });

  it('escapes double quotes', () => {
    expect(escapeHtml('"quoted"')).toBe('&quot;quoted&quot;');
  });

  it('escapes single quotes', () => {
    expect(escapeHtml("it's")).toBe('it&#39;s');
  });

  it('escapes all special characters together', () => {
    expect(escapeHtml('<a href="url" title=\'tip\'>AT&T</a>')).toBe(
      '&lt;a href=&quot;url&quot; title=&#39;tip&#39;&gt;AT&amp;T&lt;/a&gt;'
    );
  });

  it('returns a plain string unchanged', () => {
    expect(escapeHtml('Hello World')).toBe('Hello World');
  });

  it('returns an empty string unchanged', () => {
    expect(escapeHtml('')).toBe('');
  });

  it('handles strings with no special characters', () => {
    expect(escapeHtml('abc123')).toBe('abc123');
  });
});
