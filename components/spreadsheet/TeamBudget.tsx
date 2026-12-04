// TeamBudget: a real-life Spreadsheet example: a quarterly budget two people edit together.
//
// What it shows: two sheets on one march/collab room inside this page (in an app each person has one sheet and the
// room is a WebSocket or a BroadcastChannel). Edit a cell on the left: it appears on the right, the totals recalculate
// on both sides, and each sheet draws the other person's selection with their name.
// When to use this pattern: shared budgets, planning tables, sign-up sheets: any table more than one person fills in.
//
// How it works: createCollab makes one replica per person. A Spreadsheet with `collab` writes every cell as its own
// field ("last writer wins per cell"), so two people editing different cells never overwrite each other. Undo
// (Ctrl+Z) takes back only your own edits. `memoryRoom({ latency })` connects replicas inside one page with a delay,
// so you can see the sync happen; swap it for broadcastTransport("budget") or socketTransport(ws) in a real app.
//
// Animation: a cell changed by the other person flashes; recalculated values tick. All on the motion engine.
import { Spreadsheet, type SheetCells } from "march/office"
import { createCollab, memoryRoom } from "march/collab"

// The starting sheet: costs per quarter, a total column and a total row. The first replica seeds the room with it.
const START: SheetCells = {
  A1: { v: "Kalem", s: { b: true } }, B1: { v: "Ç1", s: { b: true, align: "end" } }, C1: { v: "Ç2", s: { b: true, align: "end" } },
  D1: { v: "Ç3", s: { b: true, align: "end" } }, E1: { v: "Toplam", s: { b: true, align: "end" } },
  A2: { v: "Maaşlar" }, B2: { v: 420000 }, C2: { v: 420000 }, D2: { v: 455000 },
  A3: { v: "Sunucular" }, B3: { v: 38000 }, C3: { v: 41500 }, D3: { v: 47000 },
  A4: { v: "Etkinlikler" }, B4: { v: 12000 }, C4: { v: 0 }, D4: { v: 26000 },
  A5: { v: "Toplam", s: { b: true } },
  B5: { f: "SUM(B2:B4)", s: { b: true } }, C5: { f: "SUM(C2:C4)", s: { b: true } }, D5: { f: "SUM(D2:D4)", s: { b: true } },
  E2: { f: "SUM(B2:D2)", s: { fmt: "currency" } }, E3: { f: "SUM(B3:D3)", s: { fmt: "currency" } }, E4: { f: "SUM(B4:D4)", s: { fmt: "currency" } },
  E5: { f: "SUM(E2:E4)", s: { b: true, fmt: "currency", fill: "primary-soft" } },
}

export function TeamBudget() {
  // One room, two people. name and color travel as presence; the color is a theme token.
  const room = memoryRoom({ latency: 150 })
  const ayse = createCollab({ base: { cells: {} }, transport: room.join(), name: "Ayşe", color: "brand-blue" })
  const mert = createCollab({ base: { cells: {} }, transport: room.join(), name: "Mert", color: "brand-orange" })
  return <div sx={{ cols: 2, gap: 3 }}>
    {/* Ayşe's sheet starts the room with START (cells is only used when the room is empty). frozenRows keeps the
        quarter names in view while scrolling. */}
    <Spreadsheet cells={START} collab={ayse} rows={20} cols={6} height={300} frozenRows={1} />
    {/* Mert's sheet joins the same room: it gets the cells from Ayşe's replica. */}
    <Spreadsheet collab={mert} rows={20} cols={6} height={300} frozenRows={1} />
  </div>
}
