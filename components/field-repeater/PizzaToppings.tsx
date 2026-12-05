// PizzaToppings: a playful FieldRepeater — build a pizza one topping at a time; each row is a topping and how much.
//
// What it shows:
// - The value is an array of records ({ topping, amount }); bind:value keeps it in our signal.
// - The children function draws one row: `row()` is the row's record (an accessor), `set({ … })` merges a change into
//   it. Here a Segmented picks the amount and a Select the topping.
// - `template` is what a new row starts from; `max={5}` switches Add off with a hint at five toppings.
// - New rows rise in and get the focus; removed ones fade and the rest glide up (the motion engine).
// When to use it: any "add another …" list where each item has a few fields.
import { FieldRepeater } from "march/entry"
import { Segmented, Select } from "march/ui"

type Topping = { topping: string; amount: string }
const TOPPINGS = [{ value: "🍄", label: "🍄 Mantar" }, { value: "🫒", label: "🫒 Zeytin" }, { value: "🌶️", label: "🌶️ Biber" }, { value: "🧀", label: "🧀 Peynir" }, { value: "🍅", label: "🍅 Domates" }]
const AMOUNTS = [{ value: "az", label: "Az" }, { value: "orta", label: "Orta" }, { value: "bol", label: "Bol" }]

export function PizzaToppings() {
  let $toppings: Topping[] = [{ topping: "🧀", amount: "bol" }]
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "32rem" }}>
    {/* The pizza: one emoji per topping, more of them for "bol". */}
    <div style={{ fontSize: "2rem", textAlign: "center" }}>{() => "🍕 " + $toppings.map((t) => t.topping.repeat(t.amount === "bol" ? 3 : t.amount === "orta" ? 2 : 1)).join(" ")}</div>
    <FieldRepeater bind:value={$toppings} template={{ topping: "🍄", amount: "orta" }} max={5}
      labels={{ add: "Malzeme ekle", row: (n: number) => `Malzeme ${n}`, list: "Malzemeler" }}>
      {(row: () => Topping, set: (part: Partial<Topping>) => void) => [
        <Select value={row().topping} onChange={(topping: string) => set({ topping })} options={TOPPINGS} aria-label="Malzeme" />,
        <Segmented value={row().amount} onChange={(amount: string) => set({ amount })} options={AMOUNTS} aria-label="Miktar" />,
      ]}
    </FieldRepeater>
  </div>
}
