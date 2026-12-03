import { CaptionOverlay } from "march/player"
import { mediaPlayer } from "march/av"
import { Button } from "march/ui"

// SilentFilm: a silent film screening, a black screen with piano and intertitles.
// Sound descriptions (SDH) are marked with a music note, speakers get a [NAME] label, and the letters are raised for a
// printed look. There is no video: the overlay only needs a clock, so a player with a duration is enough.
// Use this pattern when captions are the content (a poem, a lyric, a story) or when you want to style them heavily.

// The film as data: each cue has a start and end second and a text. `kind: "sound"` marks a sound description and
// `speaker` names who talks; a cue can also carry a bracketed description in its text.
const FILM = { lang: "tr", cues: [
  { start: 0, end: 3, text: "piyano çalar", kind: "sound" as const },
  { start: 3, end: 6, text: "Beni bekleme, tren kalkıyor!", speaker: "Leyla" },
  { start: 6, end: 9, text: "Seni her istasyonda bekleyeceğim.", speaker: "Kemal" },
  { start: 9, end: 12, text: "[tren düdüğü]" },
] }

export function SilentFilm() {
  // A player with no media element and a 12 second duration; play() makes its time run, and the overlay follows it.
  const player = mediaPlayer(null, { duration: 12 })
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ position: "relative", radius: 3, overflow: "hidden" }} style={{ aspectRatio: "4 / 3", maxWidth: "28rem", background: "radial-gradient(circle at 50% 40%, #3a3a3a, #050505 70%)" }}>
      {/* - player + track: the time comes from the player, the cues from FILM.
          - speakers="label": the speaker shown as a text label before the line. animation="rise": each cue floats in.
          - storageKey={false}: ignore the viewer's saved subtitle style, so this film always looks the same.
          - settings: the look in code: serif font, raised (embossed) edge, no background (opacity 0), 1.3x size and a
            warm paper color. */}
      <CaptionOverlay player={player} track={FILM} speakers="label" animation="rise" storageKey={false}
        settings={{ font: "serif", edge: "raised", opacity: 0, size: 1.3, color: "#f5ecd7" }} />
    </div>
    {/* Rewind to the start and play; the overlay shows each cue as the clock passes it. */}
    <Button size="sm" on:click={() => { player.seek(0); void player.play() }}>🎬 Gösterimi başlat</Button>
  </div>
}
