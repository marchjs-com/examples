// InboxSwipe: a real-life GestureHint. The first time someone opens an inbox, the first mail row shows a "swipe left"
// hint, and once they have used it (or said "never") it never appears again.
//
// What it shows and why: teaching a gesture works best on the real element, once. `remember` stores the "already
// learned" fact under a key, so a returning user is not nagged. Because a hint is drawn in a layer above the page,
// it does not change the layout of the list underneath.
import { Card, Button } from "march/ui"
import { GestureHint } from "march/touch"

// The mails of the demo inbox.
const MAILS = [
  { from: "Kitap kulübü", subject: "Bu ayın kitabı belli oldu" },
  { from: "Ayşe", subject: "Akşam koşusu 19:00" },
  { from: "Bisiklet grubu", subject: "Pazar rotası" },
]

export function InboxSwipe() {
  // How many mails were archived with the button (a stand-in for the real swipe action).
  let $archived = 0
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Arşivlenen: ${$archived}`}</p>
    {/* The hint wraps the first row, so that row is its target (no `target` needed).
        - gesture="swipe-left": the finger swipes to the left over the row.
        - caption: the sentence beside the row; without it the gesture's translated name would be used.
        - remember: the key under which the hint is stored as "seen" once the user acts on the row or presses
          "Gösterme"; it is kept in localStorage unless you pass your own `store`.
        - placement="bottom-start": the caption sits under the row, at its start edge. */}
    <GestureHint gesture="swipe-left" caption="Arşivlemek için sola kaydırın" remember="example-inbox-swipe" placement="bottom-start">
      <Card title={MAILS[0]!.from} subtitle={MAILS[0]!.subject} actions={<Button size="sm" variant="ghost" on:click={() => $archived++}>Arşivle</Button>} />
    </GestureHint>
    {/* The other rows are plain cards: only the first one carries a hint. */}
    {MAILS.slice(1).map((m) => <Card title={m.from} subtitle={m.subject} />)}
  </div>
}
