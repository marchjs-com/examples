// FamilyDinnerSplit: a realistic shared-expenses screen. Two families eat out together on holiday; the adults count
// as two shares and the children as one, the tip is chosen at the table, and the side card lists who pays what.
//
// What it shows:
// - `mode="shares"` with each person's `shares` weight (2 for an adult, 1 for a child); "Eşit" splits it equally.
// - `bind:total`, `bind:tip`, `bind:people`, `bind:mode`: our page owns the state; the "Fişi oku" button fills the bill
//   in as if it came from a receipt, and the people list can be edited on either side.
// - `onSplit({ subtotal, tip, total, parts, extra })`: every new split; we match `parts` to our people by `id` and
//   write the side card's lines (toFixed(2), so the numbers read the same in every language).
// - `labels`: every text in Turkish; weight(name), remove(name) and owes(name, amount) name each person's fields, the ×
//   button and the spoken amount for screen readers.
// - UI only: it divides a number; nothing is charged and no money moves.
// When to use it: holiday expense apps, a shared flat's bills page, a club's dinner sign-up.
import { BillSplitter, type SplitPerson, type BillSplit } from "march/calc"
import { Card, Button } from "march/ui"

export function FamilyDinnerSplit() {
  let $total = 0
  let $tip = 10
  let $mode: "equal" | "shares" = "shares"
  let $people: SplitPerson[] = [
    { id: "a1", name: "Ayten (Yılmazlar)", shares: 2 },
    { id: "a2", name: "Kemal (Yılmazlar)", shares: 2 },
    { id: "c1", name: "Ela (Yılmazlar)", shares: 1 },
    { id: "a3", name: "Gül (Demirler)", shares: 2 },
    { id: "c2", name: "Arda (Demirler)", shares: 1 },
  ]
  let $split: BillSplit | null = null
  // One line of the side card per person, found by id in the split's parts.
  const lines = () => $people.map((p) => ({ name: p.name, amount: $split?.parts.find((x) => x.id === p.id)?.amount ?? 0 }))
  return <div sx={{ flex: ["row", "wrap"], gap: 4 }} style={{ alignItems: "flex-start" }}>
    <div style={{ flex: "2 1 28rem" }}>
      <BillSplitter currency="TRY" bind:total={$total} bind:tip={$tip} bind:people={$people} bind:mode={$mode}
        onSplit={(s: BillSplit) => { $split = s }}
        labels={{ bill: "Restoran hesabı", tip: "Bahşiş", noTip: "Yok", mode: "Nasıl bölünsün", equal: "Eşit", shares: "Paya göre",
          roundUp: "Yukarı yuvarla", people: "Masadakiler", add: "Kişi ekle", person: (n: number) => `${n}. kişi`,
          name: (n: number) => `${n}. kişinin adı`, weight: (name: string) => `${name} payı`, remove: (name: string) => `${name} kişisini kaldır`,
          total: (a: string) => `Toplam ${a}`, tipAmount: (a: string) => `bahşiş dahil: ${a}`, extra: (a: string) => `yuvarlamadan +${a}`,
          owes: (name: string, a: string) => `${name} ${a} öder` }} />
    </div>
    <div style={{ flex: "1 1 16rem" }}>
      <Card title="Kim ne öder">
        <div sx={{ flex: "col", gap: 2 }}>
          <Button size="sm" variant="ghost" on:click={() => { $total = 4860 }}>Fişi oku (4 860 ₺)</Button>
          {/* A plain list: one line per person, in the order of the table. */}
          <ul sx={{ flex: "col", gap: 1 }}>
            {() => lines().map((l) => <li sx={{ text: "sm" }}>{`${l.name}: ${l.amount.toFixed(2)} ₺`}</li>)}
          </ul>
          <p sx={{ text: "sm", color: "muted" }}>{() => `Toplam: ${($split?.total ?? 0).toFixed(2)} ₺`}</p>
        </div>
      </Card>
    </div>
  </div>
}
