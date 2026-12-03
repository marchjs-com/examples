import { ToolRail } from "march/photo"
import { Card } from "march/ui"

// DoodleTools: the tools of a doodle board. Emoji icons with their names under them; the keys K, F and S pick a tool too.
// The line under the rail says what you are "holding" (Elinde) now.
// Use this pattern when the user picks ONE active tool out of a few: a toolbar where exactly one item is pressed.
// ToolRail is one Tab stop; the arrow keys move between tools, and Enter or Space picks.
// The tools: each has a stable id, a label (the accessible name and the text under the icon), an icon (here an emoji; it
// may also be an icon, a node or a short text) and optionally a shortcut key and a badge (a short mark on the corner;
// "Yeni" = new). The names are Turkish UI text: "Kalem" = pencil, "Fırça" = brush, "Silgi" = eraser, "Çıkartma" = sticker.
const TOOLS = [
  { id: "pencil", label: "Kalem", icon: "✏️", shortcut: "k" },
  { id: "brush", label: "Fırça", icon: "🖌️", shortcut: "f" },
  { id: "eraser", label: "Silgi", icon: "🧽", shortcut: "s" },
  { id: "sticker", label: "Çıkartma", icon: "⭐", badge: "Yeni" },
]

export function DoodleTools() {
  // Reactive state: the id of the active tool; `bind:value` below writes the user's pick into it.
  let $tool = "brush"
  // A `$` constant is derived state: the whole tool object for the active id, recomputed when $tool changes.
  const $held = TOOLS.find((t) => t.id === $tool)
  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The rail. tools: the list above. bind:value: the active tool's id. orientation="horizontal": a row instead of the
          default column. labelMode="show": the names are always visible under the icons (the other modes are "hide", a
          tooltip only, and "hover", a fly-out beside the rail). label names the toolbar for screen readers
          ("Karalama araçları" = doodle tools). */}
      <ToolRail tools={TOOLS} bind:value={$tool} orientation="horizontal" labelMode="show" label="Karalama araçları" />
      {/* "Elinde" = "In your hand". It shows the active tool's icon and name. */}
      <strong>Elinde: {$held?.icon} {$held?.label}</strong>
    </div>
  </Card>
}
