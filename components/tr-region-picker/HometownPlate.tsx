import { TrRegionPicker, plateOf, plateText, type TrRegion } from "march/location"

// "Memleket neresi?" (where are you from?): pick your home province and its licence plate code appears big, the way
// every Turkish road trip game starts. The picker also finds a province by its code: type "35" and İzmir comes up.
// A playful, minimal TrRegionPicker: one compact field pair, no neighbourhoods, and the pure helpers plateOf /
// plateText doing the rest.
// Use the helpers on their own whenever you need the 81 provinces or their codes: provinces(), plateOf("İstanbul")
// → 34, provinceByPlate("06") → "Ankara", plateText(6) → "06".

export function HometownPlate() {
  let $region: TrRegion = { il: null, ilce: null, mahalle: null }
  // The plate of the picked province, recomputed when the value changes ($-prefixed const = computed).
  const $plate = $region.il ? plateText(plateOf($region.il) ?? 0) : "··"
  // TrRegionPicker props:
  // - bind:value: { il, ilce, mahalle }, names or null. Picking a province clears the district.
  // - layout="compact": the two levels joined in one field; the labels become aria-labels.
  // - No loadNeighbourhoods: two levels only (İl → İlçe). The 973 districts ship with March and load on first use.
  // - aria-label: the name of the whole group.
  // Search is Turkish-aware: "izmir", "IZMIR" and "ızm" all find İzmir.
  // Motion: the district level lifts in when it becomes usable; motion={false} turns it off.
  return <div sx={{ flex: "col", gap: 3 }}>
    <TrRegionPicker bind:value={$region} layout="compact" aria-label="Memleket" />
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      {/* A licence plate drawn with the theme's mono text: the code, then the district or a friendly prompt. */}
      <span sx={{ text: ["2xl", "mono", "bold"], p: 2, radius: 2, shadow: 1 }}>{`TR ${$plate}`}</span>
      <span sx={{ color: "muted" }}>{$region.il ? `${$region.il}${$region.ilce ? ` · ${$region.ilce}` : ""}` : "Plakanı bul: il adını ya da kodunu yaz"}</span>
    </div>
  </div>
}
