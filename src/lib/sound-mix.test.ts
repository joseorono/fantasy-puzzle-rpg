import { describe, expect, it } from 'vitest';
import { getStackedVolume } from './sound-mix';

describe('getStackedVolume', () => {
  it('leaves a single sound at its own volume', () => {
    expect(getStackedVolume(0.2, 1)).toBe(0.2);
  });

  it('lowers each copy as more start together', () => {
    expect(getStackedVolume(0.2, 4)).toBeCloseTo(0.1);
    expect(getStackedVolume(0.2, 2)).toBeCloseTo(0.1414, 4);
  });

  it('never raises the volume when the count is zero', () => {
    expect(getStackedVolume(0.2, 0)).toBe(0.2);
  });
});
