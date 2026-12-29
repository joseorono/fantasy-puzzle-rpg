/* this is carl's domain */
import { sound, type IMediaInstance, type PlayOptions } from '@pixi/sound';
import { betweenZeroAndOne, getRandomlyVariedValue } from '~/lib/math';
import { SoundNames } from '~/constants/audio';
import { soundFiles, type SequenceSoundStep } from '~/constants/audio';
import { AUDIO_DEFAULTS, AUDIO_STORAGE_KEYS } from '~/constants/storage-keys';
import { readPersistedValue, writePersistedValue } from '~/lib/storage';
import { mutedSchema, volumePercentSchema, type AudioSettings, type SoundClip } from '~/types/audio-types';

interface MusicPlayOptions {
  fadeIn?: boolean;
  /** Duration of fade-in in milliseconds. Defaults to 1000. */
  fadeInDurationMs?: number;
  /** Where in the track to start, in seconds. Later loops still play the whole track. Defaults to 0. */
  startSeconds?: number;
}

interface MusicRotationOptions {
  /** Silence between tunes, in milliseconds — the bard catching their breath. */
  gapMinMs?: number;
  gapMaxMs?: number;
}

interface MusicRotationState {
  timeoutId: ReturnType<typeof setTimeout> | null;
  lastAlias: SoundNames | null;
}

class SoundService {
  private static instance: SoundService;

  // We should probably expose the pixi sound object to the rest of the app as an attribute of this class
  // In JavaScript, objects and arrays are passed by reference, so this will not create a new object
  public static soundApi = sound;

  public audioLoaded: boolean = false;
  public isPreloading: boolean = false;
  public globalVolume: number = 1; //between 0 and 1;
  public musicVolume: number = 1; //between 0 and 1;
  public sfxVolume: number = 1; //between 0 and 1;

  private activeMusicInstances = new Map<SoundNames, { mediaInstance: { volume: number }; baseVolume: number }>();
  /**
   * Generation counter per music alias. `stopMusic` bumps it, so a `sound.play` promise that
   * resolves *after* the stop (still decoding when navigation happens) kills its instance
   * instead of leaking a loop nothing can silence.
   */
  private musicGenerations = new Map<SoundNames, number>();
  /**
   * The single active music rotation, if any. Compared by identity: `stopMusicRotation`
   * nulls the slot, so end-of-tune callbacks and pending timeouts belonging to a dead
   * rotation know not to schedule anything else. One rotation at a time is enough —
   * only one location scene is ever on screen.
   */
  private musicRotation: MusicRotationState | null = null;
  private preloadPromise: Promise<boolean> | null = null;

  constructor() {
    if (!SoundService.instance) {
      console.log('created new instance of sound service');
      this.globalVolume = 1;
      this.musicVolume = 1;
      this.sfxVolume = 1;
      this.audioLoaded = false;
      this.isPreloading = false;
      this.initVolumeFromStorage();
      SoundService.instance = this;
    }
    return SoundService.instance;
  }

  /**
   * Reads persisted audio settings from localStorage (written by Jotai atomWithStorage)
   * and applies them so the SoundService starts with the user's saved preferences.
   */
  private initVolumeFromStorage() {
    const settings: AudioSettings = {
      masterVolume: readPersistedValue(
        AUDIO_STORAGE_KEYS.masterVolume,
        volumePercentSchema,
        AUDIO_DEFAULTS.masterVolume,
      ),
      musicVolume: readPersistedValue(AUDIO_STORAGE_KEYS.musicVolume, volumePercentSchema, AUDIO_DEFAULTS.musicVolume),
      sfxVolume: readPersistedValue(AUDIO_STORAGE_KEYS.sfxVolume, volumePercentSchema, AUDIO_DEFAULTS.sfxVolume),
      muted: readPersistedValue(AUDIO_STORAGE_KEYS.muted, mutedSchema, AUDIO_DEFAULTS.muted),
    };

    this.globalVolume = betweenZeroAndOne(settings.masterVolume / 100, 'master');
    this.musicVolume = betweenZeroAndOne(settings.musicVolume / 100, 'music');
    this.sfxVolume = betweenZeroAndOne(settings.sfxVolume / 100, 'sfx');
    this.setMuted(settings.muted);
  }

  shouldPreload(): boolean {
    return !this.audioLoaded && !this.isPreloading;
  }

  isMuted(): boolean {
    return sound.context.muted;
  }

  /**
   * Loads every entry in `soundFiles`. Re-entrant: resolves immediately once loaded and
   * shares the in-flight promise while loading. The pixi `loaded` callback fires once per
   * file, so completions are counted before the batch is reported as loaded.
   *
   * Pixi's library outlives this service on a hot reload, so sounds it already holds are kept:
   * adding one again would leave its playing tracks out of `stopMusic`'s reach.
   */
  preloadAudios(): Promise<boolean> {
    if (this.audioLoaded) return Promise.resolve(true);
    if (this.preloadPromise) return this.preloadPromise;

    this.preloadPromise = new Promise<boolean>((resolve, reject) => {
      const soundsList: Record<string, string> = {};
      for (const [alias, path] of Object.entries(soundFiles)) {
        if (sound.exists(alias, false)) {
          if (sound.find(alias).isPlayable) continue;
          sound.remove(alias);
        }
        soundsList[alias] = path;
      }
      const total = Object.keys(soundsList).length;
      let settledCount = 0;
      let firstError: Error | null = null;

      const finish = () => {
        this.isPreloading = false;
        // Applied even after an error: the game still opens when a sound fails to load.
        sound.context.volume = this.globalVolume;
        if (firstError) {
          this.preloadPromise = null;
          reject(firstError);
          return;
        }
        this.audioLoaded = true;
        console.log('sound service loaded successfully');
        resolve(true);
      };

      if (total === 0) {
        finish();
        return;
      }

      try {
        this.isPreloading = true;
        sound.add(soundsList, {
          preload: true,
          loaded: (err) => {
            if (err && !firstError) {
              firstError = err;
              console.error('error loading sound ==> ', err);
            }
            settledCount++;
            if (settledCount === total) finish();
          },
        });
      } catch (error) {
        console.error('error loading sound service ==> ', error);
        this.isPreloading = false;
        this.preloadPromise = null;
        reject(error instanceof Error ? error : new Error(String(error)));
      }
    });

    return this.preloadPromise;
  }

  /** Resumes a context suspended by the browser's autoplay policy, without overriding an intentional pause. */
  private ensureContextRunning() {
    const ctx = sound.context;
    if (!ctx.paused && ctx.audioContext.state === 'suspended') {
      void ctx.audioContext.resume();
    }
  }

  /**
   * Plays `alias` and hands the instance to `onStart`, right away or once the sound is decoded.
   * Pixi stays silent about unknown aliases, so those are reported here.
   */
  private play(alias: SoundNames, options: PlayOptions, onStart?: (instance: IMediaInstance) => void) {
    if (!sound.exists(alias, false)) {
      console.warn(`Sound "${alias}" is not registered`);
      return;
    }

    const instance = sound.play(alias, options);
    if (instance instanceof Promise) {
      instance.then(onStart).catch((error) => console.warn(`Sound "${alias}" could not be played`, error));
      return;
    }
    onStart?.(instance);
  }

  /** Plays a one-shot. Pass `clip` to play only part of the recording. */
  playSound(
    alias: SoundNames,
    volume: number = 1,
    volVariance: number = 0,
    spdVariance: number = 0,
    baseSpeed: number = 1,
    clip?: SoundClip,
  ) {
    volume = betweenZeroAndOne(volume, 'volume');
    volVariance = betweenZeroAndOne(volVariance, 'volVariance');
    spdVariance = betweenZeroAndOne(spdVariance, 'spdVariance');

    this.ensureContextRunning();
    const gain = volume * this.sfxVolume;
    this.play(alias, {
      // Variance is a share of the gain, so quiet sounds don't swing more than loud ones.
      volume: getRandomlyVariedValue(gain, gain * volVariance),
      speed: getRandomlyVariedValue(baseSpeed, spdVariance),
      start: clip?.startSeconds,
      end: clip?.endSeconds,
    });
  }

  async asyncPlaySound(alias: SoundNames, volume: number = 1, volVariance: number = 0, spdVariance: number = 0) {
    this.playSound(alias, volume, volVariance, spdVariance);
  }

  /**
   * Plays a list of sound steps in order: the first step fires immediately and each later
   * step fires `delayMs` after the previous one. Steps are independent one-shots resolved
   * exactly like `playSound` — nothing waits for a step's tail to finish, so tight delays
   * overlap by design (flurries, tick trains).
   */
  playSoundSequence(steps: SequenceSoundStep[]) {
    let elapsedMs = 0;
    for (const step of steps) {
      elapsedMs += step.delayMs ?? 0;
      const play = () =>
        this.playSound(
          step.sound,
          step.volume ?? 1,
          step.volumeVariance ?? 0,
          step.speedVariance ?? 0,
          step.speed ?? 1,
        );
      if (elapsedMs === 0) {
        play();
      } else {
        setTimeout(play, elapsedMs);
      }
    }
  }

  startMusic(alias: SoundNames, volume: number = 1, options?: MusicPlayOptions) {
    volume = betweenZeroAndOne(volume, 'volume');

    // Never stack the same track twice: a strict-mode remount or a quick exit-and-return
    // would otherwise layer two loops of the same music into an echo.
    this.stopMusic(alias);

    const fadeIn = options?.fadeIn ?? false;
    const fadeInDurationMs = options?.fadeInDurationMs ?? 1000;
    const start = options?.startSeconds ?? 0;
    const adjustedVolume = volume * this.musicVolume;
    const generation = this.musicGenerations.get(alias) ?? 0;

    const trackInstance = (mediaInstance: IMediaInstance) => {
      if (this.musicGenerations.get(alias) !== generation) {
        // A stopMusic landed while this instance was still decoding — kill it before it sounds.
        mediaInstance.stop();
        return;
      }
      this.activeMusicInstances.set(alias, { mediaInstance, baseVolume: volume });
    };

    if (!fadeIn) {
      this.play(alias, { volume: adjustedVolume, loop: true, start }, trackInstance);
      return;
    }

    const applyFade = (mediaInstance: IMediaInstance) => {
      trackInstance(mediaInstance);
      const stepIntervalMs = 50;
      const steps = Math.max(1, fadeInDurationMs / stepIntervalMs);
      const volumeStep = adjustedVolume / steps;
      let currentStep = 0;

      const intervalId = setInterval(() => {
        // EXPERIMENTAL: Pixi reuses stopped instances, so a fade outliving its track would change another sound.
        if (this.musicGenerations.get(alias) !== generation) {
          clearInterval(intervalId);
          return;
        }
        currentStep++;
        mediaInstance.volume = Math.min(adjustedVolume, volumeStep * currentStep);

        if (currentStep >= steps) {
          mediaInstance.volume = adjustedVolume;
          clearInterval(intervalId);
        }
      }, stepIntervalMs);
    };

    this.play(alias, { volume: 0, loop: true, start }, applyFade);
  }

  stopMusic(alias: SoundNames) {
    this.musicGenerations.set(alias, (this.musicGenerations.get(alias) ?? 0) + 1);
    sound.stop(alias);
    this.activeMusicInstances.delete(alias);
  }

  /**
   * Plays tunes from `aliases` one at a time in random order (never the same tune twice in
   * a row when the pool has more than one), with a walla-length silence between them — for
   * music that can't loop seamlessly but works as a repertoire. Each tune plays once at the
   * music channel's volume and registers in `activeMusicInstances` while sounding, so the
   * music slider keeps governing it live.
   */
  startMusicRotation(aliases: readonly SoundNames[], volume: number = 1, options?: MusicRotationOptions) {
    volume = betweenZeroAndOne(volume, 'volume');
    this.stopMusicRotation();
    if (aliases.length === 0) return;

    const state: MusicRotationState = { timeoutId: null, lastAlias: null };
    this.musicRotation = state;

    const playNext = () => {
      if (this.musicRotation !== state) return;
      const pool = aliases.length > 1 ? aliases.filter((alias) => alias !== state.lastAlias) : aliases;
      const alias = pool[Math.floor(Math.random() * pool.length)];
      state.lastAlias = alias;
      const adjustedVolume = volume * this.musicVolume;

      const tuneOptions: PlayOptions = {
        volume: adjustedVolume,
        complete: () => {
          this.activeMusicInstances.delete(alias);
          if (this.musicRotation !== state) return;
          const gapMinMs = options?.gapMinMs ?? 2000;
          const gapMaxMs = options?.gapMaxMs ?? gapMinMs;
          const gapMs = gapMinMs + Math.random() * Math.max(0, gapMaxMs - gapMinMs);
          state.timeoutId = setTimeout(playNext, gapMs);
        },
      };

      // The tune can still be decoding when the rotation dies — kill it before it sounds,
      // mirroring the generation guard in startMusic.
      const trackInstance = (mediaInstance: IMediaInstance) => {
        if (this.musicRotation !== state || state.lastAlias !== alias) {
          mediaInstance.stop();
          return;
        }
        this.activeMusicInstances.set(alias, { mediaInstance, baseVolume: volume });
      };
      this.play(alias, tuneOptions, trackInstance);
    };

    playNext();
  }

  stopMusicRotation() {
    const state = this.musicRotation;
    this.musicRotation = null;
    if (!state) return;
    if (state.timeoutId !== null) clearTimeout(state.timeoutId);
    if (state.lastAlias !== null) {
      sound.stop(state.lastAlias);
      this.activeMusicInstances.delete(state.lastAlias);
    }
  }

  setGlobalVolume(volume: number) {
    volume = betweenZeroAndOne(volume, 'volume');
    this.globalVolume = volume;
    sound.volumeAll = volume;
    sound.context.volume = volume;
  }

  setMusicVolume(volume: number) {
    volume = betweenZeroAndOne(volume, 'volume');
    this.musicVolume = volume;
    for (const [, entry] of this.activeMusicInstances) {
      entry.mediaInstance.volume = entry.baseVolume * volume;
    }
  }

  setSfxVolume(volume: number) {
    volume = betweenZeroAndOne(volume, 'volume');
    this.sfxVolume = volume;
  }

  muteAll() {
    this.setMuted(true);
  }

  unmuteAll() {
    this.setMuted(false);
  }

  /** Applies the mute state to the audio context and persists it so it survives a reload. */
  setMuted(muted: boolean) {
    if (muted) {
      sound.muteAll();
    } else {
      sound.unmuteAll();
    }

    writePersistedValue(AUDIO_STORAGE_KEYS.muted, muted);
  }
}

export const soundService = new SoundService();
