// CuriousCat: the smallest fun ImageHotspots — a drawing of a cat with pulsing pins on its ears, whiskers and tail.
// Press a pin to read a cat fact; "Etiketleri göster" writes every pin's name on the picture at once.
//
// What it shows:
// - src + alt: the picture. Here it is an SVG drawing turned into a blob: address in code, so no image file is needed;
//   a real app passes a photo address.
// - spots: { id, x, y, title, text }. x and y are shares (0–1) of the picture's width and height, so a pin stays on
//   the ear at any size.
// - The pins pulse on the motion engine (an endless loop that stays still under reduced motion); motion={false}
//   turns it off for good.
// - Keyboard: the pins are one tab stop, the arrow keys move between them, Escape closes the card.
// When to use it: explain the parts of anything drawn: an animal, a plant, a machine, a map.
import { ImageHotspots, type Hotspot } from "march/photo"

// The drawing, 400 × 300, kept as a string. URL.createObjectURL makes it a blob: address: March loads blob: (and
// PNG / JPEG / WebP data:) addresses into images, but not SVG data: URLs, since an SVG can carry script.
const CAT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#fde7c8"/>
  <path d="M290 230 q70 -10 60 -90" stroke="#e08a3c" stroke-width="18" fill="none" stroke-linecap="round"/>
  <ellipse cx="220" cy="225" rx="85" ry="55" fill="#f0a04b"/>
  <circle cx="150" cy="140" r="70" fill="#f0a04b"/>
  <path d="M95 105 L100 40 L140 85 Z M205 105 L200 40 L160 85 Z" fill="#e08a3c"/>
  <circle cx="125" cy="135" r="9" fill="#2b2b2b"/><circle cx="175" cy="135" r="9" fill="#2b2b2b"/>
  <path d="M143 160 l7 7 l7 -7 Z" fill="#d1495b"/>
  <path d="M140 168 L80 160 M140 172 L80 180 M160 168 L220 160 M160 172 L220 180" stroke="#5a3b1c" stroke-width="2"/>
</svg>`
const CAT_URL = URL.createObjectURL(new Blob([CAT], { type: "image/svg+xml" }))

// Typed as Hotspot[]: the editor checks every spot's fields.
const FACTS: Hotspot[] = [
  { id: "ear", x: 0.25, y: 0.17, title: "Kulaklar", text: "Her kulakta 32 kas var; sesin geldiği yöne ayrı ayrı dönerler." },
  { id: "whisker", x: 0.53, y: 0.55, title: "Bıyıklar", text: "Bir aralıktan geçip geçemeyeceğini bıyıklarıyla ölçer." },
  { id: "tail", x: 0.86, y: 0.5, title: "Kuyruk", text: "Dik ve ucu kıvrık kuyruk: “Seni gördüğüme sevindim.”" },
]

export function CuriousCat() {
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "30rem" }}>
    {/* color: the pins' colour token. labels: the "Show tags" button's two texts in Turkish. */}
    <ImageHotspots src={CAT_URL} alt="Turuncu bir kedi çizimi" spots={FACTS} color="brand-orange"
      labels={{ showAll: "Etiketleri göster", hideAll: "Etiketleri gizle" }} />
  </div>
}
