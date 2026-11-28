# Code map: vendor/playback-speed/

Part of the [code map](../CODEMAP.md), generated from the source by `tools/codemap.mjs`: do not edit it by hand.

Modules: [vendor/playback-speed/audio-codecs.js](#mod-audio-codecs-js), [vendor/playback-speed/audio-engine.js](#mod-audio-engine-js), [vendor/playback-speed/element-shim.js](#mod-element-shim-js), [vendor/playback-speed/isobmff.js](#mod-isobmff-js), [vendor/playback-speed/mse-hook.js](#mod-mse-hook-js), [vendor/playback-speed/timemap.js](#mod-timemap-js), [vendor/playback-speed/webm.js](#mod-webm-js), [vendor/playback-speed/wsola.js](#mod-wsola-js)

<a id="mod-audio-codecs-js"></a>

## vendor/playback-speed/audio-codecs.js

> [ytaf] Stands in for the PR's legacy-decoder.js: this build reaches the engine only where WebCodecs exists (webOS 23 and newer, see features/playback-speed/index.js playbackSpeedSupported), so the decodeAudioData fallback for webOS 6 is left out (~10 KiB of bundle).

13 lines · imported by [vendor/playback-speed/audio-engine.js](#mod-audio-engine-js)

- <a id="fn-audio-codecs-js-getaudiocodecs"></a>`getAudioCodecs(win)` · L7–13 · The WebCodecs classes the audio engine uses: the native ones.

<a id="mod-audio-engine-js"></a>

## vendor/playback-speed/audio-engine.js

740 lines · imports [vendor/playback-speed/wsola.js](#mod-wsola-js), [vendor/playback-speed/audio-codecs.js](#mod-audio-codecs-js) · imported by [features/playback-speed/controller.js](features-playback-speed.md#mod-controller-js)

- <a id="fn-audio-engine-js-audioengine-constructor"></a>`AudioEngine.constructor({ win, speed, leadS = 0.4, chunkS = 0.1, extraDelayMs = 0, getExtraDelayMs = null, onError, createStretcher, speedAt = null, contentAhead = null, genLimit = null })` · L9–120
- <a id="fn-audio-engine-js-audioengine-onpause"></a>`AudioEngine.onPause()` · L96–103
- <a id="fn-audio-engine-js-audioengine-onseeking"></a>`AudioEngine.onSeeking()` · L104–115
- <a id="fn-audio-engine-js-audioengine-onplaying"></a>`AudioEngine.onPlaying()` · L116–119
- <a id="fn-audio-engine-js-audioengine-truncateat"></a>`AudioEngine.truncateAt(c)` · L128–150 · Drops the queued audio from content time c on (stopping the buffer that spans it exactly there) and goes on generating from c.
- <a id="fn-audio-engine-js-audioengine-setspeed"></a>`AudioEngine.setSpeed(speed)` · L156–164 · Plays at a new speed from now on.
- <a id="fn-audio-engine-js-audioengine-attachvideo"></a>`AudioEngine.attachVideo(el)` · L166–173
- <a id="fn-audio-engine-js-audioengine-latencys"></a>`AudioEngine.latencyS()` · L182–194 · Seconds between scheduling audio on the AudioContext and hearing it, minus the user offset.
- <a id="fn-audio-engine-js-audioengine-ahead"></a>`AudioEngine.ahead(c, dt)` · L196–198
- <a id="fn-audio-engine-js-audioengine-setvolume"></a>`AudioEngine.setVolume(v, muted)` · L200–204
- <a id="fn-audio-engine-js-audioengine-configure"></a>`AudioEngine.configure(cfg)` · L206–236
- <a id="fn-audio-engine-js-audioengine-issamecfg"></a>`AudioEngine.isSameCfg(c1, c2)` · L238–258
- <a id="fn-audio-engine-js-audioengine-push"></a>`AudioEngine.push(chunks)` · L260–280
- <a id="fn-audio-engine-js-audioengine-lowerbound"></a>`AudioEngine.lowerBound(ptsUs)` · L283–292 · Index of the first archived chunk with pts >= ptsUs.
- <a id="fn-audio-engine-js-audioengine-discard"></a>`AudioEngine.discard(a, b)` · L294–339
- <a id="fn-audio-engine-js-audioengine-reset"></a>`AudioEngine.reset()` · L341–353
- <a id="fn-audio-engine-js-audioengine-destroy"></a>`AudioEngine.destroy()` · L355–372
- <a id="fn-audio-engine-js-audioengine-reporterror"></a>`AudioEngine.reportError(e)` · L374–380
- <a id="fn-audio-engine-js-audioengine-onaudiodata"></a>`AudioEngine.onAudioData(data)` · L382–400
- <a id="fn-audio-engine-js-audioengine-pumpdecoder"></a>`AudioEngine.pumpDecoder()` · L402–431
- <a id="fn-audio-engine-js-audioengine-resync"></a>`AudioEngine.resync()` · L438–440 · Re-anchors the queued audio at the next tick, e.g.
- <a id="fn-audio-engine-js-audioengine-stopfuture"></a>`AudioEngine.stopFuture()` · L442–452
- <a id="fn-audio-engine-js-audioengine-tick"></a>`AudioEngine.tick()` · L454–644
- <a id="fn-audio-engine-js-audioengine-tick-node-onended"></a>`AudioEngine.tick.node.onended()` · L633–633
- <a id="fn-audio-engine-js-audioengine-prunepcm"></a>`AudioEngine.prunePcm(beforeT)` · L651–664 · Drops decoded audio well behind the playhead.
- <a id="fn-audio-engine-js-audioengine-softcorrect"></a>`AudioEngine.softCorrect(drift)` · L671–699 · Small drift correction that never stops queued audio.
- <a id="fn-audio-engine-js-audioengine-extractpcm"></a>`AudioEngine.extractPcm(startT, duration)` · L701–739

<a id="mod-element-shim-js"></a>

## vendor/playback-speed/element-shim.js

101 lines · imported by [vendor/playback-speed/mse-hook.js](#mod-mse-hook-js)

- <a id="fn-element-shim-js-attachelementshim"></a>`attachElementShim(el, timeMap, { onRateRequest, live = false, beforeSeek = null, targetSpeed = null })` · L1–101
- <a id="fn-element-shim-js-attachelementshim-defineprop"></a>`attachElementShim.defineProp(prop, get, set)` · L12–38
- <a id="fn-element-shim-js-attachelementshim-defineprop-newdesc-set"></a>`attachElementShim.defineProp.newDesc.set(val)` · L32–34
- <a id="fn-element-shim-js-attachelementshim-mapranges"></a>`attachElementShim.mapRanges(ranges)` · L40–44
- <a id="fn-element-shim-js-attachelementshim-mapranges-start"></a>`attachElementShim.mapRanges.start(i)` · L42–42
- <a id="fn-element-shim-js-attachelementshim-mapranges-end"></a>`attachElementShim.mapRanges.end(i)` · L43–43
- <a id="fn-element-shim-js-attachelementshim-detach"></a>`attachElementShim.detach()` · L91–98

<a id="mod-isobmff-js"></a>

## vendor/playback-speed/isobmff.js

> Parses MP4 boxes from a Uint8Array. @param {Uint8Array} u8 @param {number} start @param {number} end @returns {Array&lt;{type: string, start: number, headerSize: number, size: number, end: number, truncated: boolean}>}

458 lines · imported by [vendor/playback-speed/mse-hook.js](#mod-mse-hook-js)

- <a id="fn-isobmff-js-parseboxes"></a>`parseBoxes(u8, start, end)` · L8–64 · Parses MP4 boxes from a Uint8Array.
- <a id="fn-isobmff-js-classifymp4"></a>`classifyMp4(u8)` · L71–78 · Classifies an MP4 file.
- <a id="fn-isobmff-js-dfs"></a>`dfs(u8, start, end, target)` · L80–96
- <a id="fn-isobmff-js-findmdhdtimescale"></a>`findMdhdTimescale(u8)` · L103–116 · Finds mdhd and its timescale.
- <a id="fn-isobmff-js-rewriteinittimescale"></a>`rewriteInitTimescale(u8, speed)` · L123–137 · Rewrites the timescale in the init segment.
- <a id="fn-isobmff-js-readdescr"></a>`readDescr(view, start, end)` · L139–151
- <a id="fn-isobmff-js-opusheadfromdops"></a>`opusHeadFromDOps(d)` · L161–175 · Converts an ISO-BMFF `dOps` payload to the `OpusHead` WebCodecs expects.
- <a id="fn-isobmff-js-parseinitinfo"></a>`parseInitInfo(u8)` · L184–199 · Reads what the fragment demuxer needs from an init segment: the track timescale and the `trex` defaults (YouTube relies on tfhd defaults, but a fragment without them falls back to trex).
- <a id="fn-isobmff-js-audioconfigfrominit"></a>`audioConfigFromInit(u8)` · L205–278 · Extracts audio config from init segment.
- <a id="fn-isobmff-js-demuxfragments"></a>`demuxFragments(u8, { timescale, trex })` · L285–458 · Demuxes media fragments.

<a id="mod-mse-hook-js"></a>

## vendor/playback-speed/mse-hook.js

1251 lines · imports [vendor/playback-speed/isobmff.js](#mod-isobmff-js), [vendor/playback-speed/webm.js](#mod-webm-js), [vendor/playback-speed/timemap.js](#mod-timemap-js), [vendor/playback-speed/element-shim.js](#mod-element-shim-js) · imported by [features/playback-speed/index.js](features-playback-speed.md#mod-index-js)

- <a id="fn-mse-hook-js-u8view"></a>`u8View(data)` · L37–42
- <a id="fn-mse-hook-js-initpart"></a>`initPart(u8, isMp4)` · L45–56 · The init part of an init(+media) append: the bytes before the first fragment.
- <a id="fn-mse-hook-js-fragmentstartmediatime"></a>`fragmentStartMediaTime(u8, isMp4, origScale)` · L62–103 · Media time (seconds, before timestampOffset) of the first fragment that starts in this append, or null when the append continues an earlier fragment.
- <a id="fn-mse-hook-js-readvintat"></a>`readVintAt(u8, p, keepMarker)` · L105–122
- <a id="fn-mse-hook-js-fragmentbytesremaining"></a>`fragmentBytesRemaining(u8, isMp4)` · L129–179 · Bytes of the fragment that starts in this append still to come after it: > 0 while YouTube is in the middle of a fragment (it appends one in several chunks), Infinity when the size is not known yet.
- <a id="fn-mse-hook-js-installmsehook"></a>`installMseHook(win, { getSpeed, createAudioSink, onRateRequest, onError, onNativeAudio, // Live sessions play every speed, 1x included, through the speed pipeline, // so the speed can change without reloading the video. useLive = () => false })` · L181–1251
- <a id="fn-mse-hook-js-installmsehook-attach"></a>`installMseHook.attach(el, session)` · L213–225 · Attaching twice would stack two shims (x S^2): reuse a live one for the same session, replace one that belongs to another session.
- <a id="fn-mse-hook-js-installmsehook-win-url-createobjecturl"></a>`installMseHook.win.URL.createObjectURL(obj)` · L228–237
- <a id="fn-mse-hook-js-installmsehook-win-url-revokeobjecturl"></a>`installMseHook.win.URL.revokeObjectURL(url)` · L239–242
- <a id="fn-mse-hook-js-installmsehook-createsession"></a>`installMseHook.createSession(ms, speed, live)` · L262–340
- <a id="fn-mse-hook-js-installmsehook-createsession-session-targetspeed"></a>`installMseHook.createSession.session.targetSpeed()` · L274–276
- <a id="fn-mse-hook-js-installmsehook-createsession-session-now"></a>`installMseHook.createSession.session.now()` · L278–280 · Content time the video element is at (through the shim).
- <a id="fn-mse-hook-js-installmsehook-createsession-session-requestspeed"></a>`installMseHook.createSession.session.requestSpeed(speed)` · L286–298 · Live speed change: the next fragment YouTube appends (at most LIVE_AHEAD_CAP_S plus one fragment ahead) and all after it play at `speed`.
- <a id="fn-mse-hook-js-installmsehook-createsession-session-genlimit"></a>`installMseHook.createSession.session.genLimit()` · L300–303 · See AudioEngine genLimit.
- <a id="fn-mse-hook-js-installmsehook-createsession-session-beforeseek"></a>`installMseHook.createSession.session.beforeSeek(c)` · L308–317 · A seek into media of another speed than the current one: rebuild from a little before the target so it plays at the speed the user chose.
- <a id="fn-mse-hook-js-installmsehook-createsession-session-onfragmentstart"></a>`installMseHook.createSession.session.onFragmentStart(c)` · L319–328 · Called by the video controller for each fragment that starts.
- <a id="fn-mse-hook-js-installmsehook-createsession-session-updateduration"></a>`installMseHook.createSession.session.updateDuration()` · L329–337
- <a id="fn-mse-hook-js-installmsehook-win-mediasource-prototype-addsourcebuffer"></a>`installMseHook.win.MediaSource.prototype.addSourceBuffer(mime)` · L342–392
- <a id="fn-mse-hook-js-installmsehook-patchmediasource"></a>`installMseHook.patchMediaSource(ms, session)` · L394–468
- <a id="fn-mse-hook-js-installmsehook-patchmediasource-list-item"></a>`installMseHook.patchMediaSource.list.item(idx)` · L451–456
- <a id="fn-mse-hook-js-installmsehook-lookslikeinitstart"></a>`installMseHook.looksLikeInitStart(u8)` · L470–484
- <a id="fn-mse-hook-js-installmsehook-finddesc"></a>`installMseHook.findDesc(obj, prop)` · L491–506 · Accessor for a property as the object had it before the patch: a getter on the prototype (browsers) or a plain data property (test fakes), whose value then lives in a box once our own accessor replaces it.
- <a id="fn-mse-hook-js-installmsehook-finddesc-get"></a>`installMseHook.findDesc.get()` · L500–500
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer"></a>`installMseHook.patchVideoSourceBuffer(sb, mime, session, onError)` · L520–970 · Patches the real video SourceBuffer so that the media lands on the element timeline of session.timeMap: - each init segment is rewritten for the speed of the fragments that follow it (timescale x S for MP4, TimecodeSc...
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-isupdating"></a>`installMseHook.patchVideoSourceBuffer.isUpdating()` · L532–532
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-note"></a>`installMseHook.patchVideoSourceBuffer.note(a)` · L557–560
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-aheads"></a>`installMseHook.patchVideoSourceBuffer.aheadS()` · L571–580 · Seconds of video buffered ahead of the playhead (element time), in the range that holds it; 0 when the playhead is not buffered.
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-pumpheld"></a>`installMseHook.patchVideoSourceBuffer.pumpHeld()` · L583–593 · Releases YouTube's held appends once the playhead needs them.
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-rewriteinit"></a>`installMseHook.patchVideoSourceBuffer.rewriteInit(u8, scale)` · L613–618
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-setreal"></a>`installMseHook.patchVideoSourceBuffer.setReal(desc, value)` · L620–627
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-placefragment"></a>`installMseHook.patchVideoSourceBuffer.placeFragment(c)` · L630–644 · Positions the next fragment (content start c) on the element timeline.
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-recordfragment"></a>`installMseHook.patchVideoSourceBuffer.recordFragment(c)` · L646–653
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-enqueue"></a>`installMseHook.patchVideoSourceBuffer.enqueue(op)` · L655–658
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-runqueue"></a>`installMseHook.patchVideoSourceBuffer.runQueue()` · L660–703
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-sb-appendbuffer"></a>`installMseHook.patchVideoSourceBuffer.sb.appendBuffer(data)` · L705–724
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-processappend"></a>`installMseHook.patchVideoSourceBuffer.processAppend(data, released)` · L726–836
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-processappend-run"></a>`installMseHook.patchVideoSourceBuffer.processAppend.run()` · L780–783
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-sb-remove"></a>`installMseHook.patchVideoSourceBuffer.sb.remove(start, end)` · L838–844
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-sb-abort"></a>`installMseHook.patchVideoSourceBuffer.sb.abort()` · L846–866
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-syncduration"></a>`installMseHook.patchVideoSourceBuffer.syncDuration()` · L914–922 · Re-maps the MediaSource duration once the SourceBuffer is idle.
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-bufferedendcontent"></a>`installMseHook.patchVideoSourceBuffer.bufferedEndContent()` · L924–934 · Content time where the buffered range holding the playhead ends.
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-rebuildfrom"></a>`installMseHook.patchVideoSourceBuffer.rebuildFrom(c)` · L936–944 · Removes what is buffered from content time c on (internal op).
- <a id="fn-mse-hook-js-installmsehook-patchvideosourcebuffer-enqueuecut"></a>`installMseHook.patchVideoSourceBuffer.enqueueCut(c)` · L947–969
- <a id="fn-mse-hook-js-installmsehook-debug"></a>`installMseHook.debug()` · L972–974
- <a id="fn-mse-hook-js-installmsehook-switchstatus"></a>`installMseHook.switchStatus()` · L982–1003 · Where the last live speed change stands, for the on-screen countdown: 'pending' (the fragment that starts it is not appended yet: it begins at the end of the buffer), 'scheduled' (appended, starts at a known element t...
- <a id="fn-mse-hook-js-installmsehook-switchspeed"></a>`installMseHook.switchSpeed(speed)` · L1005–1009
- <a id="fn-mse-hook-js-installmsehook-uninstall"></a>`installMseHook.uninstall()` · L1011–1018
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-constructor"></a>`installMseHook.FakeAudioSourceBuffer.constructor(win, mime, speed, sink, onError)` · L1023–1042
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-get-timestampoffset"></a>`installMseHook.FakeAudioSourceBuffer.get timestampOffset()` · L1044–1046
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-set-timestampoffset"></a>`installMseHook.FakeAudioSourceBuffer.set timestampOffset(val)` · L1047–1049
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-get-buffered"></a>`installMseHook.FakeAudioSourceBuffer.get buffered()` · L1051–1068
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-get-buffered-start"></a>`installMseHook.FakeAudioSourceBuffer.get buffered.start(i)` · L1057–1061
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-get-buffered-end"></a>`installMseHook.FakeAudioSourceBuffer.get buffered.end(i)` · L1062–1066
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-addrange"></a>`installMseHook.FakeAudioSourceBuffer._addRange(start, end)` · L1070–1087
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-appendbuffer"></a>`installMseHook.FakeAudioSourceBuffer.appendBuffer(data)` · L1089–1116
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-appendaudio"></a>`installMseHook.FakeAudioSourceBuffer._appendAudio(data)` · L1118–1183
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-finishlater"></a>`installMseHook.FakeAudioSourceBuffer._finishLater()` · L1185–1197
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-remove"></a>`installMseHook.FakeAudioSourceBuffer.remove(start, end)` · L1199–1225
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-abort"></a>`installMseHook.FakeAudioSourceBuffer.abort()` · L1227–1239
- <a id="fn-mse-hook-js-installmsehook-fakeaudiosourcebuffer-changetype"></a>`installMseHook.FakeAudioSourceBuffer.changeType(type)` · L1241–1248

<a id="mod-timemap-js"></a>

## vendor/playback-speed/timemap.js

> Supported playback speeds. @type {number[]}

146 lines · imported by [features/playback-speed/controller.js](features-playback-speed.md#mod-controller-js), [features/playback-speed/native-menu.js](features-playback-speed.md#mod-native-menu-js), [vendor/playback-speed/mse-hook.js](#mod-mse-hook-js)

- <a id="fn-timemap-js-issupportedspeed"></a>`isSupportedSpeed(speed)` · L12–14 · Checks if a speed is supported.
- <a id="fn-timemap-js-checkspeed"></a>`checkSpeed(value)` · L16–20
- <a id="fn-timemap-js-speedtimemap-constructor"></a>`SpeedTimeMap.constructor(speed)` · L34–38 · @param {number} speed
- <a id="fn-timemap-js-speedtimemap-get-speed"></a>`SpeedTimeMap.get speed()` · L44–46 · The speed of the last segment: the one new media is heading to.
- <a id="fn-timemap-js-speedtimemap-set-speed"></a>`SpeedTimeMap.set speed(value)` · L52–55 · Sets one speed for the whole timeline.
- <a id="fn-timemap-js-speedtimemap-segmentatcontent"></a>`SpeedTimeMap.segmentAtContent(c)` · L57–63
- <a id="fn-timemap-js-speedtimemap-segmentatelement"></a>`SpeedTimeMap.segmentAtElement(e)` · L65–71
- <a id="fn-timemap-js-speedtimemap-speedatcontent"></a>`SpeedTimeMap.speedAtContent(c)` · L77–79 · The speed media at content time c plays at.
- <a id="fn-timemap-js-speedtimemap-addsegment"></a>`SpeedTimeMap.addSegment(c0, s)` · L87–97 · From content time c0 on, play at speed s.
- <a id="fn-timemap-js-speedtimemap-toelement"></a>`SpeedTimeMap.toElement(t)` · L104–108 · Converts content time to element time.
- <a id="fn-timemap-js-speedtimemap-tocontent"></a>`SpeedTimeMap.toContent(t)` · L115–119 · Converts element time to content time.
- <a id="fn-timemap-js-speedtimemap-mapranges"></a>`SpeedTimeMap.mapRanges(ranges, direction)` · L127–145 · Maps a TimeRanges-like object to a new one using the specified direction.
- <a id="fn-timemap-js-speedtimemap-mapranges-start"></a>`SpeedTimeMap.mapRanges.start(i)` · L134–138
- <a id="fn-timemap-js-speedtimemap-mapranges-end"></a>`SpeedTimeMap.mapRanges.end(i)` · L139–143

<a id="mod-webm-js"></a>

## vendor/playback-speed/webm.js

416 lines · imported by [vendor/playback-speed/mse-hook.js](#mod-mse-hook-js)

- <a id="fn-webm-js-readvint"></a>`readVint(u8, start)` · L1–32
- <a id="fn-webm-js-parseelements"></a>`parseElements(u8, start, end)` · L34–83
- <a id="fn-webm-js-levelone"></a>`levelOne(u8)` · L93–98 · Segment children, whether the buffer holds a whole file (EBML + Segment) or, as MSE media segments do, bare level-1 elements such as Clusters.
- <a id="fn-webm-js-classifywebm"></a>`classifyWebm(u8)` · L100–109
- <a id="fn-webm-js-findtimecodescale"></a>`findTimecodeScale(u8)` · L111–132
- <a id="fn-webm-js-encodevint"></a>`encodeVint(val)` · L134–154
- <a id="fn-webm-js-rewritetimecodescale"></a>`rewriteTimecodeScale(u8, speed)` · L156–244
- <a id="fn-webm-js-audioconfigfromwebminit"></a>`audioConfigFromWebmInit(u8)` · L246–305
- <a id="fn-webm-js-demuxclusters"></a>`demuxClusters(u8, { timecodeScale, trackNumber })` · L307–416

<a id="mod-wsola-js"></a>

## vendor/playback-speed/wsola.js

> Streaming WSOLA time-stretcher: changes tempo while keeping pitch. Plain overlap-add would repeat or drop half-periods and sound rough; WSOLA picks, within a small search window, the input frame best aligned with the natural continuation of the previous one. Note: switching between speed 1 (exact bypass) and another speed restarts the frame sequence and may click; the player resets the stretcher on speed changes.

311 lines · imported by [vendor/playback-speed/audio-engine.js](#mod-audio-engine-js)

- <a id="fn-wsola-js-wsolastretcher-constructor"></a>`WsolaStretcher.constructor({ sampleRate, channels, frameMs = 46, searchMs = 12, searchStep = 1, corrStep = 1, // Choose splices by normalized cross-correlation on the channel mix. The // plain dot product on the left channel favoured the loudest candidate over // the best-aligned one: rough, "choppy" splices at 1.5x-2x on speech. normalized = true, collectStats = false, // Speed 1 copies the input exactly. Off, WSOLA also runs at 1, so the speed // can move around 1 (A/V tempo nudges, 1x <-> 2x) without starting over. bypass = true })` · L10–67
- <a id="fn-wsola-js-wsolastretcher-setspeed"></a>`WsolaStretcher.setSpeed(s)` · L69–71
- <a id="fn-wsola-js-wsolastretcher-ensureincapacity"></a>`WsolaStretcher._ensureInCapacity(required)` · L73–82
- <a id="fn-wsola-js-wsolastretcher-ensureoutcapacity"></a>`WsolaStretcher._ensureOutCapacity(required)` · L84–93
- <a id="fn-wsola-js-wsolastretcher-push"></a>`WsolaStretcher.push(channelArrays)` · L95–118
- <a id="fn-wsola-js-wsolastretcher-process"></a>`WsolaStretcher._process()` · L120–226
- <a id="fn-wsola-js-wsolastretcher-splice"></a>`WsolaStretcher._splice(target, offset)` · L229–246 · Normalized correlation of a chosen splice (diagnostics only).
- <a id="fn-wsola-js-wsolastretcher-available"></a>`WsolaStretcher.available()` · L248–255
- <a id="fn-wsola-js-wsolastretcher-pull"></a>`WsolaStretcher.pull(n)` · L257–290
- <a id="fn-wsola-js-wsolastretcher-flush"></a>`WsolaStretcher.flush()` · L292–301
- <a id="fn-wsola-js-wsolastretcher-reset"></a>`WsolaStretcher.reset()` · L303–310
