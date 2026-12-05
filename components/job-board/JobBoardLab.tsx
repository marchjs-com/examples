// JobBoardLab: the full-featured JobBoard example; it uses every prop at least once.
//
// Props shown here: jobs, query + setQuery (through bind:query), filters + setFilters (through bind:filters),
// newDays, now, onApply, onOpen, labels (search, found, none, noneHint, clear, apply, details, isNew, posted, type,
// remote, teams, types, places), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// JobBoardLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { JobBoard, type Job, type JobFilters } from "march/company"
import { Segmented, Toggle, Button } from "march/ui"

// "Today" for the New badges: 5 December 2026. A fixed day keeps the Lab and its tests the same on every machine.
const NOW = Date.UTC(2026, 11, 5)

// Every field of a job at least once; three teams, four types, three places, so all chip rows appear.
const JOBS: Job[] = [
  { id: "fe", title: "Ön yüz geliştirici", team: "Yazılım", location: "İstanbul", type: "full-time", remote: "hybrid", posted: "2026-12-03", salary: "Aylık brüt 90–120 bin ₺", summary: "Panelimizi hızlı ve erişilebilir yapan ekip.", tags: ["TypeScript", "Erişilebilirlik"] },
  { id: "pd", title: "Ürün tasarımcısı", team: "Tasarım", location: "İzmir", type: "full-time", remote: "remote", posted: "2026-11-20", summary: "Araştırmadan ekrana.", tags: ["Arayüz"] },
  { id: "in", title: "Tasarım stajyeri", team: "Tasarım", location: "Ankara", type: "internship", remote: "onsite", posted: "2026-12-01", tags: ["Öğrenci"] },
  { id: "da", title: "Veri analisti", team: "Veri", location: "İstanbul", type: "contract", remote: "remote", posted: "2026-11-10", tags: ["SQL"] },
  { id: "cs", title: "Destek uzmanı", team: "Veri", location: "Eskişehir", type: "part-time", remote: "hybrid", posted: "2026-10-28" },
]

export function JobBoardLab() {
  // Everything the panel changes, as signals.
  let $query = ""
  let $filters: JobFilters = {}
  let $newDays = 7
  let $still = false
  let $last = "—"
  return <div class="lab-jobs-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Yeni sayılma süresi" bind:value={$newDays}
        options={[{ value: 3, label: "3 gün yeni" }, { value: 7, label: "7 gün yeni" }]} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" variant="ghost" on:click={() => { $filters = { team: ["Tasarım"] } }}>Yalnız tasarım ekibi</Button>
      <Button size="sm" variant="ghost" on:click={() => { $query = "stajyer" }}>Stajyer ara</Button>
      <Button size="sm" variant="ghost" on:click={() => { $query = "astronot" }}>Astronot ara</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `arama: "${$query}" · ekip: ${($filters.team ?? []).join(",") || "hepsi"} · son: ${$last}`}</p>
    {/* The props, group by group:
        - jobs: the positions; only id and title are required.
        - bind:query / bind:filters: the search text and { team, type, remote } lists, written back by the board.
        - newDays + now: a job posted less than newDays before `now` gets the New badge; `now` also feeds "posted".
        - onApply / onOpen: each gives every card its button; without them a card has no buttons.
        - labels: every text; found(n) and posted(when) are functions, type and remote rename the kinds.
        - motion: false / "none" makes the cards jump instead of gliding; reduced motion does the same by itself.
        - class: our class on the root (the tests find the board by it).
        newDays is read once, and the glide is set up when the board is drawn, so the block below redraws the board
        when either changes; the other props are live. Keyboard: the chips are toggle buttons, the search a labelled
        search field, every card an article headed by its title. */}
    {() => {
      const days = $newDays
      const still = $still
      return <JobBoard class="lab-jobs" jobs={JOBS} bind:query={$query} bind:filters={$filters} newDays={days} now={NOW}
        onApply={(job: Job) => { $last = `başvuru: ${job.title}` }} onOpen={(job: Job) => { $last = `ayrıntı: ${job.title}` }}
        motion={still ? "none" : true}
        labels={{
          search: "Pozisyon ara", found: (n: number) => `${n} açık pozisyon`, none: "Uyan pozisyon yok",
          noneHint: "Daha az süzgeç ya da başka bir kelime deneyin.", clear: "Süzgeçleri temizle", apply: "Başvur", details: "Ayrıntılar",
          isNew: "Yeni", posted: (when: string) => `Yayın: ${when}`,
          type: { "full-time": "Tam zamanlı", "part-time": "Yarı zamanlı", contract: "Sözleşmeli", internship: "Staj" },
          remote: { onsite: "Ofiste", hybrid: "Hibrit", remote: "Uzaktan" },
          teams: "Ekipler", types: "Çalışma türü", places: "Çalışma yeri",
        }} />
    }}
  </div>
}
