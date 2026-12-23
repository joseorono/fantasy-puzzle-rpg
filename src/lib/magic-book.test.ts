import { describe, expect, it } from 'vitest';
import { BOOK_CLIPS } from '~/constants/magic-book';
import { getBookClipFrame, getBookClipLength, getBookFrameOrigin } from './magic-book';

const SHEET_WIDTH_PX = 3660;
const SHEET_HEIGHT_PX = 1476;

describe.each(Object.entries(BOOK_CLIPS))('book clip "%s"', (_name, clip) => {
  const lastFrame = clip.frameCount - 1;
  const lengthMs = getBookClipLength(clip);

  it('runs from the first frame to the last', () => {
    expect(getBookClipFrame(0, clip, false)).toBe(0);
    expect(getBookClipFrame(lengthMs - 1, clip, false)).toBe(lastFrame);
  });

  it('runs backwards when reversed', () => {
    expect(getBookClipFrame(0, clip, true)).toBe(lastFrame);
    expect(getBookClipFrame(lengthMs - 1, clip, true)).toBe(0);
  });

  it('holds its ends before it starts and after it finishes', () => {
    expect(getBookClipFrame(-500, clip, false)).toBe(0);
    expect(getBookClipFrame(lengthMs, clip, false)).toBe(lastFrame);
    expect(getBookClipFrame(lengthMs * 5, clip, false)).toBe(lastFrame);
    expect(getBookClipFrame(-500, clip, true)).toBe(lastFrame);
    expect(getBookClipFrame(lengthMs * 5, clip, true)).toBe(0);
  });

  it('shows every frame once per pass, in order', () => {
    const seen: number[] = [];
    for (let elapsedMs = 0; elapsedMs < lengthMs; elapsedMs++) {
      const frame = getBookClipFrame(elapsedMs, clip, false);
      if (seen.at(-1) !== frame) seen.push(frame);
    }
    const onePass = Array.from({ length: clip.frameCount }, (_, index) => index);
    expect(seen).toEqual(Array.from({ length: clip.passes ?? 1 }, () => onePass).flat());
  });

  it('keeps every cell inside the sheet, with no two frames sharing one', () => {
    const origins = Array.from({ length: clip.frameCount }, (_, frame) => getBookFrameOrigin(frame, clip));
    for (const { x, y } of origins) {
      expect(x + 732).toBeLessThanOrEqual(SHEET_WIDTH_PX);
      expect(y + 492).toBeLessThanOrEqual(SHEET_HEIGHT_PX);
    }
    expect(new Set(origins.map(({ x, y }) => `${x},${y}`)).size).toBe(clip.frameCount);
  });
});
