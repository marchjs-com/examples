import { ShareOutputs } from "march/library"

// NeonSizes: the creative-simple ShareOutputs example, one neon drawing shared in three sizes.
// What it shows: the whole idea of ShareOutputs. Every size (a story, a square post, a profile banner) is a live tile
// with its own crop. Drag the focal point on the source picture over the glowing rings and all three crops follow it,
// so the part you care about is never cut off.
// Props shown here: source (a canvas), templates (three built-in ids), bind:focus (the focal point, 0 to 1 on each
// axis, shared with this component) and mode="blur-fill" (the picture is fitted whole and a blurred copy fills the
// empty space instead of cropping).
// How to use it as a reference: this is the smallest useful ShareOutputs; add `library`, `onDone` or your own
// template (see EventPromo) when you need them.

// A dark canvas with seven concentric neon rings whose hue and brightness shift ring by ring. The rings sit on the
// right side of the picture, which is why the focal point below starts there.
function neon() {
  const cv = document.createElement("canvas")
  cv.width = 1200; cv.height = 800
  const g = cv.getContext("2d")!
  g.fillStyle = "#0b0620"
  g.fillRect(0, 0, 1200, 800)
  for (let i = 0; i < 7; i++) {
    g.strokeStyle = `hsl(${280 + i * 22}, 100%, ${55 + i * 4}%)`
    g.lineWidth = 14
    g.beginPath(); g.arc(860, 300, 60 + i * 34, 0, Math.PI * 2); g.stroke()
  }
  return cv
}

export function NeonSizes() {
  // The focal point as fractions of the picture: x 0.72 from the left, y 0.38 from the top, roughly the rings' centre.
  // bind:focus keeps it in step with the drag, and the crops glide to the new point.
  let $focus = { x: 0.72, y: 0.38 }
  return <ShareOutputs source={neon()} templates={["story", "post-square", "profile-banner"]} bind:focus={$focus} mode="blur-fill" />
}
