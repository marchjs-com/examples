// ShopTheRoom: a real "shop the look" screen of a furniture store. A living room picture carries a tag on every
// product: its name and price are always visible (variant="tag"); pressing one opens a card with a small picture
// and a line, and the side panel below offers "Sepete ekle" for the product whose card is open.
//
// What it shows:
// - variant="tag": small labels with the title and the price, always visible; no "Show tags" button is needed.
// - bind:open: the open card's spot id is ours, so the rest of the page (the cart panel) follows it, and our own
//   buttons can open a card.
// - onSpot: called when a card opens; a real store sends an analytics event there ("tag viewed").
// - spots carry price, text and image (the card's picture). With href (and cta) the card also gets a link button;
//   here the cart panel takes that role, so we leave it out.
// When to use it: product tags on a room or an outfit, the people in a team photo, the stands on a fair map.
import { ImageHotspots, type Hotspot } from "march/photo"
import { Button, Badge } from "march/ui"

// Builds a blob: address from SVG markup (March does not load SVG data: URLs into images); the room and the product
// thumbnails are drawn in code.
const svgUrl = (svg: string) => URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
const ROOM = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 380">
  <rect width="600" height="380" fill="#eef1ec"/><rect y="290" width="600" height="90" fill="#cdb79e"/>
  <rect x="380" y="50" width="150" height="110" fill="#ffffff" stroke="#8a9a8a" stroke-width="6"/>
  <path d="M120 60 q40 -40 80 0" stroke="#333" stroke-width="5" fill="none"/><path d="M118 60 L120 250" stroke="#333" stroke-width="5"/>
  <path d="M100 60 h40 l-10 30 h-20 Z" fill="#f2c14e"/>
  <rect x="200" y="200" width="230" height="80" rx="18" fill="#6d8f7a"/><rect x="190" y="230" width="250" height="60" rx="14" fill="#5b7a67"/>
  <circle cx="500" cy="250" r="35" fill="#a0522d"/><rect x="470" y="245" width="60" height="45" fill="#7a3e22"/>
  <path d="M500 215 q-25 -40 0 -70 q25 30 0 70" fill="#3f7d4a"/>
</svg>`)
const thumb = (fill: string) => svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect width="72" height="72" rx="10" fill="${fill}"/></svg>`)

const PRODUCTS: Hotspot[] = [
  { id: "lamp", x: 0.2, y: 0.2, title: "Yay lambader", price: "₺2.450", text: "Pirinç gövde, kumaş abajur", image: thumb("#f2c14e") },
  { id: "sofa", x: 0.52, y: 0.62, title: "Keten kanepe", price: "₺18.900", text: "Üç kişilik, yıkanabilir kılıf", image: thumb("#6d8f7a") },
  { id: "plant", x: 0.83, y: 0.5, title: "Saksıda kauçuk", price: "₺640", text: "Seramik saksıyla birlikte", image: thumb("#3f7d4a") },
]

export function ShopTheRoom() {
  // The open product's id (null: no card open) and the cart, both ours.
  let $open: string | null = null
  let $cart: string[] = []
  let $viewed = 0
  const $product = PRODUCTS.find((p) => p.id === $open)
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "40rem" }}>
    <ImageHotspots variant="tag" src={ROOM} alt="Yeşil kanepeli, lambaderli ve bitkili aydınlık bir oturma odası"
      spots={PRODUCTS} bind:open={$open} onSpot={() => { $viewed = $viewed + 1 }} />
    {/* The cart panel follows bind:open: it names the open product and adds it to the cart. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2, p: 3, radius: 3 }} style={{ alignItems: "center", border: "1px solid var(--m-border)" }}>
      <span sx={{ text: "sm" }} style={{ flex: "1 1 12rem" }}>
        {() => ($product ? `${$product.title} · ${$product.price}` : "Bir etikete dokun, ürünü gör")}
      </span>
      <Button size="sm" variant="primary" icon="lucide:shopping-cart" disabled={() => !$product}
        on:click={() => { if ($product) $cart = [...$cart, $product.id] }}>Sepete ekle</Button>
      <Badge tone="info">{() => `Sepet: ${$cart.length}`}</Badge>
    </div>
    {/* Our own buttons open a card through the same bind:open value (a "see the sofa" link elsewhere on the page). */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      {PRODUCTS.map((p) => <Button size="sm" variant="ghost" on:click={() => { $open = p.id }}>{p.title}</Button>)}
      <span sx={{ text: "sm", color: "muted" }}>{() => `${$viewed} kez ürün kartı açıldı`}</span>
    </div>
  </div>
}
