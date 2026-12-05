// ApplicationBoardLab: the full-featured ApplicationBoard example; it uses every prop at least once.
//
// Props shown here: candidates + setCandidates (bind:candidates written out, as candidates is required), stages,
// query + setQuery (through bind:query), position + setPosition (through bind:position), now, onMove, onOpen, labels
// (search, allPositions, position, days, rating, stages), motion and class. hiringStages() gives the default stages we start from.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ApplicationBoardLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ApplicationBoard, hiringStages, type Candidate, type HiringStage } from "march/company"
import { Toggle, Button } from "march/ui"

// "Today" for the days in stage: 5 December 2026, fixed so the Lab and its tests read the same every day.
const NOW = Date.UTC(2026, 11, 5)

const PEOPLE: Candidate[] = [
  { id: "a", name: "Ayşe Yılmaz", position: "Tasarımcı", stage: "applied", rating: 4, since: "2026-12-01", tags: ["Portfolyo"] },
  { id: "b", name: "Mert Kaya", position: "Mühendis", stage: "interview", since: "2026-11-01", tags: ["Uzaktan"] },
  { id: "c", name: "Ece Demir", position: "Mühendis", stage: "applied" },
]

// The default six stages, with the offer colour changed: stages are plain data you can copy and edit.
const STAGES: HiringStage[] = hiringStages().map((s) => (s.id === "offer" ? { ...s, color: "brand-pink" } : s))

export function ApplicationBoardLab() {
  // Everything the panel changes, as signals.
  let $people: Candidate[] = PEOPLE
  let $query = ""
  let $position = ""
  let $still = false
  let $last = "—"
  return <div class="lab-apply-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" variant="ghost" on:click={() => { $position = "Mühendis" }}>Yalnız mühendis</Button>
      <Button size="sm" variant="ghost" on:click={() => { $query = "ayşe" }}>Ayşe'yi ara</Button>
      <Button size="sm" variant="ghost" on:click={() => { $people = PEOPLE; $query = ""; $position = ""; $last = "—" }}>Panoyu sıfırla</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `pozisyon: ${$position || "hepsi"} · son: ${$last} · Ece: ${$people.find((p) => p.id === "c")?.stage ?? "?"}`}</p>
    {/* The props, group by group:
        - candidates + setCandidates (bind:candidates in long form): a move writes the list back with the new stage and a new `since` (the day of `now`).
        - stages: the columns ({ id, title, color }); the default is hiringStages().
        - bind:query / bind:position: the search text and the position filter ("" = all).
        - now: "today" for the days in stage; a card waiting more than 14 days turns red (is-stale).
        - onMove(candidate, from, to): your hook to save the move; onOpen(candidate) turns the names into buttons.
        - labels: every text; days(n) and rating(n) are functions, stages renames columns by id.
        - motion: false / "none" draws the cards without motion; reduced motion does the same by itself.
        - class: our class on the root (the tests find the board by it).
        Keyboard: Tab to a card, Alt + ← / → moves it to the stage beside; the move is announced. */}
    <ApplicationBoard class="lab-apply" candidates={$people} setCandidates={(v: Candidate[]) => { $people = v }} stages={STAGES} bind:query={$query} bind:position={$position}
      now={NOW} motion={() => ($still ? "none" : true)}
      onMove={(c: Candidate, from: string, to: string) => { $last = `taşıma: ${c.name} ${from} → ${to}` }}
      onOpen={(c: Candidate) => { $last = `profil: ${c.name}` }}
      labels={{
        search: "Aday ara", allPositions: "Tüm pozisyonlar", position: "Pozisyon",
        days: (n: number) => `${n} gün`, rating: (n: number) => `${n} / 5 puan`,
        stages: { applied: "Başvuru", screening: "Ön eleme", interview: "Mülakat", offer: "Teklif", hired: "İşe alındı", rejected: "Devam edilmiyor" },
      }} />
  </div>
}
