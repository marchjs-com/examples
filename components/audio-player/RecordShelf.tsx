import { AudioPlayer } from "march/player"
import { queue } from "march/av"
import { IconButton, Picture } from "march/ui"

// RecordShelf: a shelf of records above a turntable.
// Tap a cover and that record goes onto the turntable; the colours come from the cover art, the tonearm swings down
// onto the record, and you can scratch the record by hand (the vinyl look turns on a JogWheel).
// Use this pattern when something outside the player (a shelf, a grid, a list) must choose what the player plays: keep
// a queue, pass it to the player, and let the outside buttons move the queue.
const RECORDS = [
  { src: "/media/track-a.wav", title: "Sabah Kahvesi", artist: "Mavi Kuşlar", cover: "/media/cover-1.jpg" },
  { src: "/media/track-b.wav", title: "Vapur Düdüğü", artist: "Kadıköy Üçlüsü", cover: "/media/cover-2.jpg" },
  { src: "/media/track-c.wav", title: "Gece Treni", artist: "Ada Sesleri", cover: "/media/cover-3.jpg" },
]

export function RecordShelf() {
  // The queue is created here, not inside the player, so the shelf buttons and the player share one source of truth.
  const shelf = queue(RECORDS)
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "26rem" }}>
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      {/* One IconButton per record. `pressed` is a function, so the button of the record on the turntable looks pressed
          and follows the queue when the track changes (also when the player moves on by itself). label is the
          accessible name; shelf.goto(i) jumps the queue to that record. */}
      {RECORDS.map((r, i) => <IconButton label={`${r.title} plağını koy`} pressed={() => shelf.index() === i}
        icon={<Picture src={r.cover} alt="" width={56} height={56} fit="cover" />} on:click={() => shelf.goto(i)} />)}
    </div>
    {/* queue={shelf}: play this shared queue. variant="vinyl": a record on a turntable. theme="cover": the player takes
        its colours from the current cover. controls lists only the buttons we want; keys turns on keyboard shortcuts. */}
    <AudioPlayer queue={shelf} variant="vinyl" theme="cover" controls={["prev", "next", "volume"]} keys />
  </div>
}
