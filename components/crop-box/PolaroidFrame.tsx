import { CropBox, ImageView, type CropRect } from "march/photo"
import { samplePhoto } from "march/image/samples"

// PolaroidFrame: a square crop over a landscape photo, placed with the golden-ratio guide.
// Drag the frame or its handles to choose the square; when you let go, the frame springs into place instead of stopping
// dead. The line under the picture reports how wide the square is and how far from the left it sits.
// Use this pattern when the shape of the crop is fixed (a square avatar, a post, a card) and the user only chooses
// WHERE it goes: a fixed aspect hides the aspect presets and keeps the proportions while resizing.
// The photo is made once, outside the component, so it is not rebuilt every time something changes.
const PHOTO = samplePhoto("landscape", 900)

export function PolaroidFrame() {
  // Reactive state: the crop is { x, y, w, h } as 0–1 shares of the picture, plus `angle` in degrees (0 = upright).
  // `bind:value` below writes every drag back into it, and the caption reads it.
  let $crop: CropRect = { x: 0.3, y: 0.1, w: 0.45, h: 0.68, angle: 0 }
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* aspect={1}: width / height stays 1 (a square). Given alone, the aspect is fixed and the preset buttons hide.
        grid="golden" draws the golden-ratio guide lines inside the frame, to help place the subject.
        controls={false} removes the whole control bar (presets, straighten, reset); only the frame remains. */}
    <CropBox bind:value={$crop} aspect={1} grid="golden" controls={false}>
      {/* The content being cropped: the picture. compare="off" turns off the press-and-hold "original" comparison,
          which makes no sense under a crop frame. alt is the picture's description for screen readers. */}
      <ImageView src={PHOTO} compare="off" alt="Tepeler" />
    </CropBox>
    {/* The readout: the shares are turned into whole percentages ("Kare" = square, "genişlik" = width, "solda" = from the left). */}
    <span sx={{ text: "sm", color: "muted" }}>Kare: {Math.round($crop.w * 100)}% genişlik, solda {Math.round($crop.x * 100)}%</span>
  </div>
}
