// PizzaNight: the smallest fun BillSplitter — four friends, one pizza bill. Pick a tip, round up so nobody hunts for
// coins, and see what each friend owes.
//
// What it shows:
// - `total`: the bill before the tip; `tip`: the starting tip in percent; `tips`: the steps offered (0 is "none").
// - `people`: each friend has an `id` and a `name`; the Avatar draws their initials (or the emoji) next to the name.
// - `roundUp`: every part is rounded up to a whole lira; the line at the bottom shows how much extra that makes.
// - The parts always add up to the total to the cent (the leftover cents go to the largest remainders).
// - Not bound, so the splitter keeps its own state: names, people, tip and rounding can all be changed on the card.
// - UI only: it divides a number; nothing is charged and no money moves.
// - Motion: every part glides to its new value and a new person pops in; reduced motion makes them jump.
// When to use it: a party-planning page, a group chat mini app, a restaurant's "split the bill" screen.
import { BillSplitter, type SplitPerson } from "march/calc"

const FRIENDS: SplitPerson[] = [
  { id: "ece", name: "🍕 Ece" },
  { id: "baris", name: "🍕 Barış" },
  { id: "deniz", name: "🍕 Deniz" },
  { id: "selin", name: "🍕 Selin" },
]

export function PizzaNight() {
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "34rem" }}>
    <p sx={{ text: "lg" }}>Cuma pizza gecesi</p>
    <BillSplitter currency="TRY" total={1290} tip={10} tips={[0, 5, 10, 15]} people={FRIENDS} roundUp
      labels={{ bill: "Pizza hesabı", tip: "Bahşiş", noTip: "Yok", roundUp: "Bozuk para istemem", add: "Arkadaş ekle" }} />
  </div>
}
