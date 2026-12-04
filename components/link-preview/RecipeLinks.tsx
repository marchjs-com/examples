// RecipeLinks: a creative, simple LinkPreview. A friend's list of favourite recipe links, each one unfurled into a
// card, a row or a single line.
//
// What it shows and why: when you already know what a page says about itself (stored with the message, or written by
// hand as here), give it as `data`: no request is made at all. The three variants fit different places: "card" (image
// on top) for a feed, "row" (image at the side) for a list, "compact" (one line) for a dense chat. The images are tiny
// inline SVG drawings (data: URLs), so nothing is loaded from the internet.
// Each card is one link that opens in a new tab; a screen reader hears its title and "opens in a new tab".
import { LinkPreview } from "march/text"

// A square picture with one big emoji on a colour, as a data: URL (encodeURIComponent keeps the SVG valid in a URL).
const art = (emoji: string, bg: string) => `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="${bg}"/><text x="60" y="54" font-size="40" text-anchor="middle">${emoji}</text></svg>`)}`

export function RecipeLinks() {
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <p><strong>Elif'in tarif listesi 🍳</strong></p>
    {/* variant="card": the default; the image on top, then the site, the title and the description. */}
    <LinkPreview url="https://tarifler.example.com/menemen" variant="card"
      data={{ title: "Soğanlı mı soğansız mı? Kusursuz menemen", description: "Tartışmayı bitiren tarif, 15 dakikada hazır.", siteName: "Tarif Defteri", image: art("🍳", "#fde68a") }} />
    {/* variant="row": the image at the side, good for lists. */}
    <LinkPreview url="https://tarifler.example.com/pizza" variant="row"
      data={{ title: "Tavada 10 dakikalık pizza", description: "Fırın yok, maya yok, bahane yok.", siteName: "Tarif Defteri", image: art("🍕", "#fecaca") }} />
    {/* variant="compact": one line, no image and no description. */}
    <LinkPreview url="https://tarifler.example.com/limonata" variant="compact"
      data={{ title: "Naneli ev limonatası", siteName: "Tarif Defteri" }} />
  </div>
}
