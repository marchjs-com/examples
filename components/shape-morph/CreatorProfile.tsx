// CreatorProfile: ShapeMorph on a real profile page of a cooking creator. The photo sits in a circle and blooms into a
// flower while the pointer is over it; the "Usta şef" badge is a small star-shaped colour field; the cover art slowly
// cycles through soft shapes while it is on screen.
//
// What it shows:
// - children: ShapeMorph shapes anything it holds — here a Picture (any img, picture or video fills the box).
// - `hover`: the shape it takes while the pointer is over it; it returns to `shape` when the pointer leaves.
// - `shapes` + `interval`: without `shape`, it cycles through the list, each shape staying `interval` ms. The cycle runs
//   only while on screen and never under reduced motion.
// - It is decoration unless it has a `label`: the photo's own `alt` names the person, so the frame needs no label.
// When to use it: give avatars, cover art and badges a little character without changing the content.
import { ShapeMorph } from "march/animation"
import { Picture, Button, Badge } from "march/ui"

// The creator's photo, drawn as SVG and turned into a blob: address (no image file needed): a face with a chef's hat on a warm background.
const PHOTO = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect width="120" height="120" fill="#f4b183"/>
  <circle cx="60" cy="74" r="28" fill="#f9d7b5"/>
  <circle cx="50" cy="70" r="3" fill="#3b2a20"/><circle cx="70" cy="70" r="3" fill="#3b2a20"/>
  <path d="M50 84 q10 8 20 0" stroke="#3b2a20" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M36 46 q-8 -22 14 -22 q10 -12 22 0 q22 0 14 22 Z" fill="#ffffff"/>
  <rect x="38" y="42" width="44" height="10" rx="3" fill="#ffffff"/>
</svg>`], { type: "image/svg+xml" }))

export function CreatorProfile() {
  return <div sx={{ flex: "col", gap: 3, radius: 3 }} style={{ border: "1px solid var(--m-border)", overflow: "hidden", maxWidth: "26rem" }}>
    {/* The cover: a colour field cycling through soft shapes, slowly (interval) and gently (duration, easing). */}
    <div sx={{ flex: "row", gap: 3, p: 3 }} style={{ background: "var(--m-surface-2)", justifyContent: "flex-end" }}>
      <ShapeMorph shapes={["blob", "flower", "circle"]} interval={3000} duration={1200} easing="in-out" color="brand-orange" size={48} />
      <ShapeMorph shapes={["hexagon", "diamond", "square"]} interval={3400} duration={1200} easing="in-out" color="brand-gold" size={32} />
    </div>
    <div sx={{ flex: "row", gap: 3, p: 3 }} style={{ alignItems: "center" }}>
      {/* The photo: a circle that blooms into a flower on hover. The Picture's alt names the person. */}
      <ShapeMorph shape="circle" hover="flower" size={96}>
        <Picture src={PHOTO} alt="Şef Melis Aydın" />
      </ShapeMorph>
      <div sx={{ flex: "col", gap: 1 }} style={{ flex: "1" }}>
        <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
          <strong>Melis Aydın</strong>
          {/* The badge: a tiny star-shaped field with a label, since it means something ("verified chef"). */}
          <ShapeMorph shape="star" color="brand-gold" size={18} label="Usta şef rozeti" />
        </div>
        <span sx={{ text: "sm", color: "muted" }}>Ege mutfağı · 128 tarif</span>
        <div sx={{ flex: "row", gap: 2 }}>
          <Badge>Zeytinyağlılar</Badge>
          <Badge>Hamur işi</Badge>
        </div>
      </div>
      <Button size="sm">Takip et</Button>
    </div>
  </div>
}
