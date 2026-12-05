// SceneTilesLab: the full-featured SceneTiles example; it uses every prop at least once.
//
// Props shown here: scenes, active + setActive (through bind:active), multiple, columns, size, onActivate, labels
// (label, running, failed), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SceneTilesLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { SceneTiles, type Scene } from "march/home"
import { Segmented, Toggle, Button } from "march/ui"

const SCENES: Scene[] = [
  { id: "sabah", name: "Sabah", icon: "☀️", color: "brand-gold", detail: "3 cihaz" },
  { id: "film", name: "Film", icon: "🎬", color: "brand-purple", detail: "5 cihaz" },
  { id: "yemek", name: "Yemek", icon: "🍽️", detail: "4 cihaz" },
  { id: "garaj", name: "Garaj", icon: "🚗", color: "brand-blue", detail: "1 cihaz" },
  { id: "parti", name: "Parti", icon: "🎉", color: "brand-pink", detail: "Bu gece kapalı", disabled: true },
]

type Cols = "auto" | "2" | "3"

export function SceneTilesLab() {
  // Everything the panel changes, as signals. $active is a single id, or a list in multiple mode.
  let $active: string | string[] | null = "sabah"
  let $multiple = false
  let $cols: Cols = "auto"
  let $size: "sm" | "md" = "md"
  let $still = false
  let $last = "henüz yok"
  // Switching single ↔ multiple also resets the active value to the right shape (an id or a list).
  const flipMultiple = () => {
    $multiple = !$multiple
    $active = $multiple ? [] : null
  }
  return <div class="lab-scenes" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Sütun" bind:value={$cols}
        options={[{ value: "auto", label: "Sığdığı kadar" }, { value: "2", label: "2 sütun" }, { value: "3", label: "3 sütun" }]} />
      <Segmented size="sm" aria-label="Boyut" bind:value={$size} options={[{ value: "md", label: "Orta" }, { value: "sm", label: "Küçük" }]} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" variant="ghost" on:click={flipMultiple}>{() => ($multiple ? "Tek seçim" : "Çoklu seçim")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `etkin: ${Array.isArray($active) ? $active.join(", ") || "yok" : $active ?? "yok"} · son: ${$last}`}</p>
    {/* The props, group by group:
        - scenes: { id, name, icon, color, detail, disabled }; a scene without color takes one from the theme palette.
        - active / bind:active: the active id (with multiple: a list of ids).
        - multiple: several scenes at once; pressing an active one turns it off (onActivate gets on = false).
        - columns: a fixed number of columns (unset: as many as fit). size: "md" or "sm".
        - onActivate(scene, on): runs the scene; it may return a promise (the tile is busy until it settles). A throw or
          a rejection leaves the state as it was and labels.failed writes the reason on the tile.
        - labels: label (the group's name), running (the spinner's name), failed (the error line).
        - motion: false / "none": tiles fill without spreading and do not shake; reduced motion does the same.
        - class: our class on the root.
        Keyboard: Tab enters the group, the arrow keys move between tiles, Enter / Space presses one. */}
    <SceneTiles class="lab-scenes-grid" scenes={SCENES} bind:active={$active} multiple={() => $multiple}
      columns={() => ($cols === "auto" ? undefined : Number($cols))} size={() => $size}
      motion={() => ($still ? "none" : true)}
      onActivate={(s: Scene, on: boolean) => {
        if (s.id === "garaj") throw new Error("Kapı yanıt vermiyor")
        $last = `${s.name} ${on ? "açıldı" : "kapandı"}`
      }}
      labels={{
        label: "Lab sahneleri",
        running: (name: string) => `${name} çalışıyor`,
        failed: (name: string, error: string) => `${name}: ${error}`,
      }} />
  </div>
}
