// BudgetPlannerLab: the full-featured BudgetPlanner example; it uses every prop at least once.
//
// Props shown here: income + setIncome (through bind:income), items + setItems (through bind:items), currency,
// editable, chart, warnAt, onSummary, labels (income, spent, left, over, add, newItem, name, amount, remove, chart,
// share), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// BudgetPlannerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
// UI only: the planner adds up the numbers typed in; no account is read and no money moves.
import { BudgetPlanner, type BudgetItem, type BudgetSummary } from "march/calc"
import { Segmented, Toggle, Slider, Button } from "march/ui"

const START: BudgetItem[] = [
  { id: "rent", label: "Kira", amount: 4000 },
  { id: "food", label: "Mutfak", amount: 3000, color: "brand-green" },
  { id: "fun", label: "Eğlence", amount: 1000 },
]

export function BudgetPlannerLab() {
  // The planner's state, bound both ways.
  let $income = 10000
  let $items: BudgetItem[] = START.map((x) => ({ ...x }))
  // The panel.
  let $currency = "TRY"
  let $editable = true
  let $chart = true
  let $warnAt = 75
  let $still = false
  // onSummary's last report, rounded so it reads the same in every language.
  let $status = ""
  return <div class="lab-budget-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Para birimi" bind:value={$currency}
        options={[{ value: "TRY", label: "₺ TRY" }, { value: "EUR", label: "€ EUR" }, { value: "USD", label: "$ USD" }]} />
      <Toggle label="Düzenlenebilir" bind:value={$editable} />
      <Toggle label="Halka grafik" bind:value={$chart} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <div style={{ maxWidth: "18rem" }}>
      <Slider aria-label="Uyarı eşiği" min={50} max={100} step={5} bind:value={$warnAt} format={(v: number) => `%${v}`} />
    </div>
    <p sx={{ text: "sm", color: "muted" }} role="status">{() => `Durum: ${$items.length} satır · ${$status}`}</p>
    {/* The props, group by group:
        - income / items (both bound): the period's income and the spending rows { id, label, amount, color? }.
        - currency: an ISO 4217 code for every figure. chart: the donut of shares (what is left is its own slice).
        - editable: false shows the figures only (no inputs, no add or remove).
        - warnAt: the share of income (0–1) from which the bar warns; past 100 % it turns to danger.
        - onSummary: every new { income, spent, left, share }.
        - labels: every text; name(n), amount(name) and remove(name) name each row's fields and its × button.
        - motion: false / "none" makes figures jump and rows appear at once (reduced motion does the same).
        - class: our class on the root (the tests find the Lab by it).
        `editable` decides how each row is drawn when the row appears, so the block below redraws the planner when
        the switch changes; every other prop is live. */}
    {() => {
      const editable = $editable
      return <BudgetPlanner class="lab-budget" bind:income={$income} bind:items={$items} currency={() => $currency}
        editable={editable} chart={() => $chart} warnAt={() => $warnAt / 100}
        onSummary={(s: BudgetSummary) => { $status = `harcanan ${Math.round(s.spent)} · kalan ${Math.round(s.left)} · pay %${Math.round(s.share * 100)}` }}
        motion={() => ($still ? "none" : true)}
        labels={{ income: "Gelir", spent: "Harcanan", left: "Kalan", over: "Bütçe aşıldı", add: "Satır ekle", newItem: "Yeni kalem",
          name: (n: number) => `${n}. satırın adı`, amount: (name: string) => `${name} tutarı`, remove: (name: string) => `${name} satırını kaldır`,
          chart: "Gelirin dağılımı", share: (p: string) => `Gelirin ${p} kadarı harcandı` }} />
    }}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" variant="ghost" on:click={() => { $items = $items.map((x) => (x.id === "fun" ? { ...x, amount: 5000 } : x)) }}>Fazla harca</Button>
      <Button size="sm" variant="ghost" on:click={() => { $income = 10000; $items = START.map((x) => ({ ...x })) }}>Başa dön</Button>
    </div>
  </div>
}
