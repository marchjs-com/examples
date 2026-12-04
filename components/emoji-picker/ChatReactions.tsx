// ChatReactions: a real-life EmojiPicker. Reacting to a chat message.
//
// What it shows and why: apps put six quick reactions in a row (ReactionPicker) and keep the full keyboard behind a "+"
// button, so the common case is one tap. Both pickers call the same `react` function: the reaction counts under the
// message go up, and the full picker closes. The picker remembers recently used emoji under `storageKey`, so the
// next visit starts with the person's favourites.
import { ReactionPicker, Card, Chip } from "march/ui"
import { EmojiPicker } from "march/entry"

export function ChatReactions() {
  // The reaction counts per emoji (two already there), and whether the full picker is open.
  let $counts: Record<string, number> = { "👍": 2, "🎉": 1 }
  let $more = false
  // Add one to an emoji's count (starting at zero) and close the full picker.
  const react = (e: string) => { $counts = { ...$counts, [e]: ($counts[e] ?? 0) + 1 }; $more = false }
  return <Card>
    <div sx={{ flex: "col", gap: 2 }}>
      <span sx={{ text: "sm", color: "muted" }}>Deniz · 21:04</span>
      <span>Yarın sabah 9'da sahil yolunda koşu var, gelen var mı? 🏃</span>
      {/* The reactions so far, one chip per emoji with its count; pressing a chip adds the same reaction. */}
      <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
        {Object.entries($counts).map(([e, n]) => <Chip size="sm" onClick={() => react(e)}>{e} {n}</Chip>)}
      </div>
      {/* The quick row: onPick receives the chosen emoji; onMore runs when the "+" button is pressed and toggles the
          full picker below. */}
      <ReactionPicker onPick={react} onMore={() => $more = !$more} />
      {/* The full picker, shown only while the open flag is true:
          - autoFocus: the search box takes the focus, so the person can type "kalp" at once.
          - columns={8}: eight emoji per row.
          - onPick: the same `react` function.
          - storageKey: where recent emoji and the skin tone are remembered in the browser. */}
      {$more ? <EmojiPicker autoFocus columns={8} onPick={react} storageKey="chat.emoji" /> : null}
    </div>
  </Card>
}
