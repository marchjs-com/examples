// FilterChipBarLab: the full-featured FilterChipBar example; it uses every prop at least once.
//
// Props shown here: options, value (bind:value), onChange, multiple, counts, removable, selectedFirst, clearAll,
// overflow, max, size, labels, icons, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// FilterChipBarLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { FilterChipBar } from "march/workspace"
import { animate } from "march/motion"
import { arrowLeft, arrowRight, star, sun, moon, zap } from "march/icons"

const OVERFLOWS = ["scroll", "wrap", "menu"] as const

export function FilterChipBarLab() {
  // One signal per control: the selection (two-way bound), the onChange log, single / multiple choice, the overflow
  // mode and whether motion is on.
  let $value: string[] = []
  let $log = "henüz değişmedi"
  let $multiple = true
  let $overflow = 0
  let $motion = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $multiple = !$multiple; $value = $value.slice(0, 1) }}>{() => ($multiple ? "Tek seçim yap" : "Çoklu seçim yap")}</Button>
      <Button size="sm" on:click={() => $overflow = ($overflow + 1) % OVERFLOWS.length}>{() => `Taşma: ${OVERFLOWS[$overflow]}`}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output of the bound value and of onChange. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Seçim: ${$value.join(", ") || "yok"} · son değişim: ${$log}`}</p>
    {/* The props, group by group:
        - class: our class (used by the tests).
        - options: value, label, icon, count, disabled, tone per chip.
        - bind:value / onChange: the selection; onChange always gets a list, even in single mode.
        - multiple: false keeps one chip on (bind:value then holds one value or null); an accessor here, so the button
          switches it. In single mode we bind through value / setValue to turn the list into one value.
        - counts: the numbers after the labels; removable: a × on applied chips; selectedFirst: applied chips first.
        - clearAll: the "Clear all" button (false hides it; we keep it).
        - overflow + max: "scroll" (fades and scroll buttons), "wrap", or "menu" with `max` chips in the row.
        - size: "sm" or "md".
        - labels: every text (the bar's name, Clear all, the +N button, scroll buttons, each remove button).
        - icons: the scroll buttons' icons.
        - motion: "pop", "fade", false, or your own function per appearing chip; here a small slide with march/motion's animate. */}
    <FilterChipBar class="lab-fcb"
      options={[
        { value: "sun", label: "Güneşli", icon: sun, count: 14 },
        { value: "night", label: "Gece", icon: moon, count: 6 },
        { value: "fast", label: "Hızlı", icon: zap, count: 1200 },
        { value: "fav", label: "Favori", icon: star, count: 3 },
        { value: "off", label: "Kapalı", count: 0, disabled: true },
      ]}
      value={() => ($multiple ? $value : $value[0] ?? null)}
      setValue={(v: string[] | string | null) => { $value = Array.isArray(v) ? v : v ? [v] : [] }}
      onChange={(v) => { $log = v.join("+") || "temizlendi" }}
      multiple={() => $multiple} counts removable selectedFirst clearAll
      overflow={() => OVERFLOWS[$overflow]} max={3} size="sm"
      labels={{ bar: "Hava filtreleri", clearAll: "Sıfırla", more: (n) => `${n} filtre daha`, back: "Geri", forward: "İleri", remove: (l) => `${l} kaldır` }}
      icons={{ back: arrowLeft, forward: arrowRight }}
      motion={() => ($motion ? (el: HTMLElement, i: number) => animate(el, { opacity: [0, 1], transform: ["translateY(6px)", "none"] }, { duration: 200, delay: i * 40 }) : false)} />
  </div>
}
