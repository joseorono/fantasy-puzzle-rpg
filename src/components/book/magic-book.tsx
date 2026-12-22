import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { cn } from '~/lib/utils';
import { getCachedImage, isImageReady } from '~/lib/image-cache';
import { getBookClipFrame, getBookClipLength, getBookFrameOrigin } from '~/lib/magic-book';
import { isReducedMotion } from '~/lib/reduced-motion';
import { BOOK_CLIPS, BOOK_FRAME_HEIGHT_PX, BOOK_FRAME_WIDTH_PX, BOOK_OPEN_IMAGE } from '~/constants/magic-book';
import { BOOK_MOVE_SOUND, BOOK_MOVE_SOUND_VOLUME } from '~/constants/audio';
import { soundService } from '~/services/sound-service';
import type { BookPlayback } from '~/types/magic-book';

interface MagicBookProps {
  /** The run to play; it stays on its last frame. `null` shows the open book, at rest. */
  playback: BookPlayback | null;
  /** Fired when a run reaches its last frame. May fire more than once for the same run. */
  onPlaybackEnd: () => void;
  className?: string;
  /** Page content, laid over the book. Size it in `cqw` so it scales with the book. */
  children?: ReactNode;
}

/** The Game Master's book: opens, closes and turns pages, with its content laid on top. */
export function MagicBook({ playback, onPlaybackEnd, className, children }: MagicBookProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onPlaybackEndRef = useRef(onPlaybackEnd);
  onPlaybackEndRef.current = onPlaybackEnd;

  // Layout effect: the first frame has to be drawn before the resting image is taken away.
  useLayoutEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!playback || !ctx) return;

    const { isReversed, delayMs = 0 } = playback;
    const clip = BOOK_CLIPS[playback.clip];
    const lengthMs = getBookClipLength(clip);
    const sheet = getCachedImage(clip.sheet);

    let drawnFrame = -1;
    function draw(elapsedMs: number) {
      const frame = getBookClipFrame(elapsedMs, clip, isReversed);
      if (frame === drawnFrame || !ctx) return;
      drawnFrame = frame;
      const { x, y } = getBookFrameOrigin(frame, clip);
      ctx.clearRect(0, 0, BOOK_FRAME_WIDTH_PX, BOOK_FRAME_HEIGHT_PX);
      ctx.drawImage(
        sheet,
        x,
        y,
        BOOK_FRAME_WIDTH_PX,
        BOOK_FRAME_HEIGHT_PX,
        0,
        0,
        BOOK_FRAME_WIDTH_PX,
        BOOK_FRAME_HEIGHT_PX,
      );
    }

    // Without a sheet to draw there is nothing to wait for: go straight to the end.
    const isReady = isImageReady(sheet);
    if (!isReady || isReducedMotion()) {
      if (isReady) draw(lengthMs);
      onPlaybackEndRef.current();
      return;
    }

    const startMs = performance.now() + delayMs;
    let soundedPasses = 0;
    let rafId = 0;

    function tick(nowMs: number) {
      const elapsedMs = nowMs - startMs;
      if (elapsedMs >= soundedPasses * clip.durationMs && elapsedMs < lengthMs) {
        soundedPasses = Math.floor(elapsedMs / clip.durationMs) + 1;
        if (BOOK_MOVE_SOUND) soundService.playSound(BOOK_MOVE_SOUND, BOOK_MOVE_SOUND_VOLUME, 0.05, 0.05);
      }
      draw(elapsedMs);
      if (elapsedMs >= lengthMs) {
        onPlaybackEndRef.current();
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    draw(-1);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playback]);

  return (
    <div className={cn('magic-book', className)}>
      <canvas
        ref={canvasRef}
        width={BOOK_FRAME_WIDTH_PX}
        height={BOOK_FRAME_HEIGHT_PX}
        className="magic-book__art indigolay-art"
        aria-hidden
      />
      {playback === null && <img src={BOOK_OPEN_IMAGE} alt="" className="magic-book__art" draggable={false} />}
      {children}
    </div>
  );
}
