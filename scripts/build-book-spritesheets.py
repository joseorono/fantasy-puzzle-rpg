"""
Packs the indigolay-mega magic book animations into spritesheets.

The source pack ships each animation as 30 loose 1464x985 PNGs. Loading those would be 30
requests and ~170 MB decoded per animation, so this tool keeps every other frame, halves the
size, and packs each animation into one grid: 15 frames, 5x3, 732x492 per cell.

Outputs, into public/assets/book:
    indigolay-book-open-sheet.webp   closed -> open (the game plays it backwards to close)
    indigolay-book-turn-sheet.webp   one page turning over the open book
    indigolay-book-open.webp         the open book at full size, shown while nothing moves
    indigolay-book-library.webp      the library desk behind it
    indigolay-book-map.webp          the map drawn on the page

The grid must match BOOK_CLIPS in src/constants/magic-book.ts. The `indigolay-` prefix is
load-bearing: src/styles/utilities.css opts those assets out of `image-rendering: pixelated`.

Usage:
    python scripts/build-book-spritesheets.py
    python scripts/build-book-spritesheets.py --src <pack folder> --out <folder>

Requires Pillow (`pip install -r scripts/requirements.txt`). The source pack lives outside the repo, at
    <OneDrive>/Documents/assets/indigolay-mega/PixelMagicBookUI_PNG_v1.1
which is the default for --src.
"""

import argparse
import os
import sys

from PIL import Image

CELL_WIDTH = 732
CELL_HEIGHT = 492
COLS = 5
FRAME_COUNT = 15
SOURCE_FRAME_COUNT = 30

WEBP_METHOD = 4

OUTPUT_PREFIX = "indigolay-book-"

# `withbook` rather than the loose page frames: those are scaled differently and don't line up
# with the open book.
SHEETS = {
    "open-sheet": "Open_Close",
    "turn-sheet": os.path.join("Page_Turn", "withbook"),
}

STILLS = {
    "open": (os.path.join("Open_Close", "Anim0029.png"), {"quality": 88}),
    "library": (os.path.join("UI Elements", "Background", "Img_BG.png"), {"quality": 88}),
    "map": (os.path.join("Icons", "256", "Tools", "Icon_Tools_Map.png"), {"lossless": True}),
}

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_OUT = os.path.join(REPO_ROOT, "public", "assets", "book")
DEFAULT_SRC = os.path.join(
    os.path.expanduser("~"),
    "OneDrive",
    "Documents",
    "assets",
    "indigolay-mega",
    "PixelMagicBookUI_PNG_v1.1",
)


def fail(message):
    print(f"error: {message}", file=sys.stderr)
    sys.exit(1)


def list_frames(folder):
    """The source frames to keep, evenly spread and always including the first and last."""
    if not os.path.isdir(folder):
        fail(f"not a directory: {folder}")
    names = sorted(name for name in os.listdir(folder) if name.lower().endswith(".png"))
    if len(names) != SOURCE_FRAME_COUNT:
        fail(f"expected {SOURCE_FRAME_COUNT} frames but got {len(names)}: {folder}")
    last = SOURCE_FRAME_COUNT - 1
    return [os.path.join(folder, names[round(i * last / (FRAME_COUNT - 1))]) for i in range(FRAME_COUNT)]


def save_webp(image, out_dir, name, **options):
    path = os.path.join(out_dir, f"{OUTPUT_PREFIX}{name}.webp")
    image.save(path, "WEBP", method=WEBP_METHOD, **options)
    print(f"{os.path.basename(path):<34} {image.width}x{image.height}  {os.path.getsize(path) // 1024} KB")


def build_sheet(folder):
    rows = -(-FRAME_COUNT // COLS)
    sheet = Image.new("RGBA", (COLS * CELL_WIDTH, rows * CELL_HEIGHT), (0, 0, 0, 0))
    for index, path in enumerate(list_frames(folder)):
        with Image.open(path) as frame:
            cell = frame.convert("RGBA").resize((CELL_WIDTH, CELL_HEIGHT), Image.LANCZOS)
        sheet.paste(cell, ((index % COLS) * CELL_WIDTH, (index // COLS) * CELL_HEIGHT))
    return sheet


def main():
    parser = argparse.ArgumentParser(description="Build the magic book spritesheets.")
    parser.add_argument("--src", default=DEFAULT_SRC, help="root of the PixelMagicBookUI pack")
    parser.add_argument("--out", default=DEFAULT_OUT, help="output directory")
    args = parser.parse_args()

    os.makedirs(args.out, exist_ok=True)

    for name, folder in SHEETS.items():
        save_webp(build_sheet(os.path.join(args.src, folder)), args.out, name, quality=85)

    for name, (file, options) in STILLS.items():
        path = os.path.join(args.src, file)
        if not os.path.isfile(path):
            fail(f"missing: {path}")
        with Image.open(path) as image:
            save_webp(image, args.out, name, **options)


if __name__ == "__main__":
    main()
