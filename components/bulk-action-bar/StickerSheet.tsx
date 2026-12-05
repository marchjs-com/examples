// StickerSheet: the smallest useful BulkActionBar — a sheet of emoji stickers you select by drawing a box around
// them (a lasso), then copy in one go.
//
// What it shows:
// - march/behaviors/lasso turns any container into a marquee-select area: drag on the empty space and every item with
//   a `data-key` that the box touches is selected (Shift adds, Ctrl / ⌘ toggles, Escape restores, Ctrl / ⌘ + A
//   selects all). The behavior never stores the selection: it calls `onChange(keys)` and reads `selected()`, so the
//   selection stays one signal of ours.
// - BulkActionBar only needs a count: it slides in when the first sticker is selected and out when none is left.
// When to use it: any grid of things people pick several of at once (photos, files, stickers, seats).
import { BulkActionBar } from "march/workspace"
import { lasso } from "march/behaviors/lasso"

const STICKERS = ["🐢", "🦊", "🐙", "🦄", "🐝", "🦋", "🐳", "🦉", "🐸", "🦔", "🐧", "🦩"]

export function StickerSheet() {
  // The selection: the keys (data-key) of the chosen stickers. One signal, written by the lasso and by the keyboard.
  let $sel: string[] = []
  // What the last action did, shown under the sheet.
  let $note = ""
  const toggle = (key: string) => { $sel = $sel.includes(key) ? $sel.filter((k) => k !== key) : [...$sel, key] }
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The sheet. `use:lasso={…}` attaches the behavior to this element (it is removed with it):
        - selected: how the lasso reads the current selection (Shift / Ctrl add to it, Escape puts it back);
        - onChange: where it writes the new one.
        tabindex makes the sheet focusable, so Ctrl / ⌘ + A and Escape work from the keyboard too. */}
    <div tabindex="0" aria-label="Çıkartmalar" sx={{ p: 3, gap: 2 }}
      style={{ display: "grid", gridTemplateColumns: "repeat(6, 3rem)", borderRadius: "12px", background: "var(--m-surface-2)" }}
      use:lasso={{ selected: () => $sel, onChange: (keys: string[]) => { $sel = keys } }}>
      {STICKERS.map((s, i) => (
        // Each sticker is an item because it has data-key. role="checkbox" + aria-checked tell screen readers it can be
        // picked, and Space picks it: the lasso is a pointer shortcut, never the only way.
        <div data-key={`s${i}`} role="checkbox" tabindex="0" aria-label={`Çıkartma ${s}`} aria-checked={() => String($sel.includes(`s${i}`))}
          on:keydown={(e: KeyboardEvent) => { if (e.key === " ") { e.preventDefault(); toggle(`s${i}`) } }}
          style={() => ({ fontSize: "2rem", textAlign: "center", borderRadius: "10px", transform: $sel.includes(`s${i}`) ? "scale(1.15)" : "none",
            background: $sel.includes(`s${i}`) ? "var(--m-surface)" : "transparent", transition: "transform var(--m-dur) var(--m-ease)" })}>{s}</div>
      ))}
    </div>
    {/* The bar: count is a function, so it follows $sel. One action with a visible label (showLabel) and a clear
        button (it appears because onClear is given; Escape inside the bar clears too). placement="inline" keeps it
        in the flow under the sheet instead of floating over it. */}
    <BulkActionBar placement="inline" count={() => $sel.length} onClear={() => { $sel = [] }}
      actions={[{ id: "copy", label: "Kopyala", icon: "lucide:copy", showLabel: true,
        onSelect: () => { $note = `Kopyalandı: ${$sel.map((k) => STICKERS[Number(k.slice(1))]).join(" ")}` } }]} />
    <p sx={{ text: "sm", color: "muted" }}>{() => $note || "Boş yerde sürükleyerek çıkartmaların çevresine kutu çizin."}</p>
  </div>
}
