// BentoGridLab: the full-featured BentoGrid example; it uses every prop at least once.
//
// Props shown here: tiles, render, columns, minWidth, rowHeight, gap, dense, editable, maxSpan, onChange, reveal,
// stagger, hover, motion, resizeIcon, labels and class; tile fields id, span, title, sub, body, media, icon, color,
// href and onClick.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// BentoGridLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { BentoGrid, type BentoTile } from "march/workspace"
import { animate } from "march/motion"

export function BentoGridLab() {
  // One signal per control: the tiles (two-way through onChange), edit mode, columns, motion, and the last click.
  let $tiles: BentoTile[] = [
    { id: "a", span: "2x1", title: "Hoş geldin", sub: "Pazartesi", body: "Bugün 3 toplantın var.", icon: "👋", color: "brand-blue" },
    { id: "b", title: "Görevler", body: "5 açık", onClick: () => { $clicked = "Görevler" } },
    { id: "c", span: "1x2", title: "Hava", body: "12° bulutlu", media: <div style={{ background: "linear-gradient(var(--m-brand-blue), var(--m-brand-green))" }} /> },
    { id: "d", title: "Belgeler", href: "#belgeler", color: "cat-3" },
    { id: "e", title: "Notlar", body: "Alışveriş listesi" },
  ]
  let $edit = false
  let $cols = 0
  let $motion = true
  let $clicked = "—"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $edit = !$edit}>{() => ($edit ? "Düzenlemeyi bitir" : "Düzenle")}</Button>
      <Button size="sm" on:click={() => $cols = $cols === 0 ? 2 : $cols === 2 ? 3 : 0}>{() => `Sütun: ${$cols || "otomatik"}`}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Sıra: ${$tiles.map((t) => `${t.id}:${t.span ?? "1x1"}`).join(" ")} · tıklanan: ${$clicked}`}</p>
    {/* The props, group by group:
        - tiles / onChange: the layout, two-way: onChange gets the new order and spans after a move or a resize.
        - render: our own content for each tile (here the body plus the tile's place); without it `body` is used.
        - columns: a number, or "auto" (as many as fit minWidth px). rowHeight / gap: px. dense: fill the holes.
        - editable: reorder (drag, or Space + arrows) and resize (corner handle, or Shift + arrows); maxSpan caps it.
        - reveal: our own entrance, a small turn with march/motion's animate; stagger: ms between tiles.
        - hover: "tilt" (3D toward the pointer; "lift" is the default). motion: false stops everything.
        - resizeIcon: the handle's icon (text works too). labels: every text. class: our class, for the tests. */}
    <BentoGrid class="lab-bento" tiles={$tiles} onChange={(t) => $tiles = t}
      render={(t, i) => [t.body, <small>{`#${i + 1}`}</small>]}
      columns={() => ($cols || "auto")} minWidth={150} rowHeight={110} gap={10} dense
      editable={() => $edit} maxSpan={{ cols: 3, rows: 2 }}
      reveal={(el, i) => { animate(el, { opacity: [0, 1], transform: ["rotate(-2deg) scale(.96)", "none"] }, { duration: 380, delay: i * 50 }) }}
      stagger={50} hover="tilt" motion={() => $motion} resizeIcon="↘"
      labels={{ grid: "Ana sayfa karoları", resize: (n) => `${n} boyutu`, size: (c, r) => `${c}×${r}`, hint: "Boşluk ile taşı, Shift ve oklarla boyutlandır" }} />
  </div>
}
