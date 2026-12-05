// MovieNight: the smallest useful AgeGate — a film page rated 16+ that only asks "Are you 16 or older?".
//
// What it shows:
// - Whatever is inside <AgeGate> (its children) appears only after the check passes.
// - `mode="confirm"` asks a yes / no question instead of the date of birth: right for low-risk content where a
//   self-declaration is enough. "No" shows the blocked card.
// - `minAge` sets the limit (default 18); every text that mentions it follows.
// - `retry` adds "I entered it wrong" to the blocked card, so a slip of the finger is not final.
// When to use it: films, games and media with an age rating; use the date fields (the default mode) where the law
// asks for more than a yes.
import { AgeGate } from "march/account"
import { Badge } from "march/ui"

export function MovieNight() {
  return <div style={{ maxWidth: "30rem", minHeight: "20rem", borderRadius: "14px", background: "var(--m-surface-2)" }}>
    <AgeGate mode="confirm" minAge={16} retry>
      {/* The content behind the gate: drawn only after "Yes". */}
      <div sx={{ p: 4, gap: 2 }} style={{ display: "grid" }}>
        <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
          <strong sx={{ text: "lg" }}>Gece Yarısı Treni</strong>
          <Badge tone="warn">16+</Badge>
        </div>
        <p sx={{ color: "muted" }}>Son trenle eve dönen dört yabancı, raylarda durmayan bir sırla yüzleşir. 1 sa 48 dk · Gerilim</p>
      </div>
    </AgeGate>
  </div>
}
