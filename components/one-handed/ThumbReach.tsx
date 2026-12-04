// ThumbReach: a creative, simple OneHanded. A thumb map: the guide colors the screen by how easy it is to reach.
//
// What it shows and why: the stars at the top are far from the thumb. Double-tap the handle or press the floating
// button, the screen slides down and the stars land in the easy zone. The guide (`guide`) paints the zones, so you
// can see why the layout moves.
import { Button } from "march/ui"
import { OneHanded } from "march/touch"

export function ThumbReach() {
  // Whether one-handed mode is on (two-way bound) and how many stars were collected.
  let $on = false
  let $stars = 0
  // The wrapper's height is the "screen" for OneHanded.
  return <div style={{ height: "420px" }}>
    {/* - bind:active: the mode state, so the text below can say where we are.
        - guide: draws the thumb-zone heat (easy, ok and hard reach) over the screen.
        - button: a floating toggle at the bottom end corner.
        - side="end": the narrowed app leans toward the end side.
        - labels: replaces the text of the "back" hint at the top with our own words. */}
    <OneHanded bind:active={$on} guide button side="end" labels={{ hint: "Yukarı dön" }}>
      <div sx={{ flex: "col", gap: 3, p: 4 }}>
        <div sx={{ flex: ["row", "between"], gap: 2 }}>
          <Button size="sm" on:click={() => $stars++}>⭐ Topla</Button>
          <Button size="sm" on:click={() => $stars++}>🌟 Topla</Button>
        </div>
        <p sx={{ text: ["xl", "center"], p: 6 }}>{() => `${$stars} yıldız`}</p>
        <p sx={{ text: ["sm", "center"], color: "muted" }}>{() => ($on ? "Şimdi üstteki yıldızlar başparmağın altında." : "Üstteki yıldızlar uzak: tek el modunu açın.")}</p>
      </div>
    </OneHanded>
  </div>
}
