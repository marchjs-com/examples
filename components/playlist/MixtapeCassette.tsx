import { Playlist, PlayButton } from "march/player"
import type { MediaItem } from "march/av"
import { Card } from "march/ui"

// MixtapeCassette: a summer cassette, the Playlist used as a plain list with no queue object behind it.
// The user taps a row to play it, drags a row by its handle to reorder, presses Delete on a focused row to drop it
// (an Undo toast appears), and uses the header button to pause or resume the tape; the header offers only shuffle and
// repeat. Covers are emojis instead of pictures.
// Use this pattern when a short, static list is enough: you own an array and an index, and bind them to the list.
// The tape's tracks. `emoji` is not a Playlist field; the `cover` function below reads it to draw each row's cover.
const SIDE_A: (MediaItem & { emoji?: string })[] = [
  { src: "/media/track-a.wav", title: "Sahil Yolu", artist: "A yüzü", duration: 42, emoji: "🌊" },
  { src: "/media/track-b.wav", title: "Dondurma Kamyonu", artist: "A yüzü", duration: 37, emoji: "🍦" },
  { src: "/media/track-c.wav", title: "Gece Yüzmesi", artist: "A yüzü", duration: 51, emoji: "🌙" },
  { src: "/media/track-a.wav", title: "Bisikletle Eve", artist: "B yüzü", duration: 45, emoji: "🚲" },
]

export function MixtapeCassette() {
  // Reactive state: $tracks is the list (reordering and Delete write back into it through bind:items), $now is the
  // index of the playing row, and $playing says whether the tape runs; the header button toggles it.
  let $tracks = SIDE_A
  let $now = 0
  let $playing = true
  return <Card style={{ maxWidth: "28rem" }}>
    {/* No `queue` here: bind:items and bind:index turn the Playlist into a plain list over your own state.
        playing={$playing} only tells the list whether to show the equalizer on the current row; the PlayButton in
        `actions` owns the toggle through bind:playing. controls picks the header tools (only shuffle and repeat), and
        sections={false} drops the "Up next" / "Played" split so the tape shows as one list. title is a plain string.
        cover is a function from an item to a node (an emoji here), and summary builds the line under the title from
        the track count and the total seconds. */}
    <Playlist bind:items={$tracks} bind:index={$now} playing={$playing} title="Kaset · Yaz 1994"
      controls={["shuffle", "repeat"]} sections={false} actions={<PlayButton bind:playing={$playing} size="sm" variant="soft" />}
      cover={(it: MediaItem) => <span sx={{ fontSize: "1.6rem" }}>{(it as { emoji?: string }).emoji ?? "🎵"}</span>}
      summary={(n: number, s: number) => `${n} parça · ${Math.round(s / 60)} dk kaset`} />
  </Card>
}
