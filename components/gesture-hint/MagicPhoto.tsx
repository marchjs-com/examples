// MagicPhoto: a creative, simple GestureHint. Two fingers open and close over a night-sky card until you touch it.
//
// What it shows and why: `repeat={Infinity}` makes the hint wait for the user instead of stopping after a few loops,
// `bind:open` lets the page reopen it, and `m:color` tints the hand, the ripple and the caption ring with a theme
// color. The first user press on the card closes the hint (that is `dismissOnInteract`, on by default).
import { Card, Button } from "march/ui"
import { GestureHint } from "march/touch"

export function MagicPhoto() {
  // Whether the hint is open. It is two-way bound below: the hint writes false when the user acts on the card, and the
  // "Bir daha" button writes true to show it again.
  let $show = true
  return <div sx={{ flex: "col", gap: 3, p: 4 }}>
    {/* - bind:open: the open state shared with the page.
        - gesture="pinch-out": two touch points move apart (zoom in).
        - repeat={Infinity}: keep looping until the user interacts.
        - caption: the sentence next to the card.
        - m:color: a color token for the hand's ink, ripple, trail and caption ring.
        The Card inside is the target, because no `target` prop is given. */}
    <GestureHint bind:open={$show} gesture="pinch-out" repeat={Infinity} caption="Yakınlaştırmak için iki parmakla açın" m:color="brand-purple">
      <Card title="🌌 Gece gökyüzü" subtitle="Dokununca ipucu kaybolur">
        <p sx={{ text: ["xl", "center"], p: 6 }}>✨ 🌙 ✨</p>
      </Card>
    </GestureHint>
    {/* Shows the hint again after it was dismissed. */}
    <Button size="sm" on:click={() => $show = true}>Bir daha</Button>
  </div>
}
