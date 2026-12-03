import { ToolRail } from "march/photo"
import { Card } from "march/ui"
import { crop, sliders, sun, minimize, undo } from "march/icons"

// EditorSidebar: the side rail of a photo editor. The shortcuts are C, A, F and B; "Geçmiş" (history) is switched off for
// now; the panel of the chosen tool appears on the right.
// Use this pattern for the classic editor layout: a narrow rail of icon tools on one side and the settings of the active
// tool next to it. The names show only when the pointer is over a tool, so the rail stays narrow.
// The tools: icons come from march/icons. shortcut picks a tool from anywhere on the page (not while typing in a field)
// and is shown in the tooltip. badge puts a short mark or a count on the corner (12 looks here). disabled keeps a tool
// visible but not pickable. The names are Turkish UI text: "Kırp" = crop, "Ayarla" = adjust, "Filtreler" = filters,
// "Boyut" = size, "Geçmiş" = history.
const TOOLS = [
  { id: "crop", label: "Kırp", icon: crop, shortcut: "c" },
  { id: "adjust", label: "Ayarla", icon: sliders, shortcut: "a" },
  { id: "filters", label: "Filtreler", icon: sun, shortcut: "f", badge: 12 },
  { id: "resize", label: "Boyut", icon: minimize, shortcut: "b" },
  { id: "history", label: "Geçmiş", icon: undo, disabled: true },
]
// The panel text of each tool (Turkish UI text), looked up by the active tool's id. "history" has none: it cannot be picked.
const PANELS: Record<string, string> = {
  crop: "Kare, 4:5 ya da 16:9 seç; çerçeveyi köşelerinden sürükle.",
  adjust: "Pozlama, kontrast, sıcaklık ve doygunluk kaydırıcıları.",
  filters: "12 hazır görünüm; gücünü kaydırıcıyla ayarla.",
  resize: "Paylaşım için 1080 px, baskı için tam boyut.",
}

export function EditorSidebar() {
  // Reactive state: the active tool's id. The rail writes it, and the card reads it to choose its title and text.
  let $tool = "adjust"
  return <div sx={{ flex: "row", gap: 3 }}>
    {/* The rail. The default orientation is vertical. bind:value: the active tool's id. labelMode="hover": the name
        flies out beside the rail while the pointer is over a tool. label names the toolbar for screen readers. */}
    <ToolRail tools={TOOLS} bind:value={$tool} labelMode="hover" label="Düzenleme araçları" />
    {/* The panel of the active tool: the card's title is the tool's name, its body the text for that id. */}
    <Card title={TOOLS.find((t) => t.id === $tool)?.label}>{PANELS[$tool]}</Card>
  </div>
}
