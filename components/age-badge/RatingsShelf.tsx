import { AgeBadge } from "march/video"

// RatingsShelf: the age ratings of a catalogue in a row. The colour comes from the rating itself (ageTone): all ages
// green, 7+ blue, 13+ amber, 16+ / 18+ red-toned, through the theme's tones, so it follows light and dark themes.
// Use this pattern wherever a title shows who it is for: cards, detail pages, the player's start.
export function RatingsShelf() {
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <div sx={{ flex: ["row", "center"], gap: 2 }}>{["0+", "7+", "13+", "16+", "18+"].map((r) => <AgeBadge rating={r} />)}</div>
    {/* system="mpa": the US film ratings (G, PG, PG-13, R, NC-17); variant="solid": filled. */}
    <div sx={{ flex: ["row", "center"], gap: 2 }}>{["G", "PG", "PG-13", "R"].map((r) => <AgeBadge rating={r} system="mpa" variant="solid" />)}</div>
  </div>
}
