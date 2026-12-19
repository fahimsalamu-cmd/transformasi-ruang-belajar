import { describe, expect, it } from 'vitest';
import { defaultTransform, steps, type Transform } from '@/lib/geometry';

const withTransform = (overrides: Partial<Transform>): Transform => ({ ...defaultTransform, ...overrides });

describe('langkah hitungan simulator', () => {
  it('menunjukkan substitusi translasi', () => {
    expect(steps([[2, 0]], withTransform({ kind: 'Translasi', a: 3, b: 2 }))).toEqual([
      'A(2, 0): (x, y) → (x + 3, y + 2) = (2 + 3, 0 + 2) = (5, 2)',
    ]);
  });

  it('menunjukkan substitusi refleksi', () => {
    expect(steps([[2, 0]], withTransform({ kind: 'Refleksi', mirror: 'Sumbu Y' }))).toEqual([
      'A(2, 0): (x, y) → (−x, y) = (−(2), 0) = (-2, 0)',
    ]);
  });

  it('menunjukkan substitusi rotasi kelipatan 90 derajat', () => {
    expect(steps([[2, 0]], withTransform({ kind: 'Rotasi', angle: 90 }))).toEqual([
      'A(2, 0): (x, y) → (−y, x) = (−(0), 2) = (0, 2)',
    ]);
  });

  it('menunjukkan substitusi dilatasi', () => {
    expect(steps([[2, -4]], withTransform({ kind: 'Dilatasi', scale: 0.5 }))).toEqual([
      'A(2, -4): (x, y) → (0.5x, 0.5y) = (0.5 × (2), 0.5 × (-4)) = (1, -2)',
    ]);
  });

  it('tetap tidak menampilkan langkah rinci untuk sudut selain kelipatan 90 derajat', () => {
    expect(steps([[2, 0]], withTransform({ kind: 'Rotasi', angle: 30 }))).toEqual([]);
  });
});