import { AgeBadge } from "march/video"
import { Toggle } from "march/ui"

// ParentalLock: the badge over a poster, as the player shows it at the start: the glass look reads on any picture,
// descriptors say why ("violence, fear"), and `locked` marks a title a kids profile cannot open.
// Use this pattern for the "rated 16+: violence" moment at the start of an episode, and for locked titles.
export function ParentalLock() {
  let $kids = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ position: "relative", height: "12rem", borderRadius: "1rem", background: "center / cover url(/media/cover-1.jpg)" }}>
      <div style={{ position: "absolute", insetInlineStart: "1rem", bottom: "1rem" }}>
        {/* size="lg": bigger on a big picture. labels.locked: the word after the lock. */}
        <AgeBadge rating="16+" variant="glass" size="lg" descriptors={["şiddet", "korku"]} locked={() => $kids} labels={{ locked: "Çocuk profilinde kilitli" }} />
      </div>
    </div>
    <Toggle bind:value={$kids} label="Çocuk profili" />
  </div>
}
