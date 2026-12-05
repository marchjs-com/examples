// BananaScale: the smallest fun UnitConverter — how many bananas tall is a giraffe? We give the converter our own,
// silly units of length (a banana, a cat, a city bus, a giraffe) next to the metre, and it converts between them with
// the same exact maths it uses for kilometres and miles.
//
// What it shows:
// - `units` replaces the built-in list: each Unit has an id, a dimension, a symbol, a name and a `factor` (its size in
//   the dimension's base unit: metres for length). No `system` means it belongs to both metric and imperial lists.
// - `dimensions={["length"]}`: a single dimension hides the dimension picker, so the card stays small.
// - `from` / `to` / `value` set the starting pair: 1 giraffe in bananas. They are not bound here, so the converter
//   keeps its own state (the swap button, the pickers and the amount still work).
// - `precision={3}`: three significant digits are plenty for bananas.
// - The table under the result lists the amount in every other unit; pressing a row makes it the target.
// - Motion: the result glides to its new value and the swap icon turns; reduced motion makes both jump.
// When to use it: a playful science-museum kiosk, a kids' maths page, a "how big is it really?" blog widget.
import { UnitConverter } from "march/calc"
import type { Unit } from "march/app"

// Our own units: sizes in metres (rough, but fun). Names are shown as written (they are already Turkish).
const FUN: Unit[] = [
  { id: "m", dimension: "length", symbol: "m", name: "Metre", factor: 1 },
  { id: "banana", dimension: "length", symbol: "🍌", name: "Muz", factor: 0.18 },
  { id: "cat", dimension: "length", symbol: "🐈", name: "Kedi", factor: 0.46 },
  { id: "bus", dimension: "length", symbol: "🚌", name: "Şehir otobüsü", factor: 12 },
  { id: "giraffe", dimension: "length", symbol: "🦒", name: "Zürafa", factor: 5.5 },
]

export function BananaScale() {
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "34rem" }}>
    <p sx={{ text: "sm", color: "muted" }}>Bir zürafa kaç muz boyunda? Birimleri değiştir, otobüsü de dene.</p>
    {/* labels: our own words for the amount field, the two pickers and the swap button (screen readers read them). */}
    <UnitConverter units={FUN} dimensions={["length"]} from="giraffe" to="banana" value={1} precision={3}
      labels={{ amount: "Kaç tane", from: "Neyden", to: "Neye", swap: "Yer değiştir", table: "Hepsiyle karşılaştır" }} />
  </div>
}
