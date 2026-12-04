import { ViewfinderGrid } from "march/capture"
import { Segmented } from "march/ui"

// AvatarCrop: a profile photo screen that shows which part becomes the round avatar: the square guide marks the
// largest centred square; switch to the golden ratio for a portrait.
// Real-life use: avatar and cover pickers, ID photos, product thumbnails.
export function AvatarCrop() {
  let $kind = "square"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ position: "relative", height: "14rem", borderRadius: "1rem", background: "linear-gradient(135deg, #1d9ad6, #78be3a)" }}>
      <ViewfinderGrid kind={() => $kind as "square"} color="brand-orange" opacity={0.9} />
    </div>
    <Segmented bind:value={$kind} options={[{ value: "square", label: "Square" }, { value: "golden", label: "Golden" }]} aria-label="Guide" />
  </div>
}
