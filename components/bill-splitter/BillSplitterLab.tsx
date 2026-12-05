// BillSplitterLab: the full-featured BillSplitter example; it uses every prop at least once.
//
// Props shown here: total + setTotal (bind:total), tip + setTip (bind:tip), tips, people + setPeople (bind:people),
// mode + setMode (bind:mode), roundUp + setRoundUp (bind:roundUp), currency, editable, onSplit, labels (bill, tip,
// noTip, mode, equal, shares, roundUp, people, add, person, name, weight, remove, total, tipAmount, extra, owes),
// motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// BillSplitterLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
// UI only: the splitter divides a number; nothing is charged and no money moves.
import { BillSplitter, type SplitPerson, type BillSplit } from "march/calc"
import { Segmented, Toggle, Button } from "march/ui"

const START: SplitPerson[] = [
  { id: "ayse", name: "Ayşe", shares: 2 },
  { id: "mert", name: "Mert", shares: 2 },
  { id: "can", name: "Can", shares: 1 },
]

export function BillSplitterLab() {
  // The splitter's state, bound both ways.
  let $total = 1000
  let $tip = 0
  let $people: SplitPerson[] = START.map((p) => ({ ...p }))
  let $mode: "equal" | "shares" = "equal"
  let $roundUp = false
  // The panel.
  let $currency = "TRY"
  let $editable = true
  let $manyTips = false
  let $still = false
  // onSplit's last split, with toFixed so it reads the same in every language.
  let $status = ""
  return <div class="lab-split-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Para birimi" bind:value={$currency}
        options={[{ value: "TRY", label: "₺ TRY" }, { value: "EUR", label: "€ EUR" }, { value: "JPY", label: "¥ JPY" }]} />
      <Toggle label="Düzenlenebilir" bind:value={$editable} />
      <Toggle label="Daha çok bahşiş adımı" bind:value={$manyTips} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <p sx={{ text: "sm", color: "muted" }} role="status">{() => `Durum: ${$mode} · ${$status}`}</p>
    {/* The props, group by group:
        - total / tip / people / mode / roundUp (all bound): the bill, the tip %, the people { id, name, shares? },
          "equal" or "shares", and rounding every part up to a whole unit.
        - tips: the tip steps (0 shows labels.noTip); an empty list hides the tip.
        - currency: an ISO 4217 code; its minor units decide the rounding (JPY has none).
        - editable: names, weights, add and remove; false shows names and amounts only.
        - onSplit: every new { subtotal, tip, total, parts: { id, amount }[], extra }.
        - labels: every text; person(n) names a new person, owes(name, amount) is the spoken amount of each row.
        - motion: false / "none" makes parts jump and people appear at once (reduced motion does the same).
        - class: our class on the root (the tests find the Lab by it).
        `editable` decides how each person's row is drawn when it appears, so the block below redraws the splitter
        when the switch changes; every other prop is live. */}
    {() => {
      const editable = $editable
      return <BillSplitter class="lab-split" bind:total={$total} bind:tip={$tip} bind:people={$people} bind:mode={$mode} bind:roundUp={$roundUp}
        tips={() => ($manyTips ? [0, 5, 10, 12.5, 15, 20] : [0, 10, 15, 20])} currency={() => $currency} editable={editable}
        onSplit={(s: BillSplit) => { $status = `parçalar: ${s.parts.map((p) => p.amount.toFixed(2)).join(" / ")} · toplam ${s.total.toFixed(2)} · fark ${s.extra.toFixed(2)}` }}
        motion={() => ($still ? "none" : true)}
        labels={{ bill: "Hesap", tip: "Bahşiş", noTip: "Yok", mode: "Bölüşme şekli", equal: "Eşit", shares: "Paya göre", roundUp: "Yukarı yuvarla",
          people: "Kişiler", add: "Kişi ekle", person: (n: number) => `${n}. kişi`, name: (n: number) => `${n}. kişinin adı`,
          weight: (name: string) => `${name} payı`, remove: (name: string) => `${name} kişisini kaldır`,
          total: (a: string) => `Toplam ${a}`, tipAmount: (a: string) => `bahşiş dahil ${a}`, extra: (a: string) => `yuvarlamadan +${a}`,
          owes: (name: string, a: string) => `${name} ${a} öder` }} />
    }}
    <Button size="sm" variant="ghost" on:click={() => { $total = 1000; $tip = 0; $mode = "equal"; $roundUp = false; $people = START.map((p) => ({ ...p })) }}>Başa dön</Button>
  </div>
}
