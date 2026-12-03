import { SpeakerLabel, speakerColor } from "march/player"
import { Avatar } from "march/ui"

// CourtTranscript: a court record. Each line is introduced by an SDH-style (subtitles for the deaf and hard of
// hearing) [NAME] tag, and next to it sits an avatar in the same color as that speaker.
// Use this pattern when speaker identity must be consistent across components: speakerColor(name) gives the same
// color to the same name everywhere, so the avatar and the label always match.
// The names ("hâkim" = judge, "avukat" = lawyer) and lines are Turkish content and stay as they are.
const ROWS: [string, string][] = [["hâkim", "Tanığı dinleyelim."], ["İlker", "O gece evdeydim."], ["avukat", "İtiraz ediyorum!"]]

export function CourtTranscript() {
  return <div sx={{ flex: "col", gap: 2 }}>
    {ROWS.map(([who, line]) => <div sx={{ flex: ["row", "center"], gap: 2 }}>
      {/* The avatar takes its color from speakerColor(who), the same function SpeakerLabel uses internally. */}
      <Avatar name={who} size="sm" color={speakerColor(who)} />
      {/* variant="label" writes the name as a bracketed tag in capitals. lang="tr" makes the upper-casing follow
          Turkish rules (a lowercase i gets a dotted capital, not a plain I), so the names are capitalized correctly. */}
      <SpeakerLabel name={who} variant="label" lang="tr" />
      <span>{line}</span>
    </div>)}
  </div>
}
