import { CaptionEditor } from "march/player"
import { mediaPlayer } from "march/av"
import { Button, Card } from "march/ui"
import type { CueTrack } from "march/captions"

// CaptionEditorLab: every CaptionEditor prop in one place, so you can see what each one changes and copy the line you
// need. CaptionEditor edits subtitles or lyrics on a timeline with a cue list, validation, tap-to-sync, a waveform and
// export. Use it when people must create or fix timed text; to only show captions use CaptionOverlay instead.
//
// Props shown below: track (bind), setTrack, onChange, src, media, player, duration, waveform, peaks, zoom (bind),
// snap, bpm, tap (bind), validate, formats, copyFormat, filename, onExport, transcribe, lang, parts, motion, readonly,
// disabled, labels, class.

// A word-timing helper: one word with its own start and end, used for the karaoke-style first cue.
const w = (start: number, end: number, text: string) => ({ start, end, text })
// The starting track: two normal cues and a third one that is far too fast to read, so the validator has something
// to warn about.
const SONG: CueTrack = { lang: "tr", cues: [
  { start: 1, end: 3, text: "Ay doğdu dağın ardından", words: [w(1, 1.4, "Ay "), w(1.4, 1.9, "doğ"), w(1.9, 2.2, "du "), w(2.2, 2.6, "da"), w(2.6, 3, "ğın")] },
  { start: 4, end: 6, text: "yol uzun, adım hafif" },
  { start: 7, end: 7.3, text: "bu satır okunamayacak kadar hızlı geçiyor" },
] }
// Fake waveform heights (0–1), 90 bars, so the lab needs no audio file to draw a waveform.
const PEAKS = Array.from({ length: 90 }, (_, i) => 0.3 + 0.5 * Math.abs(Math.sin(i / 5)))

export function CaptionEditorLab() {
  // Reactive state: the editor reads and writes these through bind:, and the status line below shows the results.
  let $song = SONG
  let $zoom = 100
  let $tap: false | "line" | "word" = false
  let $changes = 0
  let $exported = "—"
  // A player with no media, 12 seconds long: it provides the clock the timeline plays against.
  const player = mediaPlayer(null, { duration: 12 })
  // A stand-in for your speech-to-text service: it receives the audio and the options and returns a cue track. In
  // your app this would call a real transcription API.
  const transcribe = async (_audio: { src?: string }, o: { lang: string }) => ({ lang: o.lang, cues: [{ start: 0.5, end: 2.5, text: "yazıya dökülen ilk cümle" }] })
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The controls and the status line. The class names (lab-tap, lab-changes…) are hooks for the tests, not styling.
        The first button toggles tap-to-sync (off / "line"); the second sets the zoom through the bound value. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button class="lab-tap" size="sm" on:click={() => { $tap = $tap ? false : "line" }}>Dokun-eşle: {$tap || "kapalı"}</Button>
      <Button class="lab-zoom" size="sm" variant="ghost" on:click={() => { $zoom = 200 }}>Yakınlaştır (200)</Button>
      <span class="lab-changes">Değişiklik: {$changes}</span>
      <span class="lab-export">Dışa: {$exported}</span>
    </div>
    {/* The fully dressed editor.
        - bind:track: two-way cue data; onChange runs after each edit (here it counts them).
        - player + duration + peaks: the clock, the length in seconds and the waveform bars (media / src would load
          real files instead).
        - bind:zoom: timeline scale. snap + bpm={120}: dragged cue edges jump to the beat grid.
        - bind:tap: tap-to-sync mode (false, "line" or "word"), driven by the button above.
        - validate={{ maxCps: 20 }}: warn above 20 characters per second; each warning row offers a one-click fix.
        - formats, copyFormat, filename, onExport: the formats the export menu offers, the one the copy button uses,
          the download name, and a callback that receives the format and the produced text.
        - transcribe + lang: adds a "transcribe" button that calls your function and loads the cues it returns.
        - parts: switch regions on or off (overview, waveform, status, list, toolbar…). motion: animations on.
        - labels: rename the accessible region and the buttons (editor, split, merge). */}
    <CaptionEditor class="lab-main" bind:track={$song} onChange={() => { $changes++ }} player={player} duration={12} peaks={PEAKS}
      bind:zoom={$zoom} snap bpm={120} bind:tap={$tap} validate={{ maxCps: 20 }} formats={["srt", "vtt", "lrc", "ass"]} copyFormat="vtt"
      filename="lab" onExport={(f: string, text: string) => { $exported = `${f} · ${text.length} karakter` }} transcribe={transcribe} lang="tr"
      parts={{ overview: true, waveform: true, status: true }} motion labels={{ editor: "Lab düzenleyici", split: "Kes", merge: "Kaynaştır" }} />
    <div sx={{ grid: 2, gap: 2 }}>
      {/* Loaded from files and read-only: src is the caption file and media the audio. readonly blocks every edit,
          motion={false} stops animations, parts={{ list: false }} hides the cue list so only the timeline remains. */}
      <Card title="Dosyadan ve medyayla, yalnız okunur">
        <CaptionEditor class="lab-src" src="/media/melody.lrc" media="/media/melody.wav" readonly motion={false} parts={{ list: false }} />
      </Card>
      {/* Disabled, with your own waveform: `waveform` accepts a node that replaces the drawn bars; disabled greys the
          editor out and ignores input; parts hides the toolbar and the overview strip. */}
      <Card title="Kendi dalga biçimin, devre dışı">
        <CaptionEditor class="lab-off" track={SONG} duration={10} disabled waveform={<div class="lab-wave">dalga</div>} parts={{ toolbar: false, overview: false }} />
      </Card>
    </div>
  </div>
}
