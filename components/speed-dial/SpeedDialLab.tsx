// SpeedDialLab: the full-featured SpeedDial example; it uses every prop at least once.
//
// Props shown here: actions (with href, disabled, danger), open (bind:open), onOpenChange, direction, radius, arc,
// placement, showLabels, scrim, hover, closeOnSelect, icon, openIcon, label, size, motion, stagger and class.
// Helper: arcPoint (where an action sits on an arc).
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SpeedDialLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { SpeedDial, arcPoint } from "march/workspace"
import { animate } from "march/motion"
import { edit, image, link, trash, sparkles, settings } from "march/icons"

const DIRECTIONS = ["up", "start", "down", "end", "radial"] as const

export function SpeedDialLab() {
  // One signal per control: open state (two-way), the change counter, direction, labels mode, motion, the last pick.
  let $open = false
  let $changes = 0
  let $dir = 0
  let $labels = true
  let $motion = true
  let $picked = "-"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $open = !$open}>{() => ($open ? "Dışarıdan kapat" : "Dışarıdan aç")}</Button>
      <Button size="sm" on:click={() => $dir = ($dir + 1) % DIRECTIONS.length}>{() => `Yön: ${DIRECTIONS[$dir]}`}</Button>
      <Button size="sm" on:click={() => $labels = !$labels}>{() => ($labels ? "Etiketleri gizle" : "Etiketleri göster")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output of bind:open, onOpenChange and onSelect; arcPoint on its own (second of three, 80 px, 90°). */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Durum: ${$open ? "açık" : "kapalı"} · değişim: ${$changes} · seçilen: ${$picked} · yay noktası: ${JSON.stringify(arcPoint(1, 3, 80, 90, 90))}`}</p>
    <div sx={{ p: 6 }} style={{ display: "flex", justifyContent: "center", minHeight: "16rem", alignItems: "center" }}>
      {/* The props, group by group:
          - class: our class (used by the tests).
          - actions: { id, label, icon, onSelect }; `href` makes a link, `disabled` greys one out, `danger` colours it.
          - bind:open / onOpenChange: the open state both ways, and a callback on every change.
          - direction: up, down, start, end (mirrored in RTL) or radial; radius / arc: the radial arc's size and span.
          - placement: "inline" here; "bottom-end" and friends pin it to a screen corner (position: fixed).
          - showLabels: true, "hover" or false; scrim: dim the page; hover: a mouse opens it by hovering.
          - closeOnSelect: false keeps it open after a pick (handy for toggles); icon / openIcon: the button's icons;
            label: its accessible name; size: "md" or "lg".
          - motion: "pop", "fade", false, or your own per-action animation; stagger: ms between actions. */}
      <SpeedDial class="lab-dial"
        actions={[
          { id: "write", label: "Yaz", icon: edit, onSelect: () => { $picked = "yaz" } },
          { id: "photo", label: "Fotoğraf", icon: image, onSelect: () => { $picked = "fotoğraf" } },
          { id: "link", label: "Bağlantı", icon: link, href: "#bağlantı" },
          { id: "magic", label: "Sihir (yakında)", icon: sparkles, disabled: true },
          { id: "delete", label: "Sil", icon: trash, danger: true, onSelect: () => { $picked = "sil" } },
        ]}
        bind:open={$open} onOpenChange={() => $changes++}
        direction={() => DIRECTIONS[$dir]} radius={96} arc={120} placement="inline"
        showLabels={() => ($labels ? true : "hover")} scrim={false} hover={false} closeOnSelect
        icon={settings} openIcon={settings} label="Araçlar" size="lg"
        motion={() => ($motion ? (el: HTMLElement, i: number, on: boolean) => animate(el, on ? { opacity: [0, 1], transform: ["scale(.3)", "none"] } : { opacity: [1, 0] }, { duration: 220, delay: i * 30 }) : false)}
        stagger={50} />
    </div>
  </div>
}
