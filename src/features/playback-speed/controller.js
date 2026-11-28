// The playback speed: what it is, changing it, and the audio engine that plays
// the sound at it. With "Instant speed change" on, every video plays through
// the speed pipeline (1x included) and a change applies in place, from the next
// fragment appended (vendor/playback-speed/mse-hook.js switchSpeed): no reload.
// Otherwise, or when the live switch cannot, a change reloads the video
// (loadVideoById at the current position), since the engine decides a
// MediaSource's speed when YouTube creates its buffers. Rapid changes within
// RELOAD_DELAY_MS are one reload.
import { AudioEngine } from '../../vendor/playback-speed/audio-engine.js';
import { isSupportedSpeed, SUPPORTED_SPEEDS } from '../../vendor/playback-speed/timemap.js';
import { configRead } from '../../core/config.js';
import { setQualityCappedBySpeed } from '../../core/speed-cap.js';
import { PLAYER_STATE } from '../../core/player-state.js';
import { log } from './log.js';

// How long a burst of changes settles before the one reload.
const RELOAD_DELAY_MS = 800;
// Above this speed the video plays at 1080p at most: a TV cannot decode 2160p
// fast enough (at 1.5x it dropped 85% of the frames and reached 1.43x).
export const CAP_ABOVE = 1.25;
// After a reload, how often and how long to wait for the video to play again.
const RESTORE_POLL_MS = 250;
const RESTORE_TRIES = 40;
// When the menu's own value is brought in line after a reload.
const MENU_SYNC_MS = 2500;
// The qualities above 1080p, which the cap brings down.
const ABOVE_1080 = ['highres', 'hd4320', 'hd2880', 'hd2160', 'hd1440'];
// Audio scheduled ahead on the AudioContext: opening the player controls can
// block the page for up to ~1 s, which a shorter queue does not survive.
const AUDIO_LEAD_S = 1.6;
// Web Audio does not wait for the TV's picture processing the way the native
// audio does: the sound is moved by this many ms (negative = earlier).
const DEFAULT_AUDIO_OFFSET_MS = -230;

/**
 * On webOS 25 loadVideoById(id, at) starts up to ~25 s before `at`, even at
 * 1x: once the reloaded video plays it is sent back to `at`. When `capped()`
 * the 1080p cap is set again then too: the reload drops it, and YouTube then
 * falls to 480p on a 60 fps video (the frames a 60 Hz screen cannot show
 * count as dropped).
 */
function restorePosition(player, at, capped) {
  let tries = RESTORE_TRIES;
  const timer = setInterval(() => {
    let state;
    let now;
    try {
      state = player.getPlayerState();
      now = player.getCurrentTime();
    } catch {
      state = null;
    }
    if (state === PLAYER_STATE.PLAYING) {
      if (Math.abs(now - at) > 2) player.seekTo(at, true);
      if (capped()) player.setPlaybackQualityRange('hd1080', 'hd1080');
      clearInterval(timer);
    } else if (--tries <= 0 || state === null) {
      clearInterval(timer);
    }
  }, RESTORE_POLL_MS);
}

/**
 * The audio engines, one at a time: `create({ speed, element })` starts one
 * for a new MediaSource at `speed`, playing along with `element` (its volume
 * and mute followed), and stops the previous one; `release()` stops it.
 * `onError` is the engine's: a video it cannot play.
 */
function createAudioSinks(onError, getExtraDelayMs) {
  let active = null;

  /** Stops the engine of the previous MediaSource, if one is playing. */
  const release = () => {
    if (!active) return;
    active.engine.destroy();
    if (active.element) active.element.removeEventListener('volumechange', active.listener);
    active = null;
  };

  /** A new engine for a MediaSource at `speed`, following `element`'s volume. */
  const create = ({ speed, element, speedAt = null, contentAhead = null, genLimit = null }) => {
    release();
    const engine = new AudioEngine({
      win: window,
      speed,
      onError,
      speedAt,
      contentAhead,
      genLimit,
      getExtraDelayMs,
      leadS: AUDIO_LEAD_S
    });
    if (element) {
      engine.attachVideo(element);
      engine.setVolume(element.volume, element.muted);
      /** Follows the <video>'s volume and mute. */
      const listener = () => engine.setVolume(element.volume, element.muted);
      element.addEventListener('volumechange', listener);
      active = { engine, element, listener };
    } else {
      active = { engine, element: null, listener: null };
    }
    return engine;
  };

  /** The engine playing, or null. */
  const current = () => (active ? active.engine : null);

  return { create, release, current };
}

/**
 * The controller: `getPlayer()` is YouTube's player element (or null),
 * `notify(text)` shows a toast, `isOn()` whether the setting is on, and
 * `isSupported()` whether this TV can (WebCodecs' AudioDecoder).
 */
export function createSpeedController({ getPlayer, notify, isOn, isSupported }) {
  let currentSpeed = 1;
  let pending = null;
  let lastReloadAt = 0;
  // Set by index.js: changes the speed of the playing MediaSource in place.
  let liveSwitch = null;
  // A video whose audio the engine could not play: native audio, reloads.
  let forceNativeId = null;
  /** The A/V offset in ms from the settings (positive = later audio). */
  const audioOffsetMs = () => {
    const v = Number(configRead('speedAudioOffsetMs'));
    return Number.isFinite(v) ? v : DEFAULT_AUDIO_OFFSET_MS;
  };
  // The engine's errors go to onError (a function declaration, hoisted).
  const sinks = createAudioSinks(onError, audioOffsetMs);

  /** The speed in effect: 1 while the setting is off or the TV cannot. */
  const getSpeed = () => (isOn() && isSupported() ? currentSpeed : 1);

  /** The id of the video playing, or null. */
  function videoId() {
    try {
      const p = getPlayer();
      const d = p && p.getVideoData && p.getVideoData();
      return d && d.video_id ? d.video_id : null;
    } catch {
      return null;
    }
  }

  /** Whether new MediaSources go through the speed pipeline even at 1x (live sessions). */
  function useLive() {
    if (!isOn() || !isSupported() || !configRead('instantSpeedChange')) return false;
    return !forceNativeId || forceNativeId !== videoId();
  }

  /** index.js hands over the hook's in-place switch: true when it took the change. */
  function setLiveSwitch(fn) {
    liveSwitch = fn;
  }

  /**
   * The quality range for `speed` coming from `fromSpeed`: 1080p above CAP_ABOVE.
   * A live change (`live`) touches the quality only when it must: YouTube
   * rebuilds the media for a new quality (a reload, seen on webOS 26), so the
   * cap is set only over a video above 1080p, and lifted on the next video
   * rather than now.
   */
  function applyQualityFor(player, speed, fromSpeed, live = false) {
    if (live) {
      let quality = '';
      try {
        quality = player.getPlaybackQuality();
      } catch {
        // No quality known: leave it.
      }
      if (speed > CAP_ABOVE && ABOVE_1080.indexOf(quality) !== -1) {
        player.setPlaybackQualityRange('hd1080', 'hd1080');
      }
      return;
    }
    if (speed > CAP_ABOVE) {
      player.setPlaybackQualityRange('hd1080', 'hd1080');
    } else if (fromSpeed > CAP_ABOVE) {
      const quality = configRead('forceHighResVideo') ? 'highres' : 'auto';
      player.setPlaybackQualityRange(quality, quality);
    }
  }

  /** YouTube's own menu shows what the player was told: keep it in line. */
  function syncMenuRate(player, delay) {
    const setRate = player && player.__ytafOriginalSetPlaybackRate;
    if (!setRate || typeof player.getPlaybackRate !== 'function') return;
    setTimeout(() => {
      try {
        if (player.getPlaybackRate() !== currentSpeed) setRate.call(player, currentSpeed);
      } catch {
        // The menu shows a stale value; playback is not affected.
      }
    }, delay);
  }

  /** Records a new speed, and whether it holds the video at 1080p (core/speed-cap.js). */
  function setCurrent(speed) {
    currentSpeed = speed;
    setQualityCappedBySpeed(speed > CAP_ABOVE);
  }

  /** The player's position in seconds, 0 when it cannot say. */
  function position(player) {
    try {
      return player.getCurrentTime();
    } catch {
      return 0;
    }
  }

  /** Reloads the video at the new speed, unless the burst came back to where it started. */
  function applyReload({ position: at, fromSpeed, force }) {
    // Back where the burst started: the MediaSource playing is already right
    // (unless it must be rebuilt anyway: native audio after an engine error).
    if (currentSpeed === fromSpeed && !force) return;
    // The previous engine goes now, or it plays on while the new one starts.
    sinks.release();
    const player = getPlayer();
    if (!player) return;
    applyQualityFor(player, currentSpeed, fromSpeed);
    const videoData = player.getVideoData && player.getVideoData();
    if (!videoData || !videoData.video_id) return;
    lastReloadAt = Date.now();
    log.info(`Reloading at ${currentSpeed}x from ${at.toFixed(1)} s`);
    player.loadVideoById(videoData.video_id, at);
    restorePosition(player, at, () => currentSpeed > CAP_ABOVE);
    syncMenuRate(player, MENU_SYNC_MS);
  }

  /** Reloads RELOAD_DELAY_MS from now (at once with `immediate`), keeping the burst's start. */
  function scheduleReload(fromSpeed, immediate, force = false) {
    const player = getPlayer();
    if (!player) return;
    if (pending) clearTimeout(pending.timer);
    else pending = { position: position(player), fromSpeed, timer: null, force: false };
    if (force) pending.force = true;
    if (immediate) {
      const p = pending;
      pending = null;
      applyReload(p);
      return;
    }
    pending.timer = setTimeout(() => {
      const p = pending;
      pending = null;
      applyReload(p);
    }, RELOAD_DELAY_MS);
  }

  /**
   * Plays at `speed` (one of SUPPORTED_SPEEDS): says so, and reloads (at once
   * with `immediate`, for a pick from YouTube's menu). Says why not when the
   * setting is off or the TV cannot.
   */
  function setSpeed(speed, { immediate = false } = {}) {
    if (speed === currentSpeed || !isSupportedSpeed(speed)) return;
    if (!isOn()) {
      notify('Turn on Playback Speed in the settings first (UI Tweaks)');
      return;
    }
    if (!isSupported()) {
      notify('Playback speed is not supported on this TV');
      return;
    }
    const previousSpeed = currentSpeed;
    // Live session: the playing MediaSource changes speed from its next
    // fragment, so no reload and no debounce (each press only moves the target).
    if (!pending && liveSwitch && liveSwitch(speed)) {
      setCurrent(speed);
      const player = getPlayer();
      if (player) {
        applyQualityFor(player, speed, previousSpeed, true);
        syncMenuRate(player, 0);
      }
      notify(`Playback speed ${speed}x`);
      return;
    }
    setCurrent(speed);
    notify(`Playback speed ${speed}x`);
    scheduleReload(pending ? pending.fromSpeed : previousSpeed, immediate);
  }

  /** One step up (dir >= 0) or down the speeds, stopping at the ends. */
  function step(dir) {
    let idx = SUPPORTED_SPEEDS.indexOf(currentSpeed);
    if (idx === -1) idx = SUPPORTED_SPEEDS.indexOf(1);
    const next = Math.min(SUPPORTED_SPEEDS.length - 1, Math.max(0, idx + (dir >= 0 ? 1 : -1)));
    setSpeed(SUPPORTED_SPEEDS[next]);
  }

  /** Back to 1x. */
  function reset() {
    setSpeed(1);
  }

  /** The setting was turned off: back to 1x at once, not on the next video. */
  function stop() {
    if (currentSpeed === 1) return;
    const previousSpeed = currentSpeed;
    setCurrent(1);
    scheduleReload(pending ? pending.fromSpeed : previousSpeed, true);
  }

  /** The engine cannot play this video (an audio codec WebCodecs lacks): back to 1x. */
  function onError(e) {
    log.warn('Speed engine error:', e && e.message);
    const id = videoId();
    if (sinks.current() && id && forceNativeId !== id && useLive()) {
      // A live session plays its sound through the engine even at 1x: reload
      // this video with the native audio, at 1x.
      forceNativeId = id;
      const previousSpeed = currentSpeed;
      setCurrent(1);
      if (previousSpeed !== 1) notify('Playback speed is not available for this video');
      scheduleReload(pending ? pending.fromSpeed : previousSpeed, true, true);
      return;
    }
    if (currentSpeed === 1) return;
    const previousSpeed = currentSpeed;
    setCurrent(1);
    notify('Playback speed is not available for this video');
    scheduleReload(pending ? pending.fromSpeed : previousSpeed);
  }

  return {
    getSpeed,
    setSpeed,
    step,
    reset,
    stop,
    onError,
    useLive,
    setLiveSwitch,
    /** Applies a new audio offset to the playing audio at once. */
    resyncAudio: () => {
      const engine = sinks.current();
      if (engine && typeof engine.resync === 'function') engine.resync();
    },
    createAudioSink: sinks.create,
    releaseAudioSink: sinks.release,
    activeEngine: sinks.current,
    /** When the last speed change reloaded the video (Date.now()), 0 before any. */
    lastReloadAt: () => lastReloadAt
  };
}
