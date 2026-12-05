// ImageHotspotsLab: the full-featured ImageHotspots example; it uses every prop at least once.
//
// Props shown here: src, alt, spots, variant, open + setOpen (through bind:open), showAll, color, onSpot,
// labels (showAll, hideAll, view, spot), motion, children (the second picture) and class.
// Spot fields shown: id, x, y, title, price, text, image, href and cta.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ImageHotspotsLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ImageHotspots, type Hotspot } from "march/photo"
import { Button, Segmented, Toggle } from "march/ui"

const svgUrl = (svg: string) => URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
// An outfit drawing (a person in a hat, a jacket and shoes) for the first picture.
const OUTFIT = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">
  <rect width="300" height="400" fill="#f4efe9"/>
  <ellipse cx="150" cy="70" rx="70" ry="14" fill="#3b3b58"/><rect x="115" y="30" width="70" height="42" rx="10" fill="#3b3b58"/>
  <circle cx="150" cy="95" r="28" fill="#e9b48a"/>
  <path d="M95 130 h110 l15 120 h-140 Z" fill="#c8553d"/>
  <rect x="112" y="250" width="30" height="100" fill="#2d4059"/><rect x="158" y="250" width="30" height="100" fill="#2d4059"/>
  <rect x="100" y="350" width="45" height="18" rx="8" fill="#222"/><rect x="155" y="350" width="45" height="18" rx="8" fill="#222"/>
</svg>`)
const swatch = (fill: string) => svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect width="72" height="72" rx="10" fill="${fill}"/></svg>`)

// Every spot field once: href + cta give the card its link button ("#lab-…": a link inside this page).
const SPOTS: Hotspot[] = [
  { id: "hat", x: 0.5, y: 0.13, title: "Fötr şapka", price: "₺890", text: "Yün keçe, iki beden", image: swatch("#3b3b58"), href: "#lab-hat", cta: "Şapkaya git" },
  { id: "jacket", x: 0.5, y: 0.45, title: "Kısa ceket", price: "₺2.300", text: "Pamuklu kanvas" },
  { id: "shoes", x: 0.36, y: 0.9, title: "Deri ayakkabı", price: "₺1.750", href: "#lab-shoes" },
]
// The second picture's spots: only ids, places and titles (tags need nothing more).
const PARTS: Hotspot[] = [
  { id: "screen", x: 0.5, y: 0.35, title: "Ekran" },
  { id: "keys", x: 0.5, y: 0.8, title: "Klavye" },
]

type Variant = "dot" | "tag"

export function ImageHotspotsLab() {
  let $open: string | null = null
  let $variant: Variant = "dot"
  let $showAll = true
  let $still = false
  let $log = "—"
  return <div class="lab-hot-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Nokta biçimi" bind:value={$variant} options={[{ value: "dot", label: "İğne" }, { value: "tag", label: "Etiket" }]} />
      <Toggle label="Etiket düğmesi" bind:value={$showAll} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      {/* bind:open from outside: our button opens the jacket's card, the other closes any card. */}
      <Button size="sm" on:click={() => { $open = "jacket" }}>Ceketi aç</Button>
      <Button size="sm" variant="ghost" on:click={() => { $open = null }}>Kartı kapat</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Açık: ${$open ?? "yok"} · Son açılan: ${$log}`}</p>
    {/* The props, group by group:
        - src / alt: the picture and its text (the picture keeps its own alt; pins are separate buttons).
        - spots: where each pin sits (x, y: 0–1) and what its card says.
        - variant: "dot" (pulsing pins) or "tag" (always-visible labels with title and price).
        - bind:open: the open card's spot id; onSpot: called when a card opens (analytics, a log).
        - showAll: the "Show tags" button of the dot variant (false hides it).
        - color: the pins' colour token; class: our class on the figure (the tests use it).
        - labels: showAll / hideAll (the button's texts), view (the default link text when a spot has no cta) and
          spot (each pin's accessible name, from its title).
        - motion: false / "none" stops the pulse; reduced motion stops it by itself.
        variant and showAll are read when the picture is drawn, so the block below redraws it when they change. */}
    {() => {
      const variant = $variant
      const showAll = $showAll
      return <div style={{ maxWidth: "22rem" }}>
        <ImageHotspots class="lab-hot" src={OUTFIT} alt="Şapkalı, ceketli bir kişinin çizimi" spots={SPOTS}
          variant={variant} showAll={showAll} bind:open={$open} color="brand-pink"
          onSpot={(spot: Hotspot) => { $log = spot.id }} motion={() => ($still ? "none" : true)}
          labels={{ showAll: "Etiketleri göster", hideAll: "Etiketleri gizle", view: "İncele", spot: (title: string) => `${title} ayrıntısı` }} />
      </div>
    }}
    {/* children: our own media instead of src (any node: a Picture, a video, an inline drawing); motion={false}. */}
    <div style={{ maxWidth: "22rem" }}>
      <ImageHotspots class="lab-hot-own" variant="tag" motion={false} spots={PARTS}>
        <svg viewBox="0 0 300 200" role="img" aria-label="Dizüstü bilgisayar çizimi" style={{ display: "block", width: "100%", height: "auto" }}>
          <rect width="300" height="200" fill="var(--m-surface-2)" />
          <rect x="70" y="25" width="160" height="100" rx="8" fill="var(--m-cat-2)" />
          <path d="M40 140 h220 l20 30 h-260 Z" fill="var(--m-cat-4)" />
        </svg>
      </ImageHotspots>
    </div>
  </div>
}
