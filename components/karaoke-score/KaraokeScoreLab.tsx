import { KaraokeScore } from "march/player"
import { Button, Card, Segmented } from "march/ui"
import { mediaPlayer } from "march/av"
import { demoSinger, detectPitch, midiToName, parseNoteTrack } from "march/av/pitch"
import type { KaraokeHandle, KaraokeRating, NoteResult, PitchSource, ScoreState } from "march/player"
import { onFrame } from "march/motion"
import { onCleanup } from "march"

// KaraokeScoreLab: every KaraokeScore prop in one place, so you can see what each one changes and copy the line you need.
// KaraokeScore is a sing-along game: notes scroll in a lane, your voice (a pitch source) draws a line over them, each
// note is marked hit or missed, every lyric line gets a grade, and the song ends with a summary. Use it for karaoke,
// singing lessons and tuner games. The lyrics here are our own.
//
// Props shown below: player / time, notes (text or a NoteTrack), source, requestSource, detect, pitchOptions,
// lyrics / lyricsSrc / lyricsLook / lyricsProps, difficulty, octaveFree, hitRatio, latency, window, range, trace,
// noteNames, counter / streak / rating / summary / startButton (off, or your own part), ratings, announce, motion,
// labels, onScore / onNote / onLine / onFinish / onRestart / onListen / onReady, class.

// The tune as text: each line is "start end note" with the times in seconds.
const TUNE = "0.5 1.5 A4\n1.5 2.5 C5\n2.5 3.5 E5\n4 5 D5\n5 6 C5\n6 7.5 A4"
const NOTES = parseNoteTrack(TUNE)
// The lyrics in LRC format: a [minutes:seconds] time stamp before each line. The last, empty line marks where the
// final line ends.
const LRC = "[00:00.50]Bir nota tut\n[00:04.00]bırakma hemen\n[00:07.50]"

export function KaraokeScoreLab() {
  // Reactive state: our own clock and whether it runs, the difficulty chosen in the control, and read-outs filled by the
  // events (score, note results, last line grade, final result, listening flag, restart count).
  let $t = 0
  let $on = false
  let $level = "normal"
  let $score = 0
  let $notes = ""
  let $line = ""
  let $done = ""
  let $listen = "kapalı"
  let $restarts = 0
  // The handle onReady gives; the "Bitir" button uses it to end the song.
  let handle: KaraokeHandle | null = null
  // the demo singer, read on our own updates (as march/audio's AudioSource is): onUpdate + use
  // The pretend singer follows the notes without a miss (miss: 0), 10 cents off (cents) and on time (late: 0).
  const singer = demoSinger({ notes: NOTES, time: () => $t, miss: 0, cents: 10, late: 0 })
  // We turn the singer into a pitch source that we update by hand: onUpdate registers a listener, `use` is a no-op
  // because there is no device to claim, and emit() tells every listener that a new reading is ready.
  const subs = new Set<(s: never) => void>()
  const source: PitchSource = { ...singer, onUpdate: (fn: (s: never) => void) => { subs.add(fn); return () => { subs.delete(fn) } }, use: () => () => {} }
  const emit = () => { for (const fn of subs) fn(undefined as never) }
  // The clock: while running, advance it every animation frame up to 8 seconds and emit a reading.
  onCleanup(onFrame((_now, dt) => { if ($on) { $t = Math.min(8, $t + dt / 1000); emit() } }))
  // fast-forward: the first line sung in one go (the tests use it)
  // Steps the clock in 20 ms slices up to `to` seconds, emitting a reading at each, exactly like real time but at once.
  const sing = (to: number) => { for (let t = $t; t <= to; t += 0.02) { $t = t; emit() } }
  // A virtual player (no media element, 8 seconds long) for the example that gets its clock from `player`.
  const virtual = mediaPlayer(null, { duration: 8, manager: false })
  onCleanup(() => virtual.dispose())
  singer.start?.()
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The controls and read-outs. The class names (lab-sing, lab-end…) are hooks for the tests. The Segmented control
        picks the difficulty that the first score reads. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Button class="lab-play" size="sm" on:click={() => { $on = !$on }}>{() => ($on ? "Duraklat" : "Çal")}</Button>
      <Button class="lab-sing" size="sm" variant="ghost" on:click={() => sing(4.2)}>İlk satırı söyle</Button>
      <Button class="lab-end" size="sm" variant="ghost" on:click={() => handle?.finish()}>Bitir</Button>
      <Segmented size="sm" bind:value={$level} aria-label="Zorluk" options={[{ value: "easy", label: "kolay" }, { value: "normal", label: "normal" }, { value: "hard", label: "zor" }]} />
      <span class="lab-score">{() => $score}</span>
      <span class="lab-notes">{() => $notes}</span>
      <span class="lab-line">{() => $line}</span>
      <span class="lab-done">{() => $done}</span>
      <span class="lab-listen">{() => $listen}</span>
    </div>
    {/* 1. Everything on: lyrics, own grades, own texts.
        - notes: the tune as text. time: our clock. source: the pitch source (the pretend singer).
        - lyrics + lyricsLook="single" + lyricsProps: the lyrics text, shown one line at a time, with the "ball" style
          passed on to the lyrics component.
        - difficulty: how forgiving the matching is; a function, so it follows the control above. octaveFree: a note
          sung an octave away still counts. hitRatio={0.5}: a note is a hit when you were on it for half its length.
          latency={0}: no audio delay correction. window={5}: seconds of notes visible. range={[55, 80]}: the MIDI
          notes the lane covers.
        - trace: draw your voice line. noteNames: write the note names. pitchOptions: the limits of the detector in Hz.
        - announce: screen readers hear the results. motion: animate the lane.
        - ratings: the grades for a lyric line by its score (the first entry whose min is reached wins) and the tone
          of each.
        - labels: replace every text; some are functions that get a number or a rating.
        - events: onScore (running score), onNote (each note's result: hit or miss), onLine (a lyric line's grade),
          onFinish (the end, with hits and total), onRestart (the again button; we also rewind the clock),
          onListen (the microphone switched on or off), onReady (the handle with finish()). */}
    <Card title="Hepsi açık: sözler, kendi dereceler, kendi metinler">
      <KaraokeScore class="lab-main" notes={TUNE} time={() => $t} source={source} lyrics={LRC} lyricsLook="single" lyricsProps={{ animation: "ball" }}
        difficulty={() => $level as "normal"} octaveFree hitRatio={0.5} latency={0} window={5} range={[55, 80]} trace noteNames
        pitchOptions={{ minHz: 80, maxHz: 1000 }} announce motion
        ratings={[{ min: 85, label: "Kusursuz", tone: "perfect" }, { min: 50, label: "Güzel", tone: "good" }, { min: 0, label: "Bir daha", tone: "miss" }]}
        labels={{ group: "Nota oyunu", lane: "Notalar ve sesin", score: "Skor", start: "Mikrofon", stop: "Kapat", listening: "Duyuyorum",
          streak: (n: number) => `${n} seri`, line: (r: KaraokeRating) => `${r.label}, ${r.score}`, final: (n: number) => `Bitti: ${n}`,
          summary: "Sonuç", again: "Bir daha", notesHit: "Tutan", accuracy: "İsabet", bestStreak: "Seri", denied: "İzin yok", unavailable: "Mikrofon yok" }}
        onScore={(st: ScoreState) => { $score = Math.round(st.score) }}
        onNote={(i: number, r: NoteResult) => { $notes += `${i}:${r.state} ` }}
        onLine={(r: KaraokeRating) => { $line = `${r.index} ${r.label}` }}
        onFinish={(st: ScoreState) => { $done = `${st.hits}/${st.total}` }}
        onRestart={() => { $restarts++; $t = 0 }}
        onListen={(on: boolean) => { $listen = on ? "açık" : "kapalı" }}
        onReady={(h: KaraokeHandle) => { handle = h }} />
      <small class="lab-restarts">{() => `yeniden: ${$restarts}`}</small>
    </Card>
    <div sx={{ cols: 2, gap: 3 }}>
      {/* 2. Still and bare: motion={false} stops all animation, and each part (counter, streak, rating, summary, start
          button, voice trace, note names, announcements) is switched off with false. What stays is the lane itself. */}
      <Card title="Hareket yok, sabit şerit, parçalar kapalı">
        <KaraokeScore class="lab-still" notes={NOTES} time={() => $t} source={source} motion={false} counter={false} streak={false}
          rating={false} summary={false} startButton={false} trace={false} noteNames={false} announce={false} />
      </Card>
      {/* 3. Your own parts and detector. Each part prop takes a function that returns a node:
          - detect: your own pitch detector, here detectPitch with a stricter threshold (the buffer and the sample rate
            come in).
          - counter gets a function that returns the score; streak gets one that returns the current streak; rating gets
            the last line's grade; summary gets the final state and an `again` function to wire to a button;
            startButton gets `toggle` and `on` to build your own microphone button.
          - octaveFree={false}: the exact octave is required. difficulty={30}: a number sets the tolerance directly. */}
      <Card title="Kendi parçalarım, kendi algılayıcım, oktav serbest değil">
        <KaraokeScore class="lab-own" notes={NOTES} time={() => $t} source={source} octaveFree={false} difficulty={30}
          detect={(buf: Float32Array, rate: number) => detectPitch(buf, rate, { threshold: 0.1 })}
          counter={(s: () => number) => <strong class="lab-own-score">{() => `${Math.round(s())} puan`}</strong>}
          streak={(n: () => number) => <span class="lab-own-streak">{() => "★".repeat(Math.min(5, n()))}</span>}
          rating={(r: KaraokeRating) => <strong class="lab-own-rating">{r.label}</strong>}
          summary={(st: ScoreState, again: () => void) => <Button class="lab-own-again" on:click={again}>{`${Math.round(st.score)} · tekrar`}</Button>}
          startButton={(toggle: () => void, on: () => boolean) => <Button class="lab-own-mic" size="sm" on:click={toggle}>{() => (on() ? "dur" : "dinle")}</Button>} />
      </Card>
      {/* 4. A real player and lyrics from a file. player supplies the clock; lyricsSrc loads a .lrc file; lyricsLook="strip"
          shows the lines as a strip. There is no `source`, so requestSource is called when the user presses the start
          button: it loads march/audio on demand and opens the microphone. The line below uses midiToName to print the
          first note's name. */}
      <Card title="Oynatıcı, dosyadan sözler, mikrofon iste">
        <KaraokeScore class="lab-player" player={virtual} notes={NOTES} lyricsSrc="/media/melody.lrc" lyricsLook="strip"
          requestSource={() => import("march/audio").then((m) => m.audioSource("mic"))} />
        <small>{`${midiToName(NOTES[0]!.midi)} ile başlar`}</small>
      </Card>
    </div>
  </div>
}
