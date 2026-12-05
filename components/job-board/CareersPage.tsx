// CareersPage: a real careers page: a short intro, the JobBoard with search and filters, and a side panel that opens
// with the job's details ("Ayrıntılar") or a short application form ("Başvur").
//
// What it shows:
// - `onOpen` and `onApply`: two hooks, two buttons on every card. Here they open our own panel; in an app they would
//   navigate to the job's page or open a dialog.
// - `bind:filters` + `bind:query`: the board's filters are ours, so a "Uzaktan işler" shortcut above the board can set
//   them, and the URL of a real page could keep them (?q=…&remote=remote).
// - `now`: "today" for the "New" badge and the "posted … ago" line; fixed here so the example reads the same every
//   day (leave it out in your app: it is then the real time).
// - The application form is March's Field + TextInput + Textarea; nothing is sent anywhere in this example.
// When to use it: a careers page, a school's internship board, a community job list.
import { JobBoard, type Job, type JobFilters } from "march/company"
import { Card, Button, Field, TextInput, Textarea, Badge } from "march/ui"

const NOW = Date.UTC(2026, 11, 5)
const JOBS: Job[] = [
  { id: "fe", title: "Ön yüz geliştirici", team: "Yazılım", location: "İstanbul", type: "full-time", remote: "hybrid", posted: "2026-12-03", tags: ["TypeScript", "Erişilebilirlik"], summary: "Müşteri panelimizi hızlı ve herkes için kullanılabilir yapacak ekibe katıl." },
  { id: "be", title: "Arka yüz geliştirici", team: "Yazılım", location: "Uzaktan", type: "full-time", remote: "remote", posted: "2026-11-30", tags: ["Node.js", "PostgreSQL"], summary: "Sipariş servislerimizi ölçeklendir." },
  { id: "pd", title: "Ürün tasarımcısı", team: "Tasarım", location: "İzmir", type: "full-time", remote: "remote", posted: "2026-11-20", tags: ["Arayüz", "Araştırma"], summary: "Kullanıcı görüşmelerinden ekranlara kadar." },
  { id: "in", title: "Tasarım stajyeri", team: "Tasarım", location: "Ankara", type: "internship", remote: "onsite", posted: "2026-12-01", tags: ["Öğrenci"], summary: "Üç aylık yaz stajı, haftada üç gün." },
  { id: "cs", title: "Müşteri destek uzmanı", team: "Destek", location: "Eskişehir", type: "part-time", remote: "hybrid", posted: "2026-10-28", tags: ["İletişim"], summary: "Hafta içi öğleden sonra vardiyası." },
]

export function CareersPage() {
  let $query = ""
  let $filters: JobFilters = {}
  // The side panel: which job and which view ("details" or "apply"); null when closed.
  let $job: Job | null = null
  let $view: "details" | "apply" = "details"
  let $sent = false
  const open = (job: Job, view: "details" | "apply") => { $job = job; $view = view; $sent = false }
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: "col", gap: 1 }}>
      <h3>Bizimle çalış</h3>
      <p sx={{ text: "sm", color: "muted" }}>Kadıköy'deki ofisimizde ya da uzaktan; açık pozisyonlarımız aşağıda.</p>
      {/* A shortcut that writes the bound filters: the chips inside the board follow. */}
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        <Button size="sm" variant="ghost" on:click={() => { $filters = { remote: ["remote"] } }}>Uzaktan işler</Button>
        <Button size="sm" variant="ghost" on:click={() => { $filters = {}; $query = "" }}>Hepsi</Button>
      </div>
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "flex-start" }}>
      <div style={{ flex: "2 1 22rem", minWidth: 0 }}>
        <JobBoard jobs={JOBS} now={NOW} newDays={7} bind:query={$query} bind:filters={$filters}
          onOpen={(job: Job) => open(job, "details")} onApply={(job: Job) => open(job, "apply")}
          labels={{ search: "Pozisyon ara", details: "Ayrıntılar", apply: "Başvur", isNew: "Yeni", teams: "Ekip", types: "Çalışma türü", places: "Çalışma yeri",
            found: (n: number) => `${n} açık pozisyon`, posted: (when: string) => `Yayın: ${when}`,
            type: { "full-time": "Tam zamanlı", "part-time": "Yarı zamanlı", contract: "Sözleşmeli", internship: "Staj" },
            remote: { onsite: "Ofiste", hybrid: "Hibrit", remote: "Uzaktan" },
            none: "Uyan pozisyon yok", noneHint: "Daha az süzgeç ya da başka bir kelime deneyin.", clear: "Süzgeçleri temizle" }} />
      </div>
      {/* The side panel: details or a short form for the job pressed on the board. */}
      {() => {
        const job = $job
        if (!job) return null
        return <div style={{ flex: "1 1 16rem" }}>
          <Card title={job.title}>
            <div sx={{ flex: "col", gap: 2 }}>
              <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
                {job.team ? <Badge>{job.team}</Badge> : null}
                {job.location ? <Badge tone="info">{job.location}</Badge> : null}
              </div>
              {$view === "details"
                ? <div sx={{ flex: "col", gap: 2 }}>
                    <p>{job.summary ?? ""}</p>
                    <Button size="sm" variant="primary" on:click={() => { $view = "apply" }}>Bu pozisyona başvur</Button>
                  </div>
                : $sent
                  ? <p role="status">Başvurunuz alındı. İki hafta içinde dönüş yapacağız.</p>
                  : <div sx={{ flex: "col", gap: 2 }}>
                      <Field label="Ad soyad" required><TextInput autocomplete="name" /></Field>
                      <Field label="E-posta" required><TextInput type="email" autocomplete="email" /></Field>
                      <Field label="Neden biz?"><Textarea rows={3} /></Field>
                      <Button size="sm" variant="primary" on:click={() => { $sent = true }}>Gönder</Button>
                    </div>}
              <Button size="sm" variant="ghost" on:click={() => { $job = null }}>Kapat</Button>
            </div>
          </Card>
        </div>
      }}
    </div>
  </div>
}
