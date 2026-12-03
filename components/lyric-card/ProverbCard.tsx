import { Button } from "march/ui"
import { LyricCard } from "march/player"

// ProverbCard: the proverb of the day. Each press of the button shows a new saying in a new color set; the card can
// be downloaded as an image. Use this pattern when the text and the palette are plain values you change over time:
// lines and palette accept functions, so the card updates itself when the state they read changes.
// The proverbs are Turkish content and stay as they are.
const PROVERBS = [
  "Damlaya damlaya göl olur",
  "Ağaç yaşken eğilir",
  "Sakla samanı, gelir zamanı",
  "Bir elin nesi var, iki elin sesi var",
]
// Three complete palettes: background, text, accent, muted text, and `dark` (whether the card counts as dark, which
// chooses the matching grain and shadow).
const COLORS = [
  { bg: "#14213d", fg: "#f5f3ee", accent: "#fca311", muted: "#c9c6bd", dark: true },
  { bg: "#f1ede4", fg: "#1d1b16", accent: "#d1495b", muted: "#5b574e", dark: false },
  { bg: "#0b3d2e", fg: "#effaf4", accent: "#7ee0a8", muted: "#b5d6c4", dark: true },
]

export function ProverbCard() {
  // Reactive state: the index of the saying shown. Both lists wrap around with %, so it can simply keep counting.
  let $i = 0
  return <div sx={{ flex: ["col", "center"], gap: 2 }}>
    {/* lines and palette are functions of $i, so the card swaps text and colors together. quote picks the quote mark
        glyph, align centers the text, brand is the small signature. share={false} hides the share button; the
        download button stays, which is the "download as an image" part. */}
    <LyricCard lines={() => PROVERBS[$i % PROVERBS.length]!} palette={() => COLORS[$i % COLORS.length]} title="Günün sözü" artist="Atasözü"
      quote="❝" align="center" brand="her gün bir söz" share={false} width="18rem" />
    {/* "Başka bir söz" = "another saying". */}
    <Button variant="ghost" on:click={() => { $i++ }}>🎲 Başka bir söz</Button>
  </div>
}
