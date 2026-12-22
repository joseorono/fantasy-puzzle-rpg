import type { BookClip, BookClipName } from '~/types/magic-book';

const BOOK_DIR = '/assets/book';

/** One frame of a sheet, in source pixels. */
export const BOOK_FRAME_WIDTH_PX = 732;
export const BOOK_FRAME_HEIGHT_PX = 492;

/** Built by `scripts/build-book-spritesheets.py`; the grid here must match it. */
export const BOOK_CLIPS: Record<BookClipName, BookClip> = {
  open: { sheet: `${BOOK_DIR}/indigolay-book-open-sheet.webp`, frameCount: 15, cols: 5, durationMs: 900 },
  turn: { sheet: `${BOOK_DIR}/indigolay-book-turn-sheet.webp`, frameCount: 15, cols: 5, durationMs: 650 },
};

/** The open book at full size, shown while nothing moves so text sits on sharp art. */
export const BOOK_OPEN_IMAGE = `${BOOK_DIR}/indigolay-book-open.webp`;
export const BOOK_LIBRARY_IMAGE = `${BOOK_DIR}/indigolay-book-library.webp`;
export const BOOK_MAP_IMAGE = `${BOOK_DIR}/indigolay-book-map.webp`;

/** Every book asset, for the preloader. */
export const BOOK_IMAGES: readonly string[] = [
  ...Object.values(BOOK_CLIPS).map((clip) => clip.sheet),
  BOOK_OPEN_IMAGE,
  BOOK_LIBRARY_IMAGE,
  BOOK_MAP_IMAGE,
];
