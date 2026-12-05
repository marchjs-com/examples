// DataExportRequestLab: the full-featured DataExportRequest example; it uses every prop at least once.
//
// Props shown here: categories, selected, formats, format, request, history, onRequest, onDownload, onCancel,
// etaHours, legal, now, labels, icons, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// DataExportRequestLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { DataExportRequest, type ExportRequest } from "march/account"
import { Button } from "march/ui"
import { gift, undo } from "march/icons"

// A fixed clock: the countdown, "expired" and every date read `now`, so the example (and its tests) never depend on
// today's date. In an app leave `now` out (the real time) or pass your server's time.
const NOW = new Date(2026, 5, 15, 12, 0)
const DAY = 864e5
const at = (days: number) => new Date(NOW.getTime() + days * DAY)

export function DataExportRequestLab() {
  // The Lab's state: the current request (driven by the buttons below, as a server would) and what the hooks got.
  let $req: ExportRequest | null = null
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "40rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $req = { id: "r9", status: "preparing", progress: 0.6, requestedAt: at(-1), format: "xml" } }}>Sunucu: hazırlanıyor</Button>
      <Button size="sm" on:click={() => { $req = { id: "r9", status: "ready", size: 52_000_000, format: "xml", requestedAt: at(-1), expiresAt: at(2) } }}>Sunucu: hazır</Button>
      <Button size="sm" on:click={() => { $req = { id: "r9", status: "failed", error: "Depolama dolu", requestedAt: at(-1) } }}>Sunucu: hata</Button>
      <Button size="sm" on:click={() => { $req = null }}>Sunucu: sıfırla</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son istek: ${$log}`}</p>
    {/* The props, group by group:
        - class: our own class (the tests find the panel by it).
        - categories: { id, label, size (bytes), hint, required }. A required one is always included (a locked box).
        - selected: the ids picked at first (default all of them); here photos start unpicked.
        - formats / format: the offered formats (ids of the built-in three, or { value, label, hint }) and the first
          pick. The picked one's hint is shown under the choice.
        - request: the current request from the app, read live (here the buttons above play the server).
        - history: earlier requests; a ready one that has not expired gets its own Download.
        - onRequest / onDownload / onCancel: the hooks. A returned promise makes the button busy; a rejection shows
          its message in an alert.
        - etaHours: "This usually takes about N hours" while there is no progress.
        - legal: the note at the end (text or nodes).
        - now: the clock (see NOW above).
        - labels: every text; texts with a number or a date are functions.
        - icons: own icons (glyphs from march/icons, a node or text) for download, again (request again) and archive
          (the ready panel); false hides one.
        - motion: how a new status comes in: "rise" (default), "fade", "none" / false, or (el, status) => playback. */}
    <DataExportRequest class="lab-export"
      categories={[
        { id: "profile", label: "Profil", size: 64_000, required: true },
        { id: "posts", label: "Gönderiler", size: 12_000_000, hint: "Metinler ve bağlantılar" },
        { id: "photos", label: "Fotoğraflar", size: 1_200_000_000 },
      ]}
      selected={["profile", "posts"]}
      formats={["json", "csv", { value: "xml", label: "XML", hint: "Eski sistemlere aktarmak için" }]}
      format="xml"
      request={() => $req}
      history={[{ id: "r1", status: "ready", requestedAt: at(-3), expiresAt: at(4), format: "json", categories: ["profile"] }]}
      onRequest={(choice) => { $log = `${choice.format}: ${choice.categories.join(", ")}`; $req = { id: "r9", status: "requested", requestedAt: NOW, ...choice } }}
      onDownload={(r) => { $log = `indir ${r.id}` }}
      onCancel={() => { $log = "iptal"; $req = null }}
      etaHours={6}
      legal={<p>KVKK md. 11: verilerinin bir kopyasını istemek hakkındır.</p>}
      now={() => NOW}
      labels={{ request: "Arşivi hazırla", again: "Bir daha dene", title: "Veri arşivi", history: "Geçmiş istekler", usually: (h: number) => `Genelde ${h} saat sürer.` }}
      icons={{ archive: gift, again: undo }}
      motion="fade" />
  </div>
}
