// CursorTrailLab: the full-featured CursorTrail example; it uses every prop at least once.
//
// Props shown here: kind, count, colors (brand or our own tokens), emoji, size, follow, page (the second trail),
// motion, children (the playground area) and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// CursorTrailLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { CursorTrail } from "march/animation"
import { Segmented, Slider, Toggle } from "march/ui"

// Our own colour tokens for the dots (any theme colour token works; `as const` keeps them as token names).
const OWN = ["brand-pink", "brand-gold", "cat-5"] as const
type Kind = "dots" | "line" | "emoji"

export function CursorTrailLab() {
  let $kind: Kind = "dots"
  let $count = 12
  let $size = 14
  let $follow = 0.35
  let $own = false
  let $motion = true
  let $page = false
  // colors: "brand" (the four HADİ colours in turn) or our list; a function, so it follows the switch live.
  const colors = (): "brand" | typeof OWN => ($own ? OWN : "brand")
  return <div class="lab-trail" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="İz türü" bind:value={$kind}
        options={[{ value: "dots", label: "Noktalar" }, { value: "line", label: "Şerit" }, { value: "emoji", label: "Emoji" }]} />
      <Toggle label="Kendi renklerim" bind:value={$own} />
      <Toggle label="Hareket" bind:value={$motion} />
      <Toggle label="Tüm sayfa" bind:value={$page} />
    </div>
    <Slider aria-label="Parça sayısı" min={2} max={40} step={1} bind:value={$count} />
    <Slider aria-label="Baş boyutu" min={6} max={32} step={1} bind:value={$size} format={(v: number) => `${v} px`} />
    <Slider aria-label="Takip" min={0.05} max={0.9} step={0.05} bind:value={$follow} format={(v: number) => v.toFixed(2)} />

    {/* The trail, prop by prop (all live: the controls change it while you move):
        - kind: "dots", "line" (a ribbon) or "emoji" (takes `emoji` in turn).
        - count: pieces (2–40); size: the head in px (the tail gets smaller); follow: 0.05 loose … 0.9 tight.
        - colors: for the dots; emoji: for kind "emoji".
        - motion: false switches the trail off completely (no pieces at all); reduced motion does the same.
        - children: the area it plays over; class: our class on the area (the tests find it by it). */}
    <CursorTrail class="lab-area" kind={() => $kind} count={() => $count} size={() => $size} follow={() => $follow}
      colors={colors} emoji={["🍓", "🍊", "🍋", "🍏"]} motion={() => $motion}>
      <div sx={{ p: 6, radius: 3 }} style={{ minHeight: "12rem", display: "grid", placeItems: "center", background: "var(--m-surface-2)", border: "1px dashed var(--m-border)" }}>
        <p sx={{ color: "muted" }}>Fareyi bu alanda gezdir</p>
      </div>
    </CursorTrail>

    {/* page: the same trail over the whole page (rendered only while the switch is on). It has no children: the
        page is its area, and its layer lives in the fx band above everything. */}
    {() => ($page ? <CursorTrail page kind="emoji" emoji={["✨"]} count={8} size={18} /> : null)}
  </div>
}
