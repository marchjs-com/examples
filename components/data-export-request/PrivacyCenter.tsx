// PrivacyCenter: the "Download your data" section of a real privacy page. A pretend server prepares the archive in
// the background: the request goes requested → preparing (the bar fills) → ready for 7 days; earlier requests are
// listed and a legal note closes the section.
//
// What it shows:
// - The app owns the request: `request={() => $req}` is read live, so whatever your server says (a poll, a push, a
//   websocket message) drives the panel. onRequest only starts the work; here it returns nothing and the server
//   "pushes" the states into $req a moment later.
// - `progress` (0–1) fills the bar while preparing; without it the panel says how long it usually takes (`etaHours`).
// - A ready request has `expiresAt`: the panel shows the date with a countdown and turns into "expired" by itself
//   when the time comes, offering Request again.
// - `history` lists earlier requests with their status; a still-ready one gets its own Download button.
// - `onCancel` adds a Cancel button while the archive is being prepared.
// How to adapt: replace the timers with your API calls; keep `$req` as the single source of truth.
import { DataExportRequest, type ExportRequest } from "march/account"
import { Card } from "march/ui"

const DAY = 864e5
const CATEGORIES = [
  { id: "account", label: "Hesap bilgileri", size: 52_000, required: true, hint: "Ad, e-posta, telefon, giriş kayıtları" },
  { id: "orders", label: "Siparişler", size: 6_100_000, hint: "312 sipariş, faturalar ve iadeler" },
  { id: "addresses", label: "Adresler ve kartlar", size: 14_000, hint: "Kart numaraları maskelenmiş olarak" },
  { id: "reviews", label: "Değerlendirmeler", size: 480_000 },
  { id: "browsing", label: "Gezinme ve öneriler", size: 22_000_000, hint: "Son 12 ayın ürün görüntülemeleri" },
]

export function PrivacyCenter() {
  // The current request, exactly as the server reports it.
  let $req: ExportRequest | null = null
  let $past: ExportRequest[] = [{ id: "old", status: "expired", requestedAt: Date.now() - 60 * DAY, format: "csv", categories: ["account", "orders"] }]
  let timer: ReturnType<typeof setTimeout> | undefined
  // The pretend server: a few progress steps, then the archive is ready for 7 days.
  const serve = (choice: { categories: string[]; format: string }) => {
    const base = { id: `r${Date.now()}`, requestedAt: Date.now(), format: choice.format, categories: choice.categories }
    $req = { ...base, status: "requested" }
    let p = 0
    const step = () => {
      p += 0.25
      $req = p < 1 ? { ...base, status: "preparing", progress: p } : { ...base, status: "ready", size: 28_600_000, expiresAt: Date.now() + 7 * DAY }
      if (p < 1) timer = setTimeout(step, 800)
    }
    timer = setTimeout(step, 1200)
  }
  return <Card sx={{ p: 4 }} style={{ maxWidth: "42rem" }}>
    <h2 sx={{ text: "lg" }}>Verilerini indir</h2>
    <DataExportRequest categories={CATEGORIES} request={() => $req} history={() => $past} etaHours={12}
      onRequest={(choice) => serve(choice)}
      // Cancelling: stop the work, move the request into the history and go back to the form.
      onCancel={(r) => { clearTimeout(timer); $past = [{ ...r, status: "failed", error: "İptal edildi" }, ...$past]; $req = null }}
      onDownload={(r) => new Promise<void>((done) => setTimeout(done, 700)).then(() => console.log("download", r.id))}
      // The legal note: a node, so it can hold links and emphasis.
      legal={<p>Kişisel Verilerin Korunması Kanunu md. 11 uyarınca verilerinin bir kopyasını isteyebilirsin. Arşiv 7 gün sonra kalıcı olarak silinir; isteklerini ayda bir sınırlıyoruz.</p>} />
  </Card>
}
