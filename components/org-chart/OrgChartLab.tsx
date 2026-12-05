// OrgChartLab: the full-featured OrgChart example; it uses every prop at least once.
//
// Props shown here: data, direction, collapsed (bind:collapsed), depth, selected (bind:selected), onSelect, onMove,
// node, nodeSize, gap, levelGap, counts, toolbar, controls, labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// OrgChartLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { OrgChart, type OrgPerson } from "march/workspace"
import { Button, Badge } from "march/ui"

const TEAM: OrgPerson = { id: "mira", name: "Mira Çınar", title: "Okul müdürü", reports: [
  { id: "tuna", name: "Tuna Er", title: "Müdür yardımcısı", color: "cat-1", reports: [
    { id: "umut", name: "Umut Kar", title: "Matematik" },
    { id: "vera", name: "Vera Su", title: "Fizik" },
  ] },
  { id: "yaren", name: "Yaren Ok", title: "Müdür yardımcısı", color: "cat-7", reports: [{ id: "zafer", name: "Zafer İnce", title: "Edebiyat" }] },
] }

// Move a person under a new manager (the chart reports moves; your data changes here).
function moveUnder(tree: OrgPerson, id: string, to: string): OrgPerson {
  let moved: OrgPerson | undefined
  const take = (p: OrgPerson): OrgPerson => ({ ...p, reports: (p.reports ?? []).filter((r) => { if (r.id === id) { moved = r; return false } return true }).map(take) })
  const rest = take(tree)
  if (!moved) return tree
  const put = (p: OrgPerson): OrgPerson => (p.id === to ? { ...p, reports: [...(p.reports ?? []), moved as OrgPerson] } : { ...p, reports: (p.reports ?? []).map(put) })
  return put(rest)
}

export function OrgChartLab() {
  // One signal per control: the data (changed by moves), the folded ids (two-way bound), the chosen id (two-way bound),
  // the last person onSelect reported, the direction, and whether motion is on.
  let $team = TEAM
  let $closed: string[] = []
  let $who: string | null = null
  let $last = "—"
  let $right = false
  let $motion = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $right = !$right}>{() => ($right ? "Yukarıdan aşağı çiz" : "Soldan sağa çiz")}</Button>
      <Button size="sm" on:click={() => $closed = $closed.includes("tuna") ? [] : ["tuna"]}>{() => ($closed.includes("tuna") ? "Tuna'nın ekibini aç" : "Tuna'nın ekibini kapat")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output of the bound selection, onSelect and the folded list. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Seçili: ${$who ?? "yok"} · son seçilen: ${$last} · kapalı: ${$closed.join(", ") || "yok"}`}</p>
    {/* The props, group by group:
        - class: our class (the tests find the chart by it).
        - data: an accessor, so moves redraw the chart; direction: "down" or "right" (live here).
        - bind:collapsed: the ids whose reports are hidden, read and written by the chart (badges, arrow keys).
          depth would fold everything below a level at first; here it is 3, so nothing starts folded.
        - bind:selected / onSelect: the chosen id, and a callback with the whole person.
        - onMove: turns on re-parenting (drag a photo, or Ctrl+X, arrows, Enter); we apply it with moveUnder.
        - node: our own card content — the name and a Badge with the title. The card itself (position, focus,
          selection, colours) stays the chart's.
        - nodeSize, gap, levelGap: card size and spacing in px (the layout uses them).
        - counts, toolbar, controls: the report-count badges, search + expand / collapse all, the zoom bar.
        - labels: every text; here the tree's name, the search field and the spoken report count.
        - motion: false makes cards jump instead of gliding (reduced motion does the same). */}
    <OrgChart class="lab-org" data={() => $team} direction={() => ($right ? "right" : "down")}
      bind:collapsed={$closed} depth={3} bind:selected={$who} onSelect={(p) => { $last = p.name }}
      onMove={(id, to) => { $team = moveUnder($team, id, to) }}
      node={(p) => <div sx={{ flex: "col", gap: 1 }}><strong>{p.name}</strong><Badge>{p.title ?? ""}</Badge></div>}
      nodeSize={[200, 72]} gap={24} levelGap={60} counts toolbar controls
      labels={{ chart: "Okul kadrosu", search: "Öğretmen bul", reports: (n) => `${n} öğretmen` }}
      motion={() => $motion} />
  </div>
}
