// HiringPipeline: a real recruiting screen: the six default hiring stages, candidate cards with stars and days in
// stage, an activity log fed by onMove, and a profile panel opened from a card's name.
//
// What it shows:
// - The default `stages` (hiringStages()): applied, screening, interview, offer, hired, not moving on; their titles
//   are translated, and labels.stages renames any of them by id.
// - `onMove(candidate, from, to)`: the hook to save the move or send a mail; here it writes our activity log.
// - `onOpen(candidate)`: giving it turns each name into a button; we open a small profile card.
// - `now`: "today" for the days in stage (red after two weeks); fixed here so the example reads the same every day.
// - `bind:query` and `bind:position`: our own "Açık pozisyonlar" buttons above the board set the position filter.
// When to use it: an applicant tracking screen, an internship programme, any people pipeline.
import { ApplicationBoard, type Candidate } from "march/company"
import { Card, Button, Badge } from "march/ui"

const NOW = Date.UTC(2026, 11, 5)
const PEOPLE: Candidate[] = [
  { id: "a1", name: "Ayşe Yılmaz", position: "Ürün tasarımcısı", stage: "applied", rating: 4, since: "2026-12-02", tags: ["Portfolyo"] },
  { id: "a2", name: "Mert Kaya", position: "Ön yüz geliştirici", stage: "screening", rating: 3, since: "2026-11-25" },
  { id: "a3", name: "Ece Demir", position: "Ön yüz geliştirici", stage: "interview", rating: 5, since: "2026-11-10", tags: ["Uzaktan"] },
  { id: "a4", name: "Burak Şen", position: "Ürün tasarımcısı", stage: "offer", rating: 4, since: "2026-12-01" },
  { id: "a5", name: "Selin Ok", position: "Veri analisti", stage: "applied", since: "2026-12-04" },
  { id: "a6", name: "Okan Er", position: "Veri analisti", stage: "rejected", rating: 2, since: "2026-11-15" },
]
const STAGE_NAMES: Record<string, string> = { applied: "Başvuru", screening: "Ön eleme", interview: "Mülakat", offer: "Teklif", hired: "İşe alındı", rejected: "Devam edilmiyor" }

export function HiringPipeline() {
  let $people: Candidate[] = PEOPLE
  let $query = ""
  let $position = ""
  let $log: string[] = []
  let $profile: Candidate | null = null
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <strong>Açık pozisyonlar:</strong>
      {["Ürün tasarımcısı", "Ön yüz geliştirici", "Veri analisti"].map((p) =>
        <Button size="sm" variant="ghost" on:click={() => { $position = p }}>{p}</Button>)}
      <Button size="sm" variant="ghost" on:click={() => { $position = ""; $query = "" }}>Hepsi</Button>
    </div>
    {/* labels.stages: our names per stage id; days(n) and rating(n) are functions of a number. */}
    <ApplicationBoard candidates={$people} setCandidates={(v: Candidate[]) => { $people = v }} bind:query={$query} bind:position={$position} now={NOW}
      onMove={(c: Candidate, from: string, to: string) => { $log = [`${c.name}: ${STAGE_NAMES[from] ?? from} → ${STAGE_NAMES[to] ?? to}`, ...$log].slice(0, 5) }}
      onOpen={(c: Candidate) => { $profile = c }}
      labels={{ search: "Aday ara", position: "Pozisyon", allPositions: "Tüm pozisyonlar", days: (n: number) => `${n} gün`, rating: (n: number) => `${n} / 5 puan`, stages: STAGE_NAMES }} />
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "flex-start" }}>
      {/* The activity log: newest first; role="log" lets screen readers follow new lines politely. */}
      <div style={{ flex: "1 1 16rem" }}>
        <Card title="Son hareketler">
          <ul role="log" sx={{ flex: "col", gap: 1 }}>
            {() => ($log.length ? $log.map((line) => <li>{line}</li>) : <li>Henüz taşıma yok. Bir kartı sürükleyin.</li>)}
          </ul>
        </Card>
      </div>
      {() => {
        const c = $profile
        return c
          ? <div style={{ flex: "1 1 16rem" }}>
              <Card title={c.name}>
                <div sx={{ flex: "col", gap: 2 }}>
                  <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
                    <Badge>{c.position ?? ""}</Badge>
                    <Badge tone="info">{STAGE_NAMES[c.stage] ?? c.stage}</Badge>
                  </div>
                  <p sx={{ text: "sm", color: "muted" }}>{`Aşamaya giriş: ${c.since ?? "bilinmiyor"}`}</p>
                  <Button size="sm" variant="ghost" on:click={() => { $profile = null }}>Kapat</Button>
                </div>
              </Card>
            </div>
          : null
      }}
    </div>
  </div>
}
