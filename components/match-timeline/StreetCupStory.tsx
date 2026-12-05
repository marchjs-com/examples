// StreetCupStory: the smallest fun MatchTimeline: a street match between the neighbourhood's cats and dogs, told minute
// by minute. No controls, no strip: just the story of the match on its centre line.
//
// What it shows:
// - `events` in any order: each one has a minute, a type and a side ("home" on the start side, "away" on the end
//   side); a "note" without a side sits in the middle (here the half-time whistle and the "ball over the wall").
// - Goals carry the running score by themselves ("· 1–0"); an own goal counts for the other side.
// - `home` / `away` take a plain name (a string): the component draws a crest from its first letters.
// - `labels.type` renames the event types: our own playful words instead of "Goal" and "Yellow card".
// - controls={false} and strip={false}: only the list, for a small card or a story page.
// - order="asc": oldest first, so it reads like a story from kick-off to the final whistle.
// When to use it: a club newsletter, a kids' league page, a match report under an article.
import { MatchTimeline, type MatchEvent } from "march/sports"

// The street match. `detail` is the assist for a goal, the player who went off for a "sub", the text of a note.
const STORY: MatchEvent[] = [
  { minute: 3, type: "goal", side: "home", player: "Pamuk", detail: "Tekir" },
  { minute: 9, type: "yellow", side: "away", player: "Karabaş" },
  { minute: 14, type: "note", detail: "Top bahçe duvarının üstünden uçtu, 5 dakika ara" },
  { minute: 21, type: "own-goal", side: "home", player: "Minnoş" },
  { minute: 25, type: "note", detail: "Devre arası: herkese limonata" },
  { minute: 31, type: "sub", side: "away", player: "Paşa", detail: "Karabaş" },
  { minute: 40, type: "goal", side: "away", player: "Paşa", detail: "Fındık" },
  { minute: 48, type: "goal", side: "home", player: "Tekir" },
]

export function StreetCupStory() {
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "34rem" }}>
    <h3>Sokak Kupası: Kediler 2–2 Köpekler</h3>
    <p sx={{ text: "sm", color: "muted" }}>50 dakikalık mahalle maçı; hakem bakkal Hasan amca.</p>
    {/* length={50}: a short street match; the strip is off here, but `length` is what it would be drawn against.
        labels.type: our own words per event type (every other type keeps its translated name).
        labels.assist / labels.off: how the assist and the player who went off are written.
        Motion: only a newly added event slides in; this list never changes, so nothing moves. */}
    <MatchTimeline home="Kediler" away="Köpekler" events={STORY} length={50} order="asc" controls={false} strip={false}
      labels={{
        label: "Sokak Kupası olayları",
        type: { goal: "GOOOL! ⚽", "own-goal": "Kendi kalesine (oops)", yellow: "Sarı kart (hakem kızdı)", sub: "Oyuncu değişti" },
        assist: (name: string) => `pas: ${name}`,
        off: (name: string) => `çıkan: ${name}`,
      }} />
  </div>
}
