// AdoptionPipeline: the smallest fun ApplicationBoard: an animal shelter's adoption board. The "candidates" are
// families who want to adopt, the "position" is the pet they applied for, and the stages are the shelter's own.
//
// What it shows:
// - `stages`: our own columns instead of the six hiring stages; `color` is a theme token for each column's dot.
// - `candidates` + `setCandidates` (the long form of bind:candidates; `candidates` is a required prop, so it is
//   written out): dragging a card (or Alt + ← / → on a focused card) writes the new stage back to our signal,
//   with a fresh `since` date, so our happy-ending counter below follows by itself.
// - `rating`: here the shelter's "home check" score out of 5, read-only stars named by labels.rating.
// - `tags`: small badges for what the family has (a garden, other pets).
// - `labels.position` / `labels.allPositions`: the filter that appears when there is more than one pet.
// When to use it: any board where people move through steps: adoptions, club memberships, volunteer onboarding.
import { ApplicationBoard, type Candidate, type HiringStage } from "march/company"

const STAGES: HiringStage[] = [
  { id: "form", title: "Form geldi", color: "brand-blue" },
  { id: "visit", title: "Ev ziyareti", color: "brand-purple" },
  { id: "meet", title: "Tanışma günü", color: "brand-orange" },
  { id: "home", title: "Yuva buldu 🏡", color: "brand-green" },
]

const FAMILIES: Candidate[] = [
  { id: "f1", name: "Aksoy ailesi", position: "Pamuk (kedi)", stage: "form", tags: ["Bahçeli ev"] },
  { id: "f2", name: "Zeynep Ural", position: "Karabaş (köpek)", stage: "visit", rating: 5, tags: ["Koşu sever"] },
  { id: "f3", name: "Demirci ailesi", position: "Pamuk (kedi)", stage: "meet", rating: 4, tags: ["Başka kedi var"] },
  { id: "f4", name: "Selim Taş", position: "Fındık (tavşan)", stage: "form" },
]

export function AdoptionPipeline() {
  let $families: Candidate[] = FAMILIES
  return <div sx={{ flex: "col", gap: 2 }}>
    <h3>Patiler Barınağı · sahiplendirme panosu</h3>
    {/* Drag a card, or focus it and press Alt + ← / →, to move it. Keyboard moves are announced by the board.
        Motion: the cards come in with a short animation; motion="none" or reduced motion turns it off. */}
    <ApplicationBoard candidates={$families} setCandidates={(v: Candidate[]) => { $families = v }} stages={STAGES}
      labels={{ search: "Aile ya da hayvan ara", position: "Hayvan", allPositions: "Tüm hayvanlar", rating: (n: number) => `Ev kontrolü: ${n} / 5` }} />
    <p sx={{ text: "sm", color: "muted" }} role="status">
      {() => `Yuva bulan: ${$families.filter((f) => f.stage === "home").length} / ${$families.length}`}
    </p>
  </div>
}
