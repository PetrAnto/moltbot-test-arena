import { describe, it, expect } from 'vitest';
import {
  capitalize,
  slugify,
  truncate,
  camelToKebab,
  escapeHtml,
} from './string-helpers';

// ─── capitalize ──────────────────────────────────────────────────────────────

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

// ─── slugify ─────────────────────────────────────────────────────────────────

describe('slugify', () => {
  it('converts spaces to hyphens and lowercases', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('removes special characters', () => {
    expect(slugify('Hello, World!')).toBe('hello-world');
  });

  it('collapses multiple spaces into a single hyphen', () => {
    expect(slugify('hello   world')).toBe('hello-world');
  });

  it('trims leading and trailing spaces', () => {
    expect(slugify('  hello world  ')).toBe('hello-world');
  });

  it('replaces underscores with hyphens', () => {
    expect(slugify('hello_world')).toBe('hello-world');
  });

  it('handles already-slugified strings', () => {
    expect(slugify('hello-world')).toBe('hello-world');
  });

  it('handles numbers in strings', () => {
    expect(slugify('Article 42')).toBe('article-42');
  });

  it('handles empty string', () => {
    expect(slugify('')).toBe('');
  });

  it('removes leading and trailing hyphens', () => {
    expect(slugify('--hello--')).toBe('hello');
  });
});

// ─── truncate ────────────────────────────────────────────────────────────────

describe('truncate', () => {
  it('does not truncate strings within the limit', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('truncates and appends default suffix "..."', () => {
    expect(truncate('Hello, World!', 8)).toBe('Hello...');
  });

  it('truncates with a custom suffix', () => {
    expect(truncate('Hello, World!', 9, '…')).toBe('Hello, W…');
  });

  it('returns the string unchanged when length equals maxLen', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });

  it('handles empty suffix', () => {
    expect(truncate('Hello, World!', 5, '')).toBe('Hello');
  });

  it('handles very short maxLen', () => {
    expect(truncate('Hello', 3)).toBe('...');
  });

  it('handles empty string', () => {
    expect(truncate('', 5)).toBe('');
  });
});

// ─── camelToKebab ────────────────────────────────────────────────────────────

describe('camelToKebab', () => {
  it('converts simple camelCase to kebab-case', () => {
    expect(camelToKebab('helloWorld')).toBe('hello-world');
  });

  it('converts PascalCase to kebab-case', () => {
    expect(camelToKebab('HelloWorld')).toBe('hello-world');
  });

  it('handles consecutive uppercase letters (acronyms)', () => {
    expect(camelToKebab('myHTMLParser')).toBe('my-html-parser');
  });

  it('handles strings with numbers', () => {
    expect(camelToKebab('camelCase2Example')).toBe('camel-case2-example');
  });

  it('returns already kebab-case strings unchanged', () => {
    expect(camelToKebab('hello-world')).toBe('hello-world');
  });

  it('handles single word (no change)', () => {
    expect(camelToKebab('hello')).toBe('hello');
    expect(camelToKebab('HELLO')).toBe('hello');
  });

  it('handles empty string', () => {
    expect(camelToKebab('')).toBe('');
  });

  it('handles multiple humps', () => {
    expect(camelToKebab('oneTwoThreeFour')).toBe('one-two-three-four');
  });
});

// ─── escapeHtml ──────────────────────────────────────────────────────────────

describe('escapeHtml', () => {
  it('escapes ampersands', () => {
    expect(escapeHtml('Tom & Jerry')).toBe('Tom &amp; Jerry');
  });

  it('escapes less-than and greater-than', () => {
    expect(escapeHtml('<div>')).toBe('&lt;div&gt;');
  });

  it('escapes double quotes', () => {
    expect(escapeHtml('"quoted"')).toBe('&quot;quoted&quot;');
  });

  it("escapes single quotes", () => {
    expect(escapeHtml("it's")).toBe("it&#39;s");
  });

  it('escapes a full HTML snippet', () => {
    expect(escapeHtml('<script>alert("xss")</script>')).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
    );
  });

  it('leaves safe strings unchanged', () => {
    expect(escapeHtml('Hello, World!')).toBe('Hello, World!');
  });

  it('handles empty string', () => {
    expect(escapeHtml('')).toBe('');
  });

  it('escapes multiple special characters in one string', () => {
    expect(escapeHtml("a & b < c > d \" e ' f")).toBe(
      "a &amp; b &lt; c &gt; d &quot; e &#39; f"
    );
  });
});
