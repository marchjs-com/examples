// StoreDashboard: a real-life BentoGrid. A shop owner's home screen whose tiles they can rearrange and resize, with
// the layout saved for the next visit.
//
// What it shows and why:
// - Tiles hold real content: a trend line (Sparkline) in the big sales tile, a colour field in a link tile (`media`
//   fills the tile behind its text: a Picture or a video works the same way; `href` makes the whole tile a link),
//   and a warning tinted with `color`.
// - "Düzenle" turns on `editable`: drag a tile (on touch: press and hold) or focus it and press Space, the arrow keys
//   and Space to move it; drag its corner handle or press Shift + arrow keys to resize it.
// - `onChange(tiles)` gets the new order and sizes; we keep them in a signal and in localStorage, so the dashboard
//   comes back the way the owner left it.
import { BentoGrid, type BentoTile } from "march/workspace"
import { Button } from "march/ui"
import { Sparkline } from "march/charts"

const KEY = "store-dashboard-layout"
// The saved layout: ids and spans only (content is code, not data).
const saved: { id: string; span: string }[] = (() => { try { return JSON.parse(localStorage.getItem(KEY) ?? "[]") } catch { return [] } })()

const CONTENT: BentoTile[] = [
  { id: "sales", span: "2x2", title: "Bugünkü satış", sub: "Dünden %12 fazla", body: <Sparkline data={[3, 5, 4, 8, 12, 9, 14, 18, 16, 21]} height={64} />, color: "brand-orange" },
  { id: "orders", title: "Sipariş", body: "146" },
  { id: "returns", title: "İade", body: "3" },
  { id: "campaign", span: "2x1", title: "Kış kampanyası", media: <div style={{ background: "linear-gradient(135deg, var(--m-brand-blue), var(--m-brand-purple))" }} />, href: "#kampanya" },
  { id: "stock", span: "1x2", title: "Stok uyarısı", body: "Yulaf sütü: 6 kutu kaldı", color: "danger" },
]
// Put the content in the saved order and sizes (new tiles keep their own place at the end).
const restore = (): BentoTile[] => {
  const by = new Map(CONTENT.map((t) => [t.id, t]))
  const known = saved.filter((s) => by.has(s.id)).map((s) => ({ ...by.get(s.id)!, span: s.span as BentoTile["span"] }))
  return [...known, ...CONTENT.filter((t) => !saved.some((s) => s.id === t.id))]
}

export function StoreDashboard() {
  let $tiles = restore()
  let $edit = false
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    <div sx={{ flex: "row", gap: 2 }}>
      <Button size="sm" on:click={() => $edit = !$edit}>{() => ($edit ? "Bitti" : "Düzenle")}</Button>
      <Button size="sm" variant="ghost" on:click={() => { try { localStorage.removeItem(KEY) } catch { /* storage blocked */ } $tiles = [...CONTENT] }}>Varsayılana dön</Button>
    </div>
    {/* onChange: keep the new layout and save it (ids and spans) for the next visit. */}
    <BentoGrid tiles={$tiles} editable={$edit} rowHeight={140}
      onChange={(t) => { $tiles = t; try { localStorage.setItem(KEY, JSON.stringify(t.map((x) => ({ id: x.id, span: x.span ?? "1x1" })))) } catch { /* storage blocked */ } }} />
  </div>
}
