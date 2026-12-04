import { TimeTracker, type TimeEntry, type TimeProject } from "march/time"
import { Badge } from "march/ui"

// TimeTrackerLab: every TimeTracker prop in one place, the full-featured reference example.
// Props used: entries + setEntries (bind:entries), onChange, projects, project, week, firstDay, manual, manualMinutes,
// undo, newId, labels (every text), motion ({ enter, bars }), onStart, onStop, onDelete, class.
// Use it to look up a prop and as the fixture TimeTrackerLab.test.tsx checks.

const PROJECTS: TimeProject[] = [
  { id: "konser", name: "Kordon konseri", color: "brand-orange" },
  { id: "ankara", name: "Ankara buluşması", color: "brand-blue" },
]
const H = 3600000

export function TimeTrackerLab() {
  // One finished entry of exactly one hour (two hours ago until one hour ago), id "e1".
  const now = Date.now()
  let $entries: TimeEntry[] = [{ id: "e1", description: "Sahne planı", project: "konser", start: now - 2 * H, end: now - H }]
  let $changes = 0
  let $last = "—"
  let $seq = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* What the callbacks report; the lab-… classes are hooks for the tests. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Badge class="lab-count">{`${$entries.length} kayıt`}</Badge>
      <Badge class="lab-changes" tone="info">{`${$changes} değişiklik`}</Badge>
      <Badge class="lab-last">{$last}</Badge>
    </div>
    {/* TimeTracker props, one idea each:
        - bind:entries + onChange: the data and a callback for every change.
        - projects / project="ankara": the picker and the project the next entry starts with.
        - week + firstDay={1}: the week bars, starting on Monday (default: from the locale).
        - manual + manualMinutes={20}: "Kayıt ekle" adds a 20-minute entry that ends now.
        - undo={false}: delete removes at once, without the undo toast (default true).
        - newId: our own ids ("lab1", "lab2"…) instead of time + random.
        - labels: every text and accessible name.
        - motion: { enter, bars } on (each could be false, and enter could be your own play() keyframes).
        - onStart / onStop / onDelete: the entry concerned. */}
    <TimeTracker class="lab-tracker" bind:entries={$entries} onChange={() => { $changes = $changes + 1 }}
      projects={PROJECTS} project="ankara" week firstDay={1} manual manualMinutes={20} undo={false}
      newId={() => { $seq = $seq + 1; return `lab${$seq}` }}
      labels={{ placeholder: "Ne yapıyorsun?", description: "Açıklama", project: "Proje", noProject: "Projesiz", start: "Başlat", stop: "Durdur",
        add: "Kayıt ekle", delete: "Kaydı sil", deleted: "Silindi", undo: "Geri al", startTime: "Başlangıç", endTime: "Bitiş",
        week: "Bu hafta", today: "Bugün", yesterday: "Dün", empty: "Kayıt yok", elapsed: "Geçen" }}
      motion={{ enter: true, bars: true }}
      onStart={() => { $last = "başladı" }} onStop={() => { $last = "durdu" }} onDelete={() => { $last = "silindi" }} />
  </div>
}
