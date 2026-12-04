import { FreeSlotFinder, type Attendee, type FreeSlot, type TimeRange } from "march/time"
import { Badge } from "march/ui"

// FreeSlotFinderLab: every FreeSlotFinder prop in one place, the full-featured reference example.
// Props used: attendees, duration, onDuration, durations, date, days, dayStart, dayEnd, step, workHours, timeZone,
// quorum, fallback, limit, value + setValue (bind:value), onChange, onPick, ruler, common, avatars, renderChip, color,
// locale, labels, motion ({ band, chips, free }), label, class.
// Use it to look up a prop and as the fixture FreeSlotFinderLab.test.tsx checks. The day and the zones are fixed, so
// the suggestions are the same on any machine on any day.

const at = (t: string) => `2026-03-03T${t}`
const PEOPLE: Attendee[] = [
  { name: "Ayşe", busy: [{ start: at("09:00"), end: at("10:00") }, { start: at("13:00"), end: at("14:00") }] },
  { name: "Mert", timeZone: "Europe/Berlin", busy: [{ start: at("10:00"), end: at("11:30") }, { start: at("15:00"), end: at("17:00") }] },
]
// Someone busy all day: with them nobody-misses-out finds nothing, which the second finder uses to show `quorum`.
const ALL_DAY: Attendee = { name: "Can", busy: [{ start: at("08:00"), end: at("20:00") }] }

export function FreeSlotFinderLab() {
  let $pick: TimeRange | null = null
  let $len = 60
  let $changes = 0
  let $picked = "—"
  return <div sx={{ flex: "col", gap: 4 }}>
    {/* What the callbacks report; the lab-… classes are hooks for the tests. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Badge class="lab-picked">{$picked}</Badge>
      <Badge class="lab-changes" tone="info">{`${$changes} değişiklik`}</Badge>
      <Badge class="lab-len">{`${$len} dk`}</Badge>
    </div>

    {/* .lab-main:
        - duration + onDuration + durations: the switch offers 30 / 60 / 120 minutes and reports the choice.
        - date + days={1}, dayStart / dayEnd: one day, 08–20 on the timeline; step={15}: candidates every 15 minutes.
        - workHours: everyone's working day (Mert's in Berlin time, since he has his own zone); timeZone="UTC": the
          clock of the timeline and the busy times.
        - limit={4}: at most four suggestions.
        - bind:value + onChange + onPick: the picked range, every change (a pick, a clear) and the suggestion picked.
        - color, locale="en-US" (times like "12:00 PM"), label, labels (our "Top" badge and "Öneriler" heading).
        - motion: our own band entrance, chips pop in, the "everyone free" stretches do not grow in. */}
    <FreeSlotFinder class="lab-main" attendees={PEOPLE} duration={$len} onDuration={(m: number) => { $len = m }} durations={[30, 60, 120]}
      date="2026-03-03" days={1} dayStart={8} dayEnd={20} step={15} workHours={{ start: "09:00", end: "18:00" }} timeZone="UTC"
      limit={4} bind:value={$pick} onChange={() => { $changes = $changes + 1 }} onPick={(s: FreeSlot) => { $picked = `${s.rank}. ${s.start.slice(11)}` }}
      color="brand-blue" locale="en-US" label="Lab buluşması" labels={{ best: "Top", suggestions: "Öneriler" }}
      motion={{ band: [{ opacity: 0, transform: "scaleX(0)" }, { opacity: 1, transform: "none" }], chips: true, free: false }} />

    {/* .lab-quorum: three people, one busy all day.
        - quorum={2}: two of three free is enough; fallback={false}: no automatic "all but one" search.
        - ruler / common / avatars={false}: no time ruler, no "everyone free" row, no avatars on top.
        - renderChip: our own chip content with the free count; motion={false}: no motion at all. */}
    <FreeSlotFinder class="lab-quorum" attendees={[...PEOPLE, ALL_DAY]} date="2026-03-03" timeZone="UTC" quorum={2} fallback={false} ruler={false}
      common={false} avatars={false} motion={false} renderChip={(s: FreeSlot) => <span class="lab-chip">{`${s.start.slice(11)} (${s.free}/${s.total})`}</span>} />
  </div>
}
