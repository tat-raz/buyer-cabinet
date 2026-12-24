import { describe, expect, it } from 'vitest';

import { formatMoney } from './formatMoney';

function normalizeSpaces(value: string): string {
  return value.replace(/\s/g, ' ');
}

describe('formatMoney', () => {
  it('formats the original order total', () => {
    expect(normalizeSpaces(formatMoney(13_178_600))).toBe('131 786,00 ₽');
  });

  it('converts kopecks to rubles', () => {
    expect(normalizeSpaces(formatMoney(150))).toBe('1,50 ₽');
  });

  it('formats a single kopeck', () => {
    expect(normalizeSpaces(formatMoney(1))).toBe('0,01 ₽');
  });

  it('formats zero correctly', () => {
    expect(normalizeSpaces(formatMoney(0))).toBe('0,00 ₽');
  });

  it('formats large monetary values', () => {
    expect(normalizeSpaces(formatMoney(100_000_000))).toBe('1 000 000,00 ₽');
  });
});
