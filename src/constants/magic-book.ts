import type { BookClip, BookClipName } from '~/types/magic-book';

const BOOK_DIR = '/assets/book';

/** One frame of a sheet, in source pixels. */
export const BOOK_FRAME_WIDTH_PX = 732;
export const BOOK_FRAME_HEIGHT_PX = 492;

const TURN_SHEET = `${BOOK_DIR}/indigolay-book-turn-sheet.webp`;

/** Built by `scripts/build-book-spritesheets.py`; the grid here must match it. */
export const BOOK_CLIPS: Record<BookClipName, BookClip> = {
  open: { sheet: `${BOOK_DIR}/indigolay-book-open-sheet.webp`, frameCount: 15, cols: 5, durationMs: 900 },
  turn: { sheet: TURN_SHEET, frameCount: 15, cols: 5, durationMs: 650 },
  /** Quick page turns in a row, as if finding a chapter again. The sheet loops cleanly. */
  riffle: { sheet: TURN_SHEET, frameCount: 15, cols: 5, durationMs: 200, passes: 4 },
};

/** The open book at full size, shown while nothing moves so text sits on sharp art. */
export const BOOK_OPEN_IMAGE = `${BOOK_DIR}/indigolay-book-open.webp`;
export const BOOK_LIBRARY_IMAGE = `${BOOK_DIR}/indigolay-book-library.webp`;
export const BOOK_MAP_IMAGE = `${BOOK_DIR}/indigolay-book-map.webp`;

/** Every book asset, for the preloader. */
export const BOOK_IMAGES: readonly string[] = [
  BOOK_CLIPS.open.sheet,
  TURN_SHEET,
  BOOK_OPEN_IMAGE,
  BOOK_LIBRARY_IMAGE,
  BOOK_MAP_IMAGE,
];
