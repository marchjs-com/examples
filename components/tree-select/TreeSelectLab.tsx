// TreeSelectLab: the full-featured TreeSelect example; it uses every prop at least once.
//
// Props shown here: nodes, value (bind:value), onChange, multiple, cascade, leavesOnly, search, maxChips, placeholder,
// clearable, height, icons, renderChip, removeIcon, clearIcon, size, motion, labels, onOpenChange, disabled, readonly,
// invalid, name, id, aria-label, describedby and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// TreeSelectLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { TreeSelect } from "march/entry"
import { Button } from "march/ui"
import { animate } from "march/motion"

const REGIONS = [
  { id: "mar", label: "Marmara", meta: "3", children: [{ id: "ist", label: "İstanbul" }, { id: "brs", label: "Bursa" }, { id: "edr", label: "Edirne", disabled: true }] },
  { id: "ege", label: "Ege", meta: "2", children: [{ id: "izm", label: "İzmir" }, { id: "mgl", label: "Muğla" }] },
  { id: "akd", label: "Akdeniz", meta: "2", children: [{ id: "ant", label: "Antalya" }, { id: "mrs", label: "Mersin" }] },
]

export function TreeSelectLab() {
  let $cities: string[] = ["izm", "mgl"]
  let $hq: string | null = "ist"
  let $log = "—"
  let $cascade = true
  let $locked = false
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "30rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $cascade = !$cascade }}>{() => ($cascade ? "Kutular bağımsız" : "Kutular bağlı")}</Button>
      <Button size="sm" on:click={() => { $locked = !$locked }}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
    </div>
    {/* Several cities. The props, group by group:
        - nodes: TreeView nodes ({ id, label, children, meta, disabled, icon }); `meta` shows at the end of a row.
        - multiple + bind:value: the checked ids; onChange hears every change; onOpenChange the panel.
        - cascade: a parent checks its enabled leaves and shows mixed (true, default); false: every box alone.
          It is read once when the field is made, so the field is drawn again when the button above flips it.
        - search (the filter), maxChips (chips before "+N"), placeholder, clearable, clearIcon, removeIcon (a chip's ×).
        - height: px of the tree; icons: folder / file icons (the checkbox replaces them with multiple).
        - renderChip(node): our own chip text. size "sm" | "md".
        - motion: "pop" (default), "fade", "none" / false or (el) => playback for a new chip (ours: march/motion's
          animate, which honours reduced motion; off also stills the tree's own animations).
        - labels: every text; disabled / readonly; invalid with describedby; name; id, aria-label and class. */}
    {() => {
      const cascade = $cascade
      return <TreeSelect class="lab-trs" id="cities" name="cities" aria-label="Şehirler" describedby="cities-hint"
        nodes={REGIONS} multiple cascade={cascade} bind:value={$cities}
        onChange={(v: unknown) => { $log = `değer: ${(v as string[]).join(",") || "boş"}` }}
        onOpenChange={(open: boolean) => { $log = open ? "panel açıldı" : "panel kapandı" }}
        search maxChips={2} placeholder="Şehir seçin" clearable clearIcon="lucide:eraser" removeIcon="lucide:x-circle"
        height={220} icons={false} renderChip={(n) => `📍 ${n.label}`} size="md"
        motion={(el: HTMLElement) => { return animate(el, { opacity: [0, 1], transform: ["scale(.6)", "none"] }, { duration: 240 }) }}
        labels={{ search: "Şehir süz", clear: "Hepsini kaldır", tree: "Bölgeler", remove: (l: string) => `${l} çıkar`,
          more: (n: number) => `+${n} şehir`, moreName: (n: number) => `${n} şehir daha`, selected: (n: number) => `${n} şehir seçili`,
          done: "Bitti", empty: "Bölge yok", noMatch: (q: string) => `"${q}" yok`, placeholder: "Şehir seçin" }}
        disabled={$locked} readonly={false} invalid={$cities.length === 0} />
    }}
    <p id="cities-hint" sx={{ text: "sm", color: "muted" }}>{() => `Son olay: ${$log}`}</p>
    {/* One city: no `multiple`; leavesOnly keeps regions from being the answer. */}
    <TreeSelect class="lab-trs-one" nodes={REGIONS} bind:value={$hq} leavesOnly aria-label="Merkez" />
  </div>
}
