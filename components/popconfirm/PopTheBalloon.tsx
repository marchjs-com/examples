// PopTheBalloon: the smallest fun Popconfirm — balloons that ask "Pop it?" before they pop.
//
// What it shows:
// - The trigger is the child: any Button or IconButton. Popconfirm adds the ARIA (aria-haspopup, aria-expanded) and
//   opens a small panel beside it.
// - title is the question; without tone="danger" the Confirm button is the primary one and gets the focus first.
// - labels.confirm / labels.cancel rename the two buttons.
// - Escape or a press outside closes it (that counts as "cancel"), and focus goes back to the balloon.
// When to use it: a light "are you sure?" for small actions on one item, where a full dialog would be too much.
import { Popconfirm } from "march/confirm"
import { Button } from "march/ui"

const BALLOONS = ["🎈", "🎈", "🎈", "🎈", "🎈"]

export function PopTheBalloon() {
  // Which balloons are popped (by index).
  let $popped: number[] = []
  return <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "flex-start" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {BALLOONS.map((b, i) => (
        // Each balloon is its own Popconfirm with a Button as the trigger. placement="bottom" opens the question
        // under it; onConfirm records the pop.
        <Popconfirm title="Patlatalım mı?" placement="bottom" labels={{ confirm: "Patlat!", cancel: "Kalsın" }}
          onConfirm={() => { $popped = [...$popped, i] }}>
          <Button variant="ghost" disabled={() => $popped.includes(i)} aria-label={`Balon ${i + 1}`} style={{ fontSize: "2rem" }}>
            {() => ($popped.includes(i) ? "💥" : b)}
          </Button>
        </Popconfirm>
      ))}
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `${$popped.length} / ${BALLOONS.length} balon patladı`}</p>
  </div>
}
