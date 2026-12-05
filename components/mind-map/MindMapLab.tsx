// MindMapLab: the full-featured MindMap example; it uses every prop at least once.
//
// Props shown here: value (bind:value), onChange, readonly, sides, colors, onSelect, node, size, controls, labels,
// motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// MindMapLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { MindMap, type MindNode } from "march/workspace"
import { Button } from "march/ui"

const GARDEN: MindNode = { id: "garden", text: "Balkon bahçesi", children: [
  { id: "veg", text: "Sebze", children: [{ id: "tom", text: "Domates" }, { id: "pep", text: "Biber" }] },
  { id: "herb", text: "Ot", children: [{ id: "mint", text: "Nane" }] },
  { id: "tool", text: "Araçlar", side: -1 },
] }

const SIDES = ["both", "right", "left"] as const

export function MindMapLab() {
  // One signal per control: the tree (two-way bound), how many edits onChange saw, the focused topic, the sides,
  // read-only and motion.
  let $tree = GARDEN
  let $edits = 0
  let $focus = "—"
  let $sides = 0
  let $ro = false
  let $motion = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $sides = ($sides + 1) % SIDES.length}>{() => `Yanlar: ${SIDES[$sides]}`}</Button>
      <Button size="sm" on:click={() => $ro = !$ro}>{() => ($ro ? "Düzenlemeyi aç" : "Salt okunur yap")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output of onChange and onSelect. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Düzenleme: ${$edits} · odak: ${$focus} · dal sayısı: ${($tree.children ?? []).length}`}</p>
    {/* The props, group by group:
        - class: our class (the tests find the map by it).
        - bind:value / onChange: the tree, written back on every edit; onChange counts them.
        - readonly: an accessor, so the button switches it live (navigation, folding and zoom stay).
        - sides: "both", "right" or "left"; a first-level topic's `side: -1` pins it left in "both" (Araçlar).
        - colors: the branch palette in order (theme tokens); a topic's own `color` would win.
        - onSelect: the focused topic.
        - node: our own topic content; here a leading dot for leaves. The bubble (position, focus, editing) stays.
        - size: the box of a topic from its text and depth; here every leaf is the same width.
        - controls: the zoom bar.
        - labels: every text; the map's name and the text of a new topic here.
        - motion: false makes topics jump instead of gliding (reduced motion does the same). */}
    <MindMap class="lab-mind" bind:value={$tree} onChange={() => $edits++} readonly={() => $ro} sides={() => SIDES[$sides]}
      colors={["brand-green", "brand-orange", "brand-blue"]} onSelect={(n) => { $focus = n.text }}
      node={(n, s) => <span>{s.depth > 1 ? `• ${n.text}` : n.text}</span>}
      size={(n, depth) => (depth === 0 ? [180, 52] : depth === 1 ? [120, 40] : [130, 34])}
      controls labels={{ map: "Bahçe planı", newTopic: "Yeni bitki" }} motion={() => $motion} />
  </div>
}
