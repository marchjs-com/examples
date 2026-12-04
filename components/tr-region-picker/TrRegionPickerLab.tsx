import { TrRegionPicker, type TrRegion, type TrRegionLevel } from "march/location"
import { Badge, Button } from "march/ui"

// TrRegionPickerLab: every TrRegionPicker prop in one place, the full-featured reference example.
// Props used: value + setValue (bind:value), onChange, onPick, levels, labels (level names and list texts),
// placeholders, layout, reveal, showPlate, loadDistricts, loadNeighbourhoods, motion, id, name, class, disabled,
// readonly, required, invalid, aria-label, onFocus, onBlur.
// Use it to look up a prop and as the fixture TrRegionPickerLab.test.tsx checks.
// Both loaders are fake local functions (no network): districts come back at once, neighbourhoods after a microtask.

// Our own district source (the built-in data has all 973; a hook lets you use your own list or service).
const DISTRICTS: Record<string, string[]> = {
  "İzmir": ["Konak", "Karşıyaka", "Bornova", "Buca"],
  "İstanbul": ["Kadıköy", "Beşiktaş", "Üsküdar"],
  "Ankara": ["Çankaya", "Keçiören", "Yenimahalle"],
}
const loadDistricts = (il: string, _plate: number | null) => DISTRICTS[il] ?? ["Merkez"]
const loadNeighbourhoods = async (il: string, ilce: string) => (il === "İstanbul" && ilce === "Kadıköy" ? ["Moda", "Caferağa", "Fenerbahçe"] : ["Merkez"])

export function TrRegionPickerLab() {
  let $region: TrRegion = { il: "İzmir", ilce: "Konak", mahalle: null }
  let $log = "—"
  let $changes = 0
  let $locked = false
  let $focus = "dışarıda"
  const show = (r: TrRegion) => `${r.il ?? "—"} / ${r.ilce ?? "—"} / ${r.mahalle ?? "—"}`
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* The lab-… classes are hooks for the tests. A value set from outside goes straight into the levels. */}
      <Button class="lab-kadikoy" size="sm" on:click={() => { $region = { il: "İstanbul", ilce: "Kadıköy", mahalle: null } }}>İstanbul · Kadıköy</Button>
      <Button class="lab-lock" size="sm" variant="ghost" pressed={$locked} on:click={() => { $locked = !$locked }}>Kilitle</Button>
      <Badge class="lab-value" tone="info">{show($region)}</Badge>
      <Badge class="lab-log">{`${$log} · ${$changes} değişiklik · odak: ${$focus}`}</Badge>
    </div>
    {/* TrRegionPicker props, one idea each:
        - id="lab-trrp": the inputs get "lab-trrp-il", "lab-trrp-ilce", "lab-trrp-mahalle"; name="bolge": the form names
          "bolge.il", "bolge.ilce", "bolge.mahalle".
        - bind:value + onChange + onPick: the region, every change, and the level just picked.
        - levels={3} + loadNeighbourhoods: the third level with our list; loadDistricts: our district source.
        - labels: level names plus the list texts (loading, noResults); placeholders: per level.
        - layout="row" (default; "column" stacks, "compact" joins), reveal={false}: all levels visible from the start.
        - showPlate: the plate code beside each province in the list.
        - motion: our own entrance for a level that becomes usable ("pop"; false turns it off).
        - disabled={$locked}, readonly={false}, required, invalid={false}, aria-label, onFocus / onBlur. */}
    <TrRegionPicker id="lab-trrp" name="bolge" class="lab-trrp" bind:value={$region}
      onChange={() => { $changes = $changes + 1 }} onPick={(level: TrRegionLevel, r: TrRegion) => { $log = `${level}: ${r[level] ?? "—"}` }}
      levels={3} loadDistricts={loadDistricts} loadNeighbourhoods={loadNeighbourhoods}
      labels={{ il: "Şehir", ilce: "İlçe", mahalle: "Mahalle", loading: "Yükleniyor…", noResults: "Bulunamadı" }}
      placeholders={{ il: "Şehir seç ya da plaka yaz", ilce: "İlçe seç", mahalle: "Mahalle seç" }}
      layout="row" reveal={false} showPlate motion="pop"
      disabled={$locked} readonly={false} required invalid={false} aria-label="Etkinlik bölgesi"
      onFocus={() => { $focus = "içeride" }} onBlur={() => { $focus = "dışarıda" }} />
  </div>
}
