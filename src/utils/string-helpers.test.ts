import { describe, it, expect } from 'vitest';
import {
  capitalize,
  slugify,
  truncate,
  camelToKebab,
  escapeHtml,
} from './string-helpers';

describe('string-helpers', () => {
  describe('capitalize', () => {
    it('should capitalize the first letter of a string', () => {
      expect(capitalize('hello')).toBe('Hello');
      expect(capitalize('world')).toBe('World');
    });

    it('should return an empty string if input is empty', () => {
      expect(capitalize('')).toBe('');
    });

    it('should not change already capitalized strings', () => {
      expect(capitalize('Hello')).toBe('Hello');
    });
  });

  describe('slugify', () => {
    it('should convert a string to a slug', () => {
      expect(slugify('Hello World')).toBe('hello-world');
      expect(slugify('Hello   World')).toBe('hello-world');
      expect(slugify('---Hello World---')).toBe('hello-world');
    });

    it('should remove special characters', () => {
      expect(slugify('Hello, World!')).toBe('hello-world');
    });

    it('should handle uppercase characters', () => {
      expect(slugify('KEEP CALM and CODE ON')).toBe('keep-calm-and-code-on');
    });

    // Regression tests for leading/trailing/consecutive hyphens
    it('should not produce leading or trailing hyphens', () => {
      expect(slugify('--hello--world--')).toBe('hello-world');
      expect(slugify('---')).toBe('');
      expect(slugify('hello-')).toBe('hello');
      expect(slugify('-hello')).toBe('hello');
    });

    it('should collapse consecutive hyphens into one', () => {
      expect(slugify('hello---world')).toBe('hello-world');
      expect(slugify('a--b--c')).toBe('a-b-c');
      expect(slugify('hello___world')).toBe('hello-world');
      expect(slugify('foo  bar')).toBe('foo-bar');
    });
  });

  describe('truncate', () => {
    it('should truncate a string to the specified length', () => {
      expect(truncate('Hello World', 5)).toBe('Hello...');
    });

    it('should not truncate if the string is shorter than maxLen', () => {
      expect(truncate('Hello', 10)).toBe('Hello');
    });

    it('should use a custom suffix if provided', () => {
      expect(truncate('Hello World', 5, ' (cont.)')).toBe('Hello (cont.)');
    });
  });

  describe('camelToKebab', () => {
    it('should convert camelCase to kebab-case', () => {
      expect(camelToKebab('camelCase')).toBe('camel-case');
      expect(camelToKebab('thisIsATest')).toBe('this-is-a-test');
    });

    it('should handle PascalCase', () => {
      expect(camelToKebab('PascalCase')).toBe('pascal-case');
    });

    it('should handle consecutive uppercase letters', () => {
      expect(camelToKebab('XMLHttpRequest')).toBe('xml-http-request');
    });
  });

  describe('escapeHtml', () => {
    it('should escape HTML special characters', () => {
      expect(escapeHtml('<div>Hello & "World"</div>')).toBe(
        '&lt;div&gt;Hello &amp; &quot;World&quot;&lt;/div&gt;'
      );
    });

    it('should escape single quotes', () => {
      expect(escapeHtml("John's Book")).toBe('John&#39;s Book');
    });
  });
});
