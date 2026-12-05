// BirthdayCake: the smallest fun EmojiBurst — press the cake to blow out a candle, and party emoji burst all around.
//
// What it shows:
// - EmojiBurst wraps its child (here a Button) and bursts when the child is pressed (trigger "press", the default).
//   The child's own on:click still runs, at once: the burst never delays it.
// - emoji: the pieces, taken in turn; spread={360}: all round instead of the default upward fan; count: how many.
// - The pieces live in the fx layer above the page and clean themselves up; under reduced motion there is no burst.
// - The meaning is in the text (candles left), the burst only adds joy.
// When to use it: small celebrations — a like, a wish sent, a goal reached.
import { EmojiBurst } from "march/animation"
import { Button } from "march/ui"

export function BirthdayCake() {
  let $candles = 5
  return <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "center", textAlign: "center" }}>
    <EmojiBurst emoji={["🎉", "🎈", "🎂", "✨", "🥳"]} spread={360} count={18} distance={130}>
      <Button variant="ghost" size="lg" aria-label="Mum üfle" on:click={() => { $candles = Math.max(0, $candles - 1) }}>
        <span aria-hidden="true" style={{ fontSize: "3rem", lineHeight: 1 }}>🎂</span>
      </Button>
    </EmojiBurst>
    <p aria-live="polite">{() => ($candles > 0 ? `Üflenecek ${$candles} mum kaldı` : "İyi ki doğdun! 🎉")}</p>
    <Button size="sm" variant="ghost" on:click={() => { $candles = 5 }}>Mumları yeniden yak</Button>
  </div>
}
