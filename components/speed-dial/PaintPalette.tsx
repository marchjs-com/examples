// PaintPalette: a creative, simple SpeedDial. A drawing canvas whose colour button opens into an arc of paint pots;
// picking one paints the canvas.
//
// What it shows and why: `direction="radial"` lays the actions on an arc around the button instead of a straight
// line — good for a handful of equal choices like colours. Each action is { id, label, icon, onSelect }: the icon is
// just a coloured dot (any node works), the label stays the accessible name (`showLabels={false}` hides the visible
// tag). The pots come out one after another on the motion engine and go back in reverse.
// Keyboard: the button opens it (Enter, Space or ArrowUp), the arrow keys move between pots, Escape closes.
import { SpeedDial } from "march/workspace"

// Theme colour tokens for the paints, so they follow light and dark themes.
const PAINTS = [
  { id: "orange", label: "Turuncu", color: "var(--m-brand-orange)" },
  { id: "blue", label: "Mavi", color: "var(--m-brand-blue)" },
  { id: "green", label: "Yeşil", color: "var(--m-brand-green)" },
  { id: "pink", label: "Pembe", color: "var(--m-brand-pink)" },
]

export function PaintPalette() {
  let $paint = "var(--m-surface-2)"
  return <div sx={{ p: 4 }} style={{ position: "relative", height: "20rem", borderRadius: "20px", background: $paint, transition: "background .3s" }}>
    {/* The dial sits in the bottom corner of the canvas; radius is how far the pots fly, arc the span in degrees. */}
    <div style={{ position: "absolute", insetInlineEnd: "24px", insetBlockEnd: "24px" }}>
      <SpeedDial direction="radial" radius={90} arc={100} showLabels={false} label="Renk seç"
        actions={PAINTS.map((p) => ({ id: p.id, label: p.label, icon: <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: p.color }} />, onSelect: () => { $paint = p.color } }))} />
    </div>
  </div>
}
