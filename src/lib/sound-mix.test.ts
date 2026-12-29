import { describe, expect, it } from 'vitest';
import { getComboFade, getStackedVolume } from './sound-mix';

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

describe('getComboFade', () => {
  const fade = { rate: 0.8, floor: 0.5 };

  it("plays the player's own move in full", () => {
    expect(getComboFade(fade, 0)).toBe(1);
    expect(getComboFade(fade, -1)).toBe(1);
  });

  it('fades a little more on each step', () => {
    expect(getComboFade(fade, 1)).toBeCloseTo(0.8);
    expect(getComboFade(fade, 2)).toBeCloseTo(0.64);
    expect(getComboFade(fade, 3)).toBeCloseTo(0.512);
  });

  it('never goes below the floor', () => {
    expect(getComboFade(fade, 4)).toBe(0.5);
    expect(getComboFade(fade, 50)).toBe(0.5);
  });

  it('never fades at a rate of 1', () => {
    expect(getComboFade({ rate: 1, floor: 1 }, 10)).toBe(1);
  });
});
