import { Video360 } from "march/components/video/video-360"
import { Slider } from "march/ui"

// LookAround: the view is two-way: drag the picture and the sliders follow; move a slider and the view turns. A 360°
// video plays muted and loops.
// Use this pattern when your page drives the view (hotspots, a guided tour, a synced second screen).
export function LookAround() {
  let $yaw = 0
  let $fov = 75
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ aspectRatio: "16 / 9", borderRadius: "1rem", overflow: "hidden" }}>
      {/* bind:yaw / bind:fov: two-way view (degrees). autoRotate={0}: no turning by itself. */}
      <Video360 src="/media/hadi-waves.webm" poster="/media/hadi-waves.jpg" bind:yaw={$yaw} bind:fov={$fov} autoRotate={0} muted loop autoplay />
    </div>
    <Slider bind:value={$yaw} min={-180} max={180} ariaLabel="Yön (°)" />
    <Slider bind:value={$fov} min={30} max={110} ariaLabel="Görüş açısı (°)" />
  </div>
}
