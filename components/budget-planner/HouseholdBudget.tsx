// HouseholdBudget: a realistic family budget screen. The household's monthly income and its spending rows live in our
// page's signals; the planner edits them, and a side card turns the figures into short sentences and quick actions.
//
// What it shows:
// - `bind:income` and `bind:items`: every edit in the planner (a name, an amount, a new or removed row) is written back
//   to our signals, and our buttons can change the rows too ("Kira %10 arttı").
// - `onSummary({ income, spent, left, share })`: the planner's sums, reported on every change; we keep them for the
//   side card (rounded with Math.round, so the sentence reads the same in every language).
// - `labels`: Turkish words for every part, including name(n), amount(name) and remove(name), which name each row's
//   fields and its × button for screen readers ("Kira tutarı", "Kira satırını kaldır").
// - UI only: the planner adds up what the family types in; no bank account is read, no money moves, and nothing here
//   is a recommendation.
// - Keyboard: every field and button is in the tab order; the donut has a title and a data table for screen readers.
// When to use it: household apps, a shared flat's expenses page, a student's monthly plan.
import { BudgetPlanner, type BudgetItem, type BudgetSummary } from "march/calc"
import { Card, Button, Badge } from "march/ui"

export function HouseholdBudget() {
  let $income = 62000
  let $items: BudgetItem[] = [
    { id: "rent", label: "Kira", amount: 22000 },
    { id: "market", label: "Market", amount: 14000 },
    { id: "bills", label: "Faturalar", amount: 5500 },
    { id: "school", label: "Okul servisi", amount: 4000 },
    { id: "transport", label: "Ulaşım", amount: 3500 },
    { id: "fun", label: "Hafta sonu", amount: 4000 },
  ]
  let $sum: BudgetSummary | null = null
  // Raise one row by a percentage, through the bound signal.
  const raise = (id: string, pct: number) => { $items = $items.map((x) => (x.id === id ? { ...x, amount: Math.round(x.amount * (1 + pct / 100)) } : x)) }
  return <div sx={{ flex: ["row", "wrap"], gap: 4 }} style={{ alignItems: "flex-start" }}>
    <div style={{ flex: "2 1 30rem" }}>
      <BudgetPlanner currency="TRY" bind:income={$income} bind:items={$items} onSummary={(s: BudgetSummary) => { $sum = s }}
        labels={{ income: "Aylık gelir", spent: "Harcanan", left: "Kalan", over: "Gelirin üstünde", add: "Kalem ekle", newItem: "Yeni kalem",
          name: (n: number) => `${n}. kalemin adı`, amount: (name: string) => `${name} tutarı`, remove: (name: string) => `${name} satırını kaldır`,
          chart: "Gelir nereye gidiyor", share: (p: string) => `Gelirin ${p} kadarı planlandı` }} />
    </div>
    <div style={{ flex: "1 1 16rem" }}>
      <Card title="Ay sonu özeti">
        <div sx={{ flex: "col", gap: 2 }}>
          {() => ($sum ? <p sx={{ text: "sm" }}>{`Gelirin %${Math.round($sum.share * 100)} kadarı planlandı; ay sonunda ${Math.round($sum.left)} ₺ kalıyor.`}</p> : null)}
          {() => ($sum && $sum.left < 0 ? <Badge tone="danger">Plan gelirden büyük</Badge> : <Badge tone="success">Plan gelire sığıyor</Badge>)}
          <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
            <Button size="sm" variant="ghost" on:click={() => raise("rent", 10)}>Kira %10 arttı</Button>
            <Button size="sm" variant="ghost" on:click={() => { $income = $income + 5000 }}>Prim geldi (+5 000)</Button>
          </div>
        </div>
      </Card>
    </div>
  </div>
}
