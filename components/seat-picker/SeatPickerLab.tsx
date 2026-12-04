import { SeatPicker, seatRow, seatRows, seatTable, type SeatPlan, type SeatStatus, type SeatInfo, type SeatSummary } from "march/location"
import { Badge, Button } from "march/ui"

// SeatPickerLab: every SeatPicker prop in one place, the full-featured reference example.
// Props used: plan (built with seatRow, seatRows, seatTable and shapes), value + onChange, status (live), max,
// minTogether, gapRule, isDisabled, currency, locale, formatPrice, legend, summary, controls, minimap, zoomOnSection,
// maxZoom, tooltip, rowLabels, seatShape, height, label, labels, motion, announce, onReject, disabled, readonly,
// color, class.
// Use it to look up a prop and as the fixture SeatPickerLab.test.tsx checks.

const plan: SeatPlan = {
  categories: [{ id: "gold", name: "Altın", price: 900, color: "brand-gold" }, { id: "hall", name: "Salon", price: 400, color: "brand-blue" }],
  // Shapes are drawn under the seats: a stage with a curved front and an exit sign.
  shapes: [{ kind: "stage", x: 260, y: 24, w: 300, h: 44, label: "Sahne", shape: "arc" }, { kind: "exit", x: 20, y: 300, w: 44, h: 18, label: "Çıkış" }],
  sections: [
    // seatRow: one straight row, an aisle after seat 4, a wheelchair place (1) and its companion seat (2).
    { id: "gold", name: "Altın", category: "gold", rows: [seatRow({ label: "A", count: 8, x: 260, y: 100, gaps: [4], accessible: [1], companion: [2] })] },
    // seatRows: rows B and C on an arc; seatTable: a table of four that is only sold whole.
    { id: "hall", name: "Salon", category: "hall", rows: seatRows({ labels: "BC", count: 10, x: 260, y: 160, curve: 500 }), tables: [seatTable({ id: "t1", label: "1", x: 470, y: 260, chairs: 4, whole: true })] },
  ],
}

export function SeatPickerLab() {
  let $seats: string[] = ["B-5"]
  let $live: Record<string, SeatStatus> = { "C-3": "taken" }
  let $log = "—"
  let $locked = false
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* The lab-… classes are hooks for SeatPickerLab.test.tsx. */}
      <Button class="lab-take" size="sm" on:click={() => { $live = { ...$live, "B-5": "taken" } }}>B-5'i başkası alsın</Button>
      <Button class="lab-lock" size="sm" variant="ghost" pressed={$locked} on:click={() => { $locked = !$locked }}>Kilitle</Button>
      <Badge class="lab-log" tone="info">{$log}</Badge>
    </div>
    {/* SeatPicker props, one idea each:
        - value + onChange: a controlled pick (bind:value works the same).
        - status: live states; a picked seat that turns taken flashes and leaves the pick (button above).
        - max={4}, minTogether={2} (a hint when picked seats are apart), gapRule="warn" (a note for a single gap).
        - isDisabled: our own rule, C-10 is shown as blocked.
        - currency / locale / formatPrice: prices; formatPrice wins over the Intl currency.
        - legend: both parts; summary: our own line from { count, total }.
        - controls, minimap, zoomOnSection, maxZoom: zoom buttons and "fit", a minimap while zoomed in, a press on a
          section glides to it, at most 4×.
        - tooltip: our own text; rowLabels: row names at both ends; seatShape="square"; height in px.
        - label + labels: the plan's name and every text (row and table names, states, notes).
        - motion: a faster glide and a shorter entrance stagger (false would turn everything off).
        - announce: our own handler for spoken messages (default: the app's announcer).
        - onReject: a refused pick with its reason ("unavailable", "max", "gap").
        - disabled={$locked}: nothing can be picked (the plan can still be explored); readonly works the same.
        - color: the theme token of picked seats; class: our hook. */}
    <SeatPicker class="lab-seats" plan={plan} value={$seats} onChange={(ids: string[]) => { $seats = ids; $log = `seçim: ${ids.join(", ") || "yok"}` }}
      status={$live} max={4} minTogether={2} gapRule="warn" isDisabled={(s) => s.id === "C-10"}
      currency="TRY" locale="tr-TR" formatPrice={(n: number) => `${n} ₺`} legend={["categories", "states"]}
      summary={(s: SeatSummary) => <span class="lab-total">{`${s.count} koltuk · ${s.total} ₺`}</span>}
      controls={["zoom", "fit"]} minimap zoomOnSection maxZoom={4}
      tooltip={(i: SeatInfo) => `${i.row ?? i.table} · ${i.seat.label} · ${i.price} ₺`} rowLabels seatShape="square" height={320}
      label="Laboratuvar salonu" labels={{ row: (l: string) => `Sıra ${l}`, table: (l: string) => `Masa ${l}`, selected: "seçildi", deselected: "bırakıldı", max: (n: number) => `En çok ${n} koltuk`, states: { taken: "dolu", held: "ayrılmış", selected: "seçili" } }}
      motion={{ glide: 300, stagger: 30 }} announce={(text: string) => { $log = text }}
      onReject={(i: SeatInfo, why: string) => { $log = `reddedildi: ${i.seat.id} (${why})` }}
      disabled={$locked} readonly={false} color="brand-pink" />
  </div>
}
