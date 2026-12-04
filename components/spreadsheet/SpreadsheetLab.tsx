// SpreadsheetLab: the full-featured Spreadsheet example; it uses every prop at least once.
//
// Props shown here: cells (bind:cells), onChange, rows, cols, functions, locale, currency, formulaBar, toolbar,
// statusBar, frozenRows, columnWidth, rowHeight, height, readonly, collab, history, contextMenu, onSelect, labels,
// motion, api and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SpreadsheetLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: motion={{ duration: 260, easing: "out" }} keeps the value ticks and the frame glide short; they stay on
// the motion engine, so reduced motion and "Stop all" apply.
import { Spreadsheet, type SpreadsheetApi, type SheetCells } from "march/office"
import { createCollab, memoryRoom } from "march/collab"
import { undoHistory } from "march/managers/undo"
import { Button, Toggle, UndoRedo } from "march/ui"

export function SpreadsheetLab() {
  let $cells: SheetCells = {
    A1: { v: "Ürün", s: { b: true } }, B1: { v: "Fiyat", s: { b: true } }, C1: { v: "KDV'li", s: { b: true } },
    A2: { v: "Defter" }, B2: { v: 120 }, C2: { f: "KDV(B2)", s: { fmt: "currency" } },
    A3: { v: "Kalem" }, B3: { v: 35.5 }, C3: { f: "KDV(B3)", s: { fmt: "currency" } },
    A4: { v: "Toplam", s: { b: true } }, B4: { f: "SUM(B2:B3)" }, C4: { f: "SUM(C2:C3)", s: { b: true, fmt: "currency" } },
  }
  let $range = "A1"
  let $changes = 0
  let $readonly = false
  // The undo history is ours, so an UndoRedo button pair outside the sheet can drive it.
  const history = undoHistory()
  // collab: one replica alone in a room is enough to show the prop; add a second replica for real collaboration.
  const room = memoryRoom()
  const collab = createCollab({ base: { cells: {} }, transport: room.join(), name: "Lab", color: "brand-green", history })
  let api: SpreadsheetApi | null = null
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* UndoRedo: undo / redo buttons driven by our history (the class is a hook for the tests). */}
      <UndoRedo history={history} size="sm" class="lab-history" />
      {/* api.set writes cells typed like in the grid (one undo step); the formulas recalculate. */}
      <Button size="sm" class="lab-raise" on:click={() => api?.set({ B2: "150", B3: "40" }, "Fiyat artışı")}>Fiyatları artır</Button>
      <Toggle bind:value={$readonly}>Salt okunur</Toggle>
    </div>
    {/* Every prop:
        - bind:cells / onChange: the cells out (here counted); collab: the shared document (cells seeds it when empty).
        - functions: KDV() is our own function next to SUM, IF, ROUND…; locale / currency: Turkish numbers, lira.
        - formulaBar, toolbar (only history and style tools), statusBar, contextMenu: the parts around the grid.
        - frozenRows: the header row stays in view; columnWidth / rowHeight / height / rows / cols: the size.
        - readonly: no editing; history: our undo stack; onSelect: the selected range; labels: our own texts.
        - motion: shorter animations; api: the sheet's controls; class: a hook for our CSS and the tests. */}
    <Spreadsheet class="lab-sheet" bind:cells={$cells} onChange={() => $changes++} collab={collab}
      functions={{ KDV: (args) => (typeof args[0] === "number" ? Math.round(args[0] * 1.2 * 100) / 100 : 0) }}
      locale="tr" currency="TRY" formulaBar toolbar={["history", "style"]} statusBar contextMenu
      frozenRows={1} columnWidth={{ A: 140, B: 110, C: 130 }} rowHeight={34} height={320} rows={30} cols={6}
      readonly={$readonly} history={history} onSelect={(r: string) => $range = r}
      labels={{ sheet: "Fiyat listesi", nameBox: "Hücre", sum: "Toplam", formats: { currency: "Lira" } }}
      motion={{ duration: 260, easing: "out" }} api={(a: SpreadsheetApi) => api = a} />
    <span class="lab-status" sx={{ text: "sm", color: "muted" }}>Seçim: {$range} · değişiklik: {$changes}</span>
  </div>
}
