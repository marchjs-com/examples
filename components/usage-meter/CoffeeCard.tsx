import { UsageMeter } from "march/app"
import { Button } from "march/ui"

// A coffee loyalty card: the creative, minimal use of UsageMeter.
// One resource needs only `label`, `used` and `limit`. Each coffee moves the bar on a spring (the motion engine), and
// past the thresholds (75 % and 90 % by default) the bar, the numbers and a badge turn warn and then danger: here
// that means "almost a free coffee". format="number" writes every digit (the default "count" shortens 12,000 to 12K).

export function CoffeeCard() {
  let $cups = 6
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* labels: our own words; `left` and `full` get the formatted amount and replace "3 left" / "Limit reached". */}
    <UsageMeter label="Kahve kartı" used={() => $cups} limit={10} format="number" upgrade={false}
      labels={{ left: (n: string) => `Bedava kahveye ${n} fincan`, full: "Bir sonraki bizden!" }} />
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button variant="primary" on:click={() => { $cups = Math.min(10, $cups + 1) }}>☕ Bir kahve</Button>
      <Button variant="ghost" on:click={() => { $cups = 0 }}>Kartı yenile</Button>
    </div>
  </div>
}
