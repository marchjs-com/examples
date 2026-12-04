// GuestNote: the creative-but-minimal Comment example.
//
// What it shows: one note in a guest book with reactions. Tap a reaction chip to add or take back yours, or use the
// smiley to pick a new emoji: the count rolls and a new chip pops in.
// When to use this pattern: a single comment anywhere (a review, a note on a photo). Comment draws one comment from
// data and reports what people do; you keep the data.
//
// How the reactions work: `reactions` is { emoji, count, mine }[]. onReact(emoji, on) says what the visitor wants;
// we update the array (an optimistic change) and Comment redraws the chips in place.
//
// Animation: new chips pop and counts roll on the motion engine; reduced motion and "Stop all" apply.
// Accessibility: the comment is an <article> named by its author; each chip is a toggle button that says its count.
import { Comment } from "march/ui"

export function GuestNote() {
  let $reactions = [{ emoji: "❤️", count: 4 }, { emoji: "🌊", count: 2 }]
  // Add or remove the visitor's reaction: one more (mine) or one less, then drop chips that reached zero.
  const react = (emoji: string, on: boolean) => {
    const has = $reactions.some((r) => r.emoji === emoji)
    const next = has ? $reactions.map((r) => (r.emoji === emoji ? { ...r, count: r.count + (on ? 1 : -1), mine: on } : r))
      : [...$reactions, { emoji, count: 1, mine: true }]
    $reactions = next.filter((r) => r.count > 0)
  }
  return <div sx={{ p: 3 }}>
    {/* author.verified adds the check mark; time is relative ("5 minutes ago") with the exact time in its tooltip. */}
    <Comment author={{ id: "deniz", name: "Deniz", verified: true }} time={new Date(Date.now() - 5 * 60_000)}
      body="Deniz kenarındaki bu kafe tam bir saklı cennet. Akşamüstü gelin, gün batımı muhteşem!"
      reactions={$reactions} onReact={react} />
  </div>
}
