import { FollowChip, scrollFollower } from "march/player"
import { Button } from "march/ui"

// ReadingTimer: an audiobook reader. The paragraph being read is kept in the middle of the view; if the reader
// scrolls back to re-read something, a chip says "Okunan yere dön" ("Back to where it is reading") and brings them
// back to the current paragraph with one press.
// Use this pattern when there is a "current position" that moves on its own (playback, reading aloud, a timeline) and
// the user may look elsewhere: the chip is the way back, never a forced scroll.
// The paragraphs are Turkish content and stay as they are.
const PARAS = Array.from({ length: 12 }, (_, i) => `${i + 1}. paragraf: Kasabanın saat kulesi her sabah dokuzda çalar, fırından sıcak ekmek kokusu yayılırdı.`)

export function ReadingTimer() {
  // Reactive state: the index of the paragraph being read. The rows array collects each paragraph's element.
  let $at = 0
  const rows: HTMLElement[] = []
  // The scroll container: fixed height, scrolls by itself. Each paragraph stores its element in `rows`, and every
  // paragraph except the current one is dimmed (class:m-muted is toggled by a function of $at).
  const list = <div style={{ height: "15rem", overflow: "auto" }} sx={{ flex: "col", gap: 2, p: 2 }}>
    {PARAS.map((p, i) => <p ref={(el: HTMLElement) => { rows[i] = el }} class:m-muted={() => $at !== i}>{p}</p>)}
  </div> as HTMLElement
  // The follower scrolls the current paragraph to the middle of the view (align: 0.5) and stops when the reader
  // scrolls away on their own.
  const f = scrollFollower(list, { current: () => rows[$at], align: 0.5 })
  // "Read the next paragraph": advance the index (never past the last one) and ask the follower to scroll to it.
  const next = () => { $at = Math.min(PARAS.length - 1, $at + 1); f.follow(rows[$at]) }
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "30rem" }}>
    <div style={{ position: "relative" }}>
      {list}
      {/* The chip shows while the reader is away from the current paragraph. direction={f.away} points up or down
          toward it, onClick={f.back} scrolls back and resumes following, label is the text. */}
      <FollowChip show={() => !f.following()} direction={f.away} onClick={f.back} label="Okunan yere dön" />
    </div>
    {/* Stands in for the narration moving on ("Sonraki paragrafı oku" = "read the next paragraph"). */}
    <Button size="sm" on:click={next}>Sonraki paragrafı oku</Button>
  </div>
}
