import { Card } from "march/ui"
import { TimedComments, PlayButton, TimeDisplay } from "march/player"
import { mediaPlayer } from "march/av"
import type { TimedComment } from "march/ui"

// A fake waveform (140 bars) so the comment track has something to draw without loading audio.
const PEAKS = Array.from({ length: 140 }, (_, i) => 0.2 + 0.75 * Math.abs(Math.sin(i * 0.21) * Math.cos(i * 0.05)))

// DemoTrackFeedback: studio feedback on a demo recording. Band members leave a note at the exact second of the track
// they mean; a note you start writing is pinned to the moment the player is at. Click a pin to jump there.
// Use this pattern for review and feedback on audio or video where every comment belongs to a point in time.
export function DemoTrackFeedback() {
  // A player for a 210-second demo track. The `demo:` source is a built-in synthesized sample, so no file is needed;
  // manager: false keeps it out of the shared "one player at a time" manager. peaks feed the waveform under the pins.
  const player = mediaPlayer({ src: "demo:demo-kayit", title: "Demo kayıt v3", duration: 210, peaks: PEAKS }, { duration: 210, manager: false })
  // Reactive state: the list of notes. Each has an id, a time in seconds, text, an author name and an optional colour
  // token; assigning a new array re-renders the pins and the counter.
  let $notes: TimedComment[] = [
    { id: "1", time: 14, text: "Davul girişi biraz erken", name: "Selin (davul)" },
    { id: "2", time: 62, text: "Bas burada çok güzel oturdu", name: "Mert (bas)", color: "brand-green" },
    { id: "3", time: 64, text: "Katılıyorum 👌", name: "Ece (vokal)", color: "brand-purple" },
    { id: "4", time: 150, text: "Son nakaratta vokali yükseltelim", name: "Ece (vokal)", color: "brand-purple" },
  ]
  return <Card title="Demo kayıt v3">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* Transport row: a play button and a time readout bound to the same player, plus the note counter. */}
      <div sx={{ flex: ["row", "center"], gap: 2 }}>
        <PlayButton player={player} size="sm" />
        <TimeDisplay player={player} size="sm" />
        <small>{() => `${$notes.length} not`}</small>
      </div>
      {/* player supplies time, duration and playing state, and pressing a pin seeks it. comments is the list to show;
          me={{ name }} adds the input field for a new note. onAdd receives the typed text and the player's time at the
          moment the person started typing, and we append a note with the "Siz" (you) name and an orange colour. */}
      <TimedComments player={player} comments={$notes} me={{ name: "Siz" }}
        onAdd={(text: string, time: number) => { $notes = [...$notes, { id: String(Date.now()), time, text, name: "Siz", color: "brand-orange" }] }} />
    </div>
  </Card>
}
