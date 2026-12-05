// MoodBoard: a creative, simple BentoGrid. A colourful mood board of tiles in different sizes that pack themselves
// tightly and rise in one after another when the board comes into view.
//
// What it shows and why: a bento grid only needs `tiles`, each with an `id` and a `span` ("2x1" = two columns wide,
// one row tall). With the default `dense` packing, small tiles fill the holes the big ones leave, and the column count
// follows the width (narrow it: the big tiles shrink to fit). `color` tints a tile with a theme colour token; `icon`
// is a short text or an icon.
// Motion: the entrance (`reveal`) and the hover lift run on the motion engine and stop with reduced motion.
import { BentoGrid } from "march/workspace"

const TILES = [
  { id: "sea", span: "2x2", title: "Deniz", body: "Tuzlu rüzgâr, mavi saatler", icon: "🌊", color: "brand-blue" },
  { id: "sun", title: "Güneş", icon: "☀️", color: "brand-gold" },
  { id: "tea", title: "Çay", icon: "🍵", color: "brand-green" },
  { id: "book", span: "1x2", title: "Kitap", body: "Bir roman, yarım kalmış bir sayfa", icon: "📖", color: "brand-purple" },
  { id: "music", span: "2x1", title: "Müzik", body: "Akşamüstü caz listesi", icon: "🎷", color: "brand-orange" },
  { id: "cat", title: "Kedi", icon: "🐈", color: "brand-pink" },
] as const

export function MoodBoard() {
  // minWidth: the narrowest a column may be (the grid adds columns as the width allows); rowHeight: one row in px.
  // reveal="pop" and a longer stagger make the entrance playful.
  return <div sx={{ p: 3 }}>
    <BentoGrid tiles={[...TILES]} minWidth={140} rowHeight={120} reveal="pop" stagger={90} />
  </div>
}
