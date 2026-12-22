import { BOOK_CLIPS, BOOK_FRAME_HEIGHT_PX, BOOK_FRAME_WIDTH_PX } from '~/constants/magic-book';
import { getCachedImage } from '~/lib/image-cache';
import type { BookClip } from '~/types/magic-book';

/**
 * How long a clip takes from start to finish, every pass included.
 *
 * @param clip The clip being played.
 */
export function getBookClipLength(clip: BookClip): number {
  return clip.durationMs * (clip.passes ?? 1);
}

/**
 * Which frame of a clip shows at a given moment. Holds the first frame before the clip starts
 * and the last one after it ends.
 *
 * @param elapsedMs Time since the clip started moving; negative during a start delay.
 * @param clip The clip being played.
 * @param isReversed Play from the last frame back to the first.
 */
export function getBookClipFrame(elapsedMs: number, clip: BookClip, isReversed: boolean): number {
  const lastFrame = clip.frameCount - 1;
  const passElapsedMs = elapsedMs < getBookClipLength(clip) ? elapsedMs % clip.durationMs : clip.durationMs;
  const step = Math.floor((passElapsedMs / clip.durationMs) * clip.frameCount);
  const frame = Math.min(lastFrame, Math.max(0, step));
  return isReversed ? lastFrame - frame : frame;
}

/**
 * Top-left corner of a frame's cell in its sheet, in source pixels.
 *
 * @param frame Zero-based frame index.
 * @param clip The clip the frame belongs to.
 */
export function getBookFrameOrigin(frame: number, clip: BookClip): { x: number; y: number } {
  return {
    x: (frame % clip.cols) * BOOK_FRAME_WIDTH_PX,
    y: Math.floor(frame / clip.cols) * BOOK_FRAME_HEIGHT_PX,
  };
}

/** Decodes the book sheets ahead of time, so the first frame doesn't stutter. */
export function warmUpBookClips(): void {
  for (const clip of Object.values(BOOK_CLIPS)) {
    getCachedImage(clip.sheet)
      .decode()
      .catch(() => {});
  }
}
