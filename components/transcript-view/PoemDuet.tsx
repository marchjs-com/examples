import { TranscriptView, PlayButton } from "march/player"
import { mediaPlayer } from "march/av"

// A small helper that builds one cue: start and end in seconds, the speaker's name, and the line of the poem.
const line = (start: number, end: number, speaker: string, text: string) => ({ start, end, speaker, text })
// The poem as a caption track: two voices take turns, with pauses between the stanzas (the gaps in the times).
const POEM = { lang: "tr", cues: [
  line(0, 3.5, "Deniz", "Sabah denize bir mektup bıraktım,"),
  line(3.5, 7, "Deniz", "dalgalar okudu, köpükler güldü."),
  line(9.5, 13, "Rüzgâr", "Ben o mektubu kıyıya taşıdım,"),
  line(13, 16.5, "Rüzgâr", "kumlara yazdım, martılar gördü."),
  line(19, 23, "Deniz", "Akşam olunca cevap geldi:"),
  line(23, 27, "Rüzgâr", "her satırda biraz tuz, biraz güneş."),
] }

// PoemDuet: a poem read by two voices. While it is read, a soft highlight glides from word to word. The user taps a
// line to continue from there. Use this pattern for a read-along that needs no search box, timestamps or toolbar:
// just the text, the speakers and the playing position.
export function PoemDuet() {
  // A player with no media element (null) and a fake 28 s length; in your app pass your audio player.
  const player = mediaPlayer(null, { duration: 28 })
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "32rem" }}>
    {/* The play button and the poem's title. */}
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      <PlayButton player={player} />
      <strong>Mektup · iki sesli şiir</strong>
    </div>
    {/* search, tools and timestamps are switched off to leave only the text. gap={1.5} starts a new paragraph where
        the pause between cues is 1.5 s or more, which separates the stanzas. speakers gives each voice a color. The
        --m-tr-height variable fixes the view's height so it scrolls inside. */}
    <TranscriptView player={player} track={POEM} search={false} tools={false} timestamps={false} gap={1.5}
      speakers={{ Deniz: { color: "brand-blue" }, Rüzgâr: { color: "brand-green" } }} style={{ "--m-tr-height": "20rem" }} />
  </div>
}
