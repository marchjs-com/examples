import { CaptionEditor, linesToTrack } from "march/player"

// PoemTap: a poem synced to music by tapping. Play the melody and press Space at the start of each line; Ctrl+Z undoes
// a wrong tap. Use this pattern to time plain text (a poem, lyrics, a script) to audio without typing timestamps.
// linesToTrack turns the text into a cue track with one cue per line and no timing yet ("tr" is the language tag).
const POEM = linesToTrack("Rüzgâr kapıyı çaldı\nkimse yok dedim\nyine de açtım\niçeri bahar doldu", "tr")

export function PoemTap() {
  // Reactive state: the editor writes the timed cues back into this variable through bind:track.
  let $poem = POEM
  return <div sx={{ flex: "col", gap: 2 }}>
    <strong>Bahar · dört dize, bir melodi</strong>
    {/* bind:track keeps $poem and the editor in sync. media gives the audio the editor plays and draws a waveform for.
        tap="line" turns on tap-to-sync per line (tap="word" would time word by word). zoom={60} sets the timeline
        scale. parts switches off the overview strip and the status bar to keep the editor small. labels renames the
        tap button, and filename names the exported file ("bahar"). */}
    <CaptionEditor bind:track={$poem} media="/media/melody.wav" tap="line" zoom={60}
      parts={{ overview: false, status: false }} labels={{ tap: "Dizeyi başlat" }} filename="bahar" />
  </div>
}
