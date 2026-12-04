import { SkipButton } from "march/video"
import { Slider } from "march/ui"

// PodcastChapters: SkipButton without a player. Drag the slider (a stand-in for any timeline): inside an ad break the
// pill offers "Skip ad", inside the recap "Skip recap"; pressing it calls onSkip and we move the slider ourselves.
// Use this pattern when your own audio or slideshow has a timeline, not a March player.
export function PodcastChapters() {
  let $t = 30
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {/* - time: the current time as a function (no player). onSkip(range): we jump to range.end ourselves.
        - placement="inline": no absolute positioning, it sits in the flow; look="solid": a filled button.
        - labels: own texts per kind. */}
    <div style={{ minHeight: "3rem" }}>
      <SkipButton time={() => $t} placement="inline" look="solid" onSkip={(r) => { $t = r.end }}
        ranges={[{ start: 0, end: 20, kind: "recap" }, { start: 40, end: 70, kind: "ad" }]} labels={{ ad: "Reklamı geç" }} />
    </div>
    <Slider bind:value={$t} min={0} max={120} ariaLabel="Bölüm zamanı" />
  </div>
}
