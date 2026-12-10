import { describe, expect, it } from 'vitest';
import {
  formatProjectCategories,
  getProjectCategories,
  parseCategoryInput,
} from './projectCategory';

describe('projectCategory', () => {
  it('accepts a legacy string and an array', () => {
    expect(getProjectCategories('Web Development')).toEqual([
      'Web Development',
    ]);
    expect(getProjectCategories([' A ', 'B', 'A', ''])).toEqual(['A', 'B']);
    expect(getProjectCategories(undefined)).toEqual([]);
  });

  it('joins categories for display', () => {
    expect(formatProjectCategories(['Web Development', 'DESIGN'])).toBe(
      'Web Development · DESIGN'
    );
  });

  it('parses form input as a JSON array or a plain string', () => {
    expect(parseCategoryInput('["Web Development","풀스택"]')).toEqual([
      'Web Development',
      '풀스택',
    ]);
    expect(parseCategoryInput('Web Development')).toEqual(['Web Development']);
    expect(parseCategoryInput('[oops')).toEqual([]);
    expect(parseCategoryInput(null)).toEqual([]);
  });

  it('labels known categories in English only for English locales', () => {
    const value = ['프론트엔드', '풀스택', '디자인', '기타'];
    expect(formatProjectCategories(value, 'en')).toBe(
      'Frontend · Full-stack · Design · 기타'
    );
    expect(formatProjectCategories(value, 'ko')).toBe(
      '프론트엔드 · 풀스택 · 디자인 · 기타'
    );
    expect(formatProjectCategories(value)).toBe(
      '프론트엔드 · 풀스택 · 디자인 · 기타'
    );
  });
});
