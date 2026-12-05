// InvoicePrint: a real "print the invoice" screen of a small web shop's back office. The accountant picks the paper
// and margins, sees how many pages the invoice takes and prints exactly what the preview shows.
//
// What it shows:
// - bind:paper / bind:orientation / bind:margins: the bar's choices are ours too, so we can remember them (here they
//   are shown under the preview; in an app you would save them with the user's preferences).
// - header / footer: functions of (page, pages) drawn in the top and bottom margins of every sheet: the company and
//   the invoice number on top, "Sayfa 2 / 3" at the bottom.
// - title: becomes the PDF's file name when the person picks "Save as PDF" in the print dialog.
// - onPrint runs before the dialog (return false to stop, e.g. when the invoice is not approved yet); onAfterPrint
//   runs when the dialog closed: a good moment to mark the invoice as printed.
// - The content is cut by height: a long list of lines continues on the next sheet.
// When to use it: invoices, receipts, delivery notes, reports: anything that must look right on paper.
import { PrintPreview, type PaperSize, type PrintMargins } from "march/files"
import { Badge, Toggle } from "march/ui"

// The invoice lines; 18 rows so that an A5 sheet needs more than one page.
const LINES = Array.from({ length: 18 }, (_, i) => ({
  name: ["Seramik kupa", "Keten peçete (4'lü)", "Zeytin ağacı kesme tahtası", "Bakır cezve", "El yapımı sabun"][i % 5]!,
  qty: 1 + (i % 3),
  price: [189, 145, 420, 360, 75][i % 5]!,
}))
const total = LINES.reduce((sum, l) => sum + l.qty * l.price, 0)
const money = (n: number) => `${n.toLocaleString("tr-TR")} ₺`

export function InvoicePrint() {
  // The paper settings are ours (bind:…), and so is the approval that onPrint checks.
  let $paper: PaperSize = "a4"
  let $orientation: "portrait" | "landscape" = "portrait"
  let $margins: PrintMargins = "normal"
  let $approved = true
  let $status = "Henüz yazdırılmadı"
  // One row of the invoice: a 4-column grid made of divs (the sheets copy it as it is, so keep it simple).
  const row = (cells: string[], bold = false) => <div style={{ display: "grid", gridTemplateColumns: "1fr 50px 90px 90px", gap: "8px",
    padding: "4px 0", borderBottom: "1px solid #ddd", fontWeight: bold ? "700" : "400" }}>{cells.map((c) => <span>{c}</span>)}</div>
  return <div sx={{ flex: "col", gap: 3 }}>
    <PrintPreview bind:paper={$paper} bind:orientation={$orientation} bind:margins={$margins} title="Fatura 2026-042"
      header={(page: number, pages: number) => <span>Zeytin & Kil Atölyesi · Fatura 2026-042{pages > 1 ? ` · ${page}. sayfa` : ""}</span>}
      footer={(page: number, pages: number) => `Sayfa ${page} / ${pages}`}
      onPrint={() => { if (!$approved) { $status = "Fatura onaylanmadan yazdırılamaz"; return false } $status = "Yazdırma penceresi açıldı" }}
      onAfterPrint={() => { $status = `Yazdırıldı: ${new Date().toLocaleTimeString("tr-TR")}` }}>
      <div sx={{ flex: "col", gap: 3 }} style={{ fontSize: "13px" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div><strong>Fatura</strong><br />No: 2026-042<br />Tarih: 5 Aralık 2026</div>
          <div style={{ textAlign: "end" }}><strong>Ayşe Demir</strong><br />Moda Cad. 12/4<br />Kadıköy, İstanbul</div>
        </div>
        <div>
          {row(["Ürün", "Adet", "Birim", "Tutar"], true)}
          {LINES.map((l) => row([l.name, String(l.qty), money(l.price), money(l.qty * l.price)]))}
          {row(["Toplam (KDV dahil)", "", "", money(total)], true)}
        </div>
        <p style={{ margin: "0" }}>Ödeme: kredi kartı · Teşekkür ederiz!</p>
      </div>
    </PrintPreview>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "center" }}>
      <Toggle label="Fatura onaylandı" bind:value={$approved} />
      <Badge>{() => `${$paper.toUpperCase()} · ${$orientation === "portrait" ? "dikey" : "yatay"} · kenar: ${$margins}`}</Badge>
      <span sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $status}</span>
    </div>
  </div>
}
