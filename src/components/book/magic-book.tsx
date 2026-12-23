import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { cn } from '~/lib/utils';
import { getCachedImage, isImageReady } from '~/lib/image-cache';
import { getBookClipFrame, getBookClipLength, getBookFrameOrigin } from '~/lib/magic-book';
import { isReducedMotion } from '~/lib/reduced-motion';
import { BOOK_CLIPS, BOOK_FRAME_HEIGHT_PX, BOOK_FRAME_WIDTH_PX, BOOK_OPEN_IMAGE } from '~/constants/magic-book';
import { BOOK_CLIP_SOUNDS } from '~/constants/audio';
import type { BookClipSoundKey } from '~/constants/audio';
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

    // One movement sound per run; its own delay times it against the clip's frames.
    const soundKey: BookClipSoundKey = isReversed ? `${playback.clip}Reversed` : playback.clip;
    const soundSpec = BOOK_CLIP_SOUNDS[soundKey];

    function playClipSound() {
      if (!soundSpec) return;
      soundService.playSound(
        soundSpec.sound,
        soundSpec.volume,
        soundSpec.volumeVariance ?? 0,
        soundSpec.speedVariance ?? 0,
        soundSpec.speed ?? 1,
      );
    }

    // Without a sheet to draw there is nothing to wait for: go straight to the end.
    const isReady = isImageReady(sheet);
    if (!isReady || isReducedMotion()) {
      playClipSound();
      if (isReady) draw(lengthMs);
      onPlaybackEndRef.current();
      return;
    }

    const startMs = performance.now() + delayMs;
    const soundTimeoutId = soundSpec ? window.setTimeout(playClipSound, delayMs + (soundSpec.delayMs ?? 0)) : undefined;
    let rafId = 0;

    function tick(nowMs: number) {
      const elapsedMs = nowMs - startMs;
      draw(elapsedMs);
      if (elapsedMs >= lengthMs) {
        onPlaybackEndRef.current();
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    draw(-1);
    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(soundTimeoutId);
    };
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
