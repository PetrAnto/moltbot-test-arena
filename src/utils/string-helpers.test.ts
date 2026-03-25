import { describe, it, expect } from 'vitest'
import {
  capitalize,
  slugify,
  truncate,
  camelToKebab,
  escapeHtml,
} from './string-helpers'

// ---------------------------------------------------------------------------
// capitalize
// ---------------------------------------------------------------------------
describe('capitalize', () => {
  it('capitalizes the first letter and lowercases the rest', () => {
    expect(capitalize('hello')).toBe('Hello')
    expect(capitalize('WORLD')).toBe('World')
    expect(capitalize('hELLO wORLD')).toBe('Hello world')
  })

  it('handles a single character', () => {
    expect(capitalize('a')).toBe('A')
    expect(capitalize('Z')).toBe('Z')
  })

  it('returns an empty string for empty input', () => {
    expect(capitalize('')).toBe('')
  })

  it('handles strings that start with a number', () => {
    expect(capitalize('123abc')).toBe('123abc')
  })

  it('handles strings with leading whitespace', () => {
    expect(capitalize(' hello')).toBe(' hello')
  })
})

// ---------------------------------------------------------------------------
// slugify
// ---------------------------------------------------------------------------
describe('slugify', () => {
  it('converts a plain string to lowercase slug', () => {
    expect(slugify('Hello World')).toBe('hello-world')
  })

  it('replaces spaces with hyphens', () => {
    expect(slugify('foo bar baz')).toBe('foo-bar-baz')
  })

  it('removes special characters', () => {
    expect(slugify('Hello, World!')).toBe('hello-world')
  })

  it('collapses multiple spaces/hyphens into one hyphen', () => {
    expect(slugify('foo   bar')).toBe('foo-bar')
    expect(slugify('foo---bar')).toBe('foo-bar')
  })

  it('strips accents and diacritics', () => {
    expect(slugify('H\u00e9llo W\u00f6rld')).toBe('hello-world')
    expect(slugify('caf\u00e9')).toBe('cafe')
    expect(slugify('na\u00efve')).toBe('naive')
  })

  it('trims leading and trailing hyphens', () => {
    expect(slugify('  hello  ')).toBe('hello')
  })

  it('handles already-slugified strings', () => {
    expect(slugify('already-a-slug')).toBe('already-a-slug')
  })

  it('returns empty string for empty input', () => {
    expect(slugify('')).toBe('')
  })

  it('handles numbers in the string', () => {
    expect(slugify('Version 2.0 Release')).toBe('version-20-release')
  })
})

// ---------------------------------------------------------------------------
// truncate
// ---------------------------------------------------------------------------
describe('truncate', () => {
  it('returns the original string when it fits within maxLen', () => {
    expect(truncate('Hello', 10)).toBe('Hello')
    expect(truncate('Hello', 5)).toBe('Hello')
  })

  it('truncates and appends the default suffix (\u2026)', () => {
    expect(truncate('Hello, World!', 8)).toBe('Hello, \u2026')
  })

  it('truncates and appends a custom suffix', () => {
    expect(truncate('Hello, World!', 8, '...')).toBe('Hello...')
  })

  it('handles maxLen of 0 by returning the suffix', () => {
    expect(truncate('Hello', 0)).toBe('\u2026')
  })

  it('handles maxLen smaller than the suffix length', () => {
    expect(truncate('Hello', 2, '...')).toBe('..')
  })

  it('returns empty string for empty input', () => {
    expect(truncate('', 10)).toBe('')
  })

  it('handles exact boundary (length === maxLen)', () => {
    expect(truncate('Hello', 5, '...')).toBe('Hello')
  })

  it('handles very long suffix equal to maxLen', () => {
    expect(truncate('Hello World', 3, '...')).toBe('...')
  })

  it('works with a custom multi-char suffix', () => {
    expect(truncate('The quick brown fox', 12, ' [more]')).toBe('The q [more]')
  })
})

// ---------------------------------------------------------------------------
// camelToKebab
// ---------------------------------------------------------------------------
describe('camelToKebab', () => {
  it('converts simple camelCase to kebab-case', () => {
    expect(camelToKebab('helloWorld')).toBe('hello-world')
    expect(camelToKebab('fooBarBaz')).toBe('foo-bar-baz')
  })

  it('handles PascalCase', () => {
    expect(camelToKebab('HelloWorld')).toBe('hello-world')
  })

  it('handles consecutive uppercase letters (acronyms)', () => {
    expect(camelToKebab('parseXMLDocument')).toBe('parse-xml-document')
    expect(camelToKebab('XMLParser')).toBe('xml-parser')
  })

  it('returns already-lowercase strings unchanged', () => {
    expect(camelToKebab('hello')).toBe('hello')
  })

  it('returns empty string for empty input', () => {
    expect(camelToKebab('')).toBe('')
  })

  it('handles strings with numbers', () => {
    expect(camelToKebab('version2Release')).toBe('version2-release')
  })

  it('handles single word', () => {
    expect(camelToKebab('word')).toBe('word')
    expect(camelToKebab('Word')).toBe('word')
  })
})

// ---------------------------------------------------------------------------
// escapeHtml
// ---------------------------------------------------------------------------
describe('escapeHtml', () => {
  it('escapes ampersands', () => {
    expect(escapeHtml('foo & bar')).toBe('foo &amp; bar')
  })

  it('escapes less-than signs', () => {
    expect(escapeHtml('<div>')).toBe('&lt;div&gt;')
  })

  it('escapes greater-than signs', () => {
    expect(escapeHtml('a > b')).toBe('a &gt; b')
  })

  it('escapes double quotes', () => {
    expect(escapeHtml('"quoted"')).toBe('&quot;quoted&quot;')
  })

  it('escapes single quotes', () => {
    expect(escapeHtml("it's")).toBe('it&#39;s')
  })

  it('escapes all special characters together', () => {
    const input = '<script>alert("XSS & \'danger\'")</script>'
    const expected = '&lt;script&gt;alert(&quot;XSS &amp; &#39;danger&#39;&quot;)&lt;/script&gt;'
    expect(escapeHtml(input)).toBe(expected)
  })

  it('returns the original string when there is nothing to escape', () => {
    expect(escapeHtml('Hello, World!')).toBe('Hello, World!')
  })

  it('returns empty string for empty input', () => {
    expect(escapeHtml('')).toBe('')
  })

  it('handles multiple occurrences of the same special character', () => {
    expect(escapeHtml('a & b & c')).toBe('a &amp; b &amp; c')
  })
})
