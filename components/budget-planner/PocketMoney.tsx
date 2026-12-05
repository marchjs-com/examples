// PocketMoney: the smallest fun BudgetPlanner — a kid's weekly pocket money. Sweets, a comic, the bus card and the
// piggy bank share 500 lira; the donut shows the slices, the bar fills up and turns orange near the end.
//
// What it shows:
// - `income` and `items`: the starting numbers. Not bound, so the planner keeps its own copy: rows can be renamed,
//   changed, added and removed right on the card.
// - `items` rows have an `id`, a `label`, an `amount` and an optional `color` token (the piggy bank is green).
// - `warnAt={0.8}`: the bar turns to its warning colour once 80 % of the money is planned (default 90 %), and to danger
//   past 100 %.
// - `currency="TRY"`: every figure as Turkish lira, in the page's language.
// - UI only: it adds up what is typed in; no account is read and no money moves.
// - Motion: figures glide, slices turn, a new row slides in; reduced motion (or motion="none") shows them at once.
// When to use it: a family app's kids corner, a classroom lesson on budgeting, a savings game.
import { BudgetPlanner, type BudgetItem } from "march/calc"

const WEEK: BudgetItem[] = [
  { id: "sweets", label: "🍬 Şeker", amount: 120 },
  { id: "comic", label: "📚 Çizgi roman", amount: 150 },
  { id: "bus", label: "🚌 Otobüs kartı", amount: 100 },
  { id: "piggy", label: "🐷 Kumbara", amount: 80, color: "brand-green" },
]

export function PocketMoney() {
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "44rem" }}>
    <p sx={{ text: "lg" }}>Bu haftanın harçlığı</p>
    <BudgetPlanner currency="TRY" income={500} items={WEEK} warnAt={0.8}
      labels={{ income: "Haftalık harçlık", spent: "Planlanan", left: "Kalan", over: "Harçlık yetmiyor", add: "Bir şey ekle", newItem: "Yeni şey" }} />
  </div>
}
