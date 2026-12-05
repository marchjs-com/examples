// TicketAttachments: a real support desk ticket. The customer attached a log, their settings, an export and a
// screenshot; the agent clicks an attachment and reads it right there, without downloading anything.
//
// What it shows:
// - One FilePreview for many files: `file` is a function of the picked attachment, so the view changes in place.
// - The header shows the name, the size and the type with a Download button. `onDownload(file)` replaces the save:
//   here we log it (a real desk would count it or fetch a signed address first).
// - maxText cuts very long text (logs!) and says so; rows limits a CSV table.
// - A PDF without an address shows a card with its name (with `url` it gets an Open button: a new tab, no frame).
// When to use it: attachments in tickets, mail, chats, forms; anywhere a file arrives and someone must look at it.
import { FilePreview, type PreviewSource } from "march/files"
import { Badge, Button, Card } from "march/ui"

// A long log: many lines, so maxText has something to cut.
const LOG = Array.from({ length: 400 }, (_, i) => `2026-12-04 09:${String(i % 60).padStart(2, "0")} ${i % 37 === 0 ? "ERROR ödeme zaman aşımı" : "INFO istek tamam"} #${i}`).join("\n")
const SCREEN = URL.createObjectURL(new Blob([
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#f8fafc"/>` +
  `<rect x="20" y="20" width="280" height="28" rx="6" fill="#e2e8f0"/><rect x="60" y="70" width="200" height="80" rx="10" fill="#fff" stroke="#ef4444" stroke-width="3"/>` +
  `<text x="160" y="116" font-size="16" text-anchor="middle" fill="#ef4444" font-family="sans-serif">Ödeme başarısız</text></svg>`], { type: "image/svg+xml" }))

const FILES: PreviewSource[] = [
  new File([LOG], "uygulama.log", { type: "text/plain" }),
  new File([JSON.stringify({ hesap: "ECE-2041", plan: "Pro", ödeme: { yöntem: "kart", yeniden_dene: false }, dil: "tr" }, null, 2)], "ayarlar.json", { type: "application/json" }),
  new File(["tarih,tutar,durum\n2026-12-01,249,ödendi\n2026-12-02,249,başarısız\n2026-12-03,249,başarısız\n2026-12-04,249,bekliyor\n"], "odemeler.csv", { type: "text/csv" }),
  { name: "ekran-goruntusu.svg", type: "image/svg+xml", url: SCREEN, size: 640 },
  { name: "fatura-aralik.pdf", type: "application/pdf", size: 48_200 },
]

export function TicketAttachments() {
  let $pick = 0
  let $note = ""
  return <Card title="#4821 · Ödeme üç kez başarısız oldu" subtitle="Ece Kaya · 2 saat önce"
    actions={[<Badge tone="warn">Açık</Badge>]}>
    <div sx={{ flex: "col", gap: 3 }}>
      <p sx={{ text: "sm" }}>Merhaba, kartım geçerli ama ödeme sürekli başarısız oluyor. Kayıtları ve ekran görüntüsünü ekledim.</p>
      {/* The attachment chips: plain Buttons; `pressed` tells screen readers which one is open. */}
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        {FILES.map((f, i) => <Button size="sm" variant="ghost" icon="lucide:paperclip" pressed={() => $pick === i} on:click={() => { $pick = i }}>{f.name ?? "dosya"}</Button>)}
      </div>
      <FilePreview file={() => FILES[$pick]} maxText={4000} rows={20}
        onDownload={(f: PreviewSource) => { $note = `${f.name ?? "dosya"} indirme kaydedildi` }} />
      <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $note}</p>
    </div>
  </Card>
}
