// [ytaf] Stands in for the PR's legacy-decoder.js: this build reaches the
// engine only where WebCodecs exists (webOS 23 and newer, see
// features/playback-speed/index.js playbackSpeedSupported), so the
// decodeAudioData fallback for webOS 6 is left out (~10 KiB of bundle).

/** The WebCodecs classes the audio engine uses: the native ones. */
export function getAudioCodecs(win) {
  return {
    AudioDecoder: win.AudioDecoder,
    EncodedAudioChunk: win.EncodedAudioChunk,
    legacy: false
  };
}
