// CoffeeStamp: a creative, simple TextOnPath. A round coffee-shop stamp whose words turn slowly around a cup.
//
// What it shows and why: a spinning circle badge is the most recognisable use of text on a path. `shape="circle"`
// bends the text into a ring, `repeat` fills the ring with the words twice (joined by `separator`) and
// `animation="spin"` turns it. The cup in the middle is ordinary content placed over the drawing.
// The whole badge is one image for screen readers, named by `label`, so the repeated words are read only once.
import { Button } from "march/ui"
import { TextOnPath } from "march/text"

export function CoffeeStamp() {
  // Whether the stamp turns the other way, to show that `reverse` can change while it runs.
  let $reverse = false
  return <div sx={{ flex: "col", gap: 3, p: 4 }}>
    {/* The wrapper is the size of the badge (a circle is at most 16 rem wide) and holds the cup in its centre. */}
    <div style={{ position: "relative", width: "14rem" }}>
      {/* - shape="circle": a ring; on a circle the text starts at the left (align "start" is the default there).
          - repeat={2} + separator: the words twice around the ring, separated by a coffee bean.
          - animation="spin" + duration: one full turn every 20 s; keep it slow near reading text.
          - reverse: an accessor, so the button below flips the direction.
          - fontSize: in the drawing's own units (the circle box is 400 x 400), so it scales with the badge.
          - label: the accessible name; without it the text itself would be used.
          With reduced motion (or motion={false}) the badge stands still. */}
      <TextOnPath text="TAZE ÇEKİLMİŞ KAHVE" shape="circle" repeat={2} separator=" ☕ " animation="spin" duration={20000}
        reverse={() => $reverse} fontSize={34} label="Taze çekilmiş kahve" />
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", display: "grid", placeItems: "center", fontSize: "3rem" }}>☕</div>
    </div>
    <Button size="sm" on:click={() => $reverse = !$reverse}>Ters çevir</Button>
  </div>
}
