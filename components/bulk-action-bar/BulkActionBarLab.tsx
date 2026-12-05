// BulkActionBarLab: the full-featured BulkActionBar example; it uses every prop at least once.
//
// Props shown here: count, total, actions, onSelectAll, onClear, placement, roll, labels, clearIcon, end, motion and
// class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// BulkActionBarLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { BulkActionBar } from "march/workspace"
import { animate } from "march/motion"

const TOTAL = 40

export function BulkActionBarLab() {
  // The Lab's own state: how many items are "selected" (buttons change it), the placement, whether the count rolls,
  // whether motion is our own animation, and what the bar asked for last.
  let $count = 0
  let $inline = false
  let $roll = true
  let $own = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $count = Math.min(TOTAL, $count + 3)}>3 seç</Button>
      <Button size="sm" on:click={() => $inline = !$inline}>{() => ($inline ? "Yüzen yap" : "Şerit yap")}</Button>
      <Button size="sm" on:click={() => $roll = !$roll}>{() => ($roll ? "Sayı dönmesin" : "Sayı dönsün")}</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır hareket" : "Kendi hareketim")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Seçili: ${$count} / ${TOTAL} · son istek: ${$log}`}</p>
    {/* The props, group by group:
        - class: our class (the tests find the bar by it).
        - count / total: how many are selected and how many there are; count is an accessor, so the bar follows it.
        - actions: OverflowToolbar items. `priority` keeps the important ones visible; `danger` paints Delete red;
          `showLabel` shows the text next to the icon; the rest go to the More menu when the bar is narrow.
        - onSelectAll: adds the "Select all N" button (hidden once count === total).
        - onClear: adds the clear button; Escape inside the bar calls it too.
        - placement: "floating" (default, a raised bar at the bottom of the scroll area) or "inline" (a strip).
        - roll: the number rolls like an odometer (CountRoll) when it changes; false shows it plainly.
        - labels: every text — the count sentence, the select-all text, the clear button's name, the bar's name.
        - clearIcon: our own icon for the clear button (any icon name or node).
        - end: content after the actions that never moves to the More menu.
        - motion: "slide" (default), "fade", "none" / false, or a function (el, shown) => playback for your own. Here
          our own drops the bar in from above with march/motion's animate; animate honours reduced motion. */}
    <BulkActionBar class="lab-bulk" count={() => $count} total={TOTAL}
      actions={[
        { id: "tag", label: "Etiketle", icon: "lucide:tag", showLabel: true, priority: 3, onSelect: () => { $log = "etiket" } },
        { id: "move", label: "Taşı", icon: "lucide:folder-input", priority: 2, onSelect: () => { $log = "taşı" } },
        { id: "delete", label: "Sil", icon: "lucide:trash-2", danger: true, priority: 1, onSelect: () => { $log = "sil"; $count = 0 } },
      ]}
      onSelectAll={() => { $count = TOTAL; $log = "tümü" }}
      onClear={() => { $count = 0; $log = "temizle" }}
      placement={() => ($inline ? "inline" : "floating")}
      roll={() => $roll}
      labels={{ selected: (n: number) => `${n} kayıt seçildi`, selectAll: (n: number) => `${n} kaydın hepsi`, clear: "Seçimi bırak", bar: "Kayıt işlemleri" }}
      clearIcon="lucide:eraser"
      end={<span sx={{ text: "sm", color: "muted" }}>Taslak</span>}
      motion={() => ($own
        ? (el: HTMLElement, shown: boolean) => animate(el, { opacity: shown ? [0, 1] : [1, 0], transform: shown ? ["translateY(-12px)", "none"] : ["none", "translateY(-12px)"] }, { duration: 220 })
        : "slide")} />
  </div>
}
