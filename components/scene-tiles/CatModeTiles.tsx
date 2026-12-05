// CatModeTiles: the smallest fun SceneTiles. The house is run by a cat named Pamuk, and these are her "scenes": one
// press and the whole flat obeys. Only one mode at a time (a cat cannot nap and hunt at once).
//
// What it shows:
// - scenes: { id, name, icon, color, detail }; icon can be an emoji, color is a theme token ("brand-pink").
// - bind:active: the active scene's id is written back into $mode; our caption below reacts to it.
// - Pressing a tile fills it with its colour from the point you pressed; with reduced motion it fills at once.
// - The tiles are toggle buttons (aria-pressed) in one group; Tab enters the group, the arrow keys move between tiles.
// When to use it: any "pick one mood" control: a game's difficulty, a playlist vibe, a theme picker.
import { SceneTiles, type Scene } from "march/home"

const MODES: Scene[] = [
  { id: "uyku", name: "Şekerleme", icon: "😴", color: "brand-purple", detail: "Perdeler kapanır" },
  { id: "av", name: "Av saati", icon: "🐭", color: "brand-orange", detail: "Lazer nokta açılır" },
  { id: "mama", name: "Mama vakti", icon: "🍗", color: "brand-gold", detail: "Kap dolar" },
  { id: "sevgi", name: "Sevgi modu", icon: "💕", color: "brand-pink", detail: "Kucak hazırlanır" },
]

// What Pamuk says in each mode.
const SAYS: Record<string, string> = {
  uyku: "Pamuk: «Zzz… rahatsız etmeyin.»",
  av: "Pamuk: «Kırmızı nokta, bugün senin sonun!»",
  mama: "Pamuk: «Nihayet. Üç dakika geciktiniz.»",
  sevgi: "Pamuk: «Mırr… beş dakika, sonra git.»",
}

export function CatModeTiles() {
  let $mode: string | string[] | null = "uyku"
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "32rem" }}>
    {/* columns={2}: a 2 × 2 grid; labels.label names the group for screen readers. */}
    <SceneTiles scenes={MODES} bind:active={$mode} columns={2} labels={{ label: "Pamuk'un kipleri" }} />
    <p sx={{ text: "lg" }} aria-live="polite">{() => SAYS[String($mode)] ?? "Pamuk düşünüyor…"}</p>
  </div>
}
