// PizzaToppings: the smallest useful TransferList — build a pizza from a shelf of toppings, at most five.
//
// What it shows:
// - `items` is the whole shelf: `{ key, label, icon }` per topping. The component splits it into two lists itself:
//   what is still on the shelf (left) and what is on the pizza (right).
// - `bind:value` holds only the keys on the pizza, in their order. Drag the toppings on the right into the order they
//   go on (or Alt + ↑ / ↓ on a focused row): the order is part of the value.
// - `max={5}`: a sixth topping is refused, the move buttons switch off, and a screen reader hears why.
// When to use it: picking several things out of a known set where the chosen ones have an order (a playlist, a
// route, columns of a report) or simply need to be seen side by side with what is left.
import { TransferList } from "march/entry"

const TOPPINGS = [
  { key: "mozz", label: "Mozzarella", icon: "🧀" },
  { key: "tomato", label: "Domates", icon: "🍅" },
  { key: "mush", label: "Mantar", icon: "🍄" },
  { key: "olive", label: "Zeytin", icon: "🫒" },
  { key: "pepper", label: "Biber", icon: "🫑" },
  { key: "corn", label: "Mısır", icon: "🌽" },
  { key: "basil", label: "Fesleğen", icon: "🌿" },
  { key: "pine", label: "Ananas", icon: "🍍" },
]

export function PizzaToppings() {
  // The value: the keys of the toppings on the pizza, in order. One signal; the component writes it back.
  let $pizza: string[] = ["mozz", "tomato"]
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* labels renames the two lists (every text of the component can be replaced the same way). height keeps both
        lists short; on a narrow screen they stack and the arrows turn downwards by themselves. */}
    <TransferList items={TOPPINGS} bind:value={$pizza} max={5} height={220}
      labels={{ available: "Raf", chosen: "Pizzada" }} />
    {/* The value read back: the icons in the order they go on. */}
    <p sx={{ text: "lg" }}>{() => $pizza.map((k) => TOPPINGS.find((t) => t.key === k)?.icon).join(" ") || "Boş hamur"}</p>
  </div>
}
