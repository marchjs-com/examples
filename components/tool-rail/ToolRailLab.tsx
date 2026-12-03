import { ToolRail } from "march/photo"
import { Button, Toggle } from "march/ui"
import { crop, sliders, sun, minimize } from "march/icons"

// ToolRailLab: every ToolRail prop in one place, so you can see what each one changes and copy the line you need.
// ToolRail is the editor's tool picker: a toolbar where exactly one tool is active. One Tab stop, arrow keys move,
// Enter or Space picks, and each tool's shortcut key picks it from anywhere on the page. Use it for any "which tool is
// active" choice (crop, brush, filters…).
//
// Props shown below: tools (an array or an accessor), value / bind:value, onChange, orientation, labelMode, labels, size,
// label, shortcuts, indicator, motion, class.
export function ToolRailLab() {
  // Reactive state. $tool is the active tool's id, $picked counts onChange calls; the rest are the switches that change
  // how the rail looks and behaves.
  let $tool = "crop"
  let $picked = 0
  let $horizontal = false
  let $labelMode: "hide" | "show" | "hover" = "hide"
  let $big = false
  let $shortcuts = true
  let $pill = true
  let $still = false
  let $more = false
  let $named = false
  // The tools as a `$` constant: an accessor, so the list is recomputed when $more changes and the rail follows. The
  // fourth tool is added only while the "Bir araç daha" (one more tool) switch is on. badge: 2 puts a count on the corner.
  const $tools = [
    { id: "crop", label: "Kırp", icon: crop, shortcut: "c" },
    { id: "adjust", label: "Ayarla", icon: sliders, shortcut: "a", badge: 2 },
    { id: "filters", label: "Filtreler", icon: sun, shortcut: "f" },
    ...($more ? [{ id: "resize", label: "Boyut", icon: minimize, shortcut: "b" }] : []),
  ]
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The switches: orientation, size, shortcuts, the gliding pill, motion, the tool list and the toolbar's own name. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Toggle label="Yatay" bind:value={$horizontal} />
      <Toggle label="Büyük" bind:value={$big} />
      <Toggle label="Kısayollar" bind:value={$shortcuts} />
      <Toggle label="Hap" bind:value={$pill} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Toggle label="Bir araç daha" bind:value={$more} />
      <Toggle label="Kendi ad" bind:value={$named} />
    </div>
    {/* The three label modes, one button each: names in tooltips only, names under the icons, names flying out on hover. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" variant="ghost" on:click={() => { $labelMode = "hide" }}>Adlar ipucunda</Button>
      <Button size="sm" variant="ghost" on:click={() => { $labelMode = "show" }}>Adlar altında</Button>
      <Button size="sm" variant="ghost" on:click={() => { $labelMode = "hover" }}>Adlar üzerine gelince</Button>
    </div>
    {/* The rail, one line per prop:
        - class: the hook the tests use. tools: the list above. bind:value: the active tool's id.
        - onChange: called when the user picks a tool.
        - orientation: "horizontal" or "vertical". labelMode: where the names show. size: "lg" or "md".
        - labels={{ rail }}: your own text for the toolbar's accessible name. label: a name for this one rail, which
          replaces labels.rail when given.
        - shortcuts: the tools' shortcut keys work (they never fire while typing in a field).
        - indicator: the pill that glides to the active tool. motion: allow the glide and the slide animations. */}
    <ToolRail class="lab-rail" tools={$tools} bind:value={$tool} onChange={() => { $picked++ }}
      orientation={$horizontal ? "horizontal" : "vertical"} labelMode={$labelMode} size={$big ? "lg" : "md"} labels={{ rail: "Lab araçları" }} label={$named ? "Benim rayım" : undefined}
      shortcuts={$shortcuts} indicator={$pill} motion={!$still} />
    {/* The state: "araç" = tool, "seçim" = number of picks (onChange calls). */}
    <small class="lab-state">araç: {$tool} · seçim: {$picked}</small>
  </div>
}
