// PrintPreviewLab: the full-featured PrintPreview example; it uses every prop at least once.
//
// Props shown here: children, paper (bind:paper), orientation (bind:orientation), margins (bind:margins), header,
// footer, title, controls, onPrint, onAfterPrint, labels (print, paper, orientation, portrait, landscape, margins,
// none, narrow, normal, wide, pages, page), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// PrintPreviewLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { PrintPreview, sheetSize, type PaperSize, type PrintMargins } from "march/files"
import { Badge, Segmented, Toggle } from "march/ui"

// A paragraph of filler text for the long document (so the content needs several sheets).
const PARAGRAPH = "March ile yazılan bu belge, kâğıdın yazdırılabilir genişliğinde bir kez çizilir; yüksekliği sayfalara bölünür ve her sayfa kendi dilimini gösterir."

export function PrintPreviewLab() {
  // The paper settings, bound both ways (the bar writes them, our buttons could too).
  let $paper: PaperSize = "a4"
  let $orientation: "portrait" | "landscape" = "portrait"
  let $margins: PrintMargins = "normal"
  // The Lab's own switches: content length, whether Print really opens the dialog, and motion.
  let $length = "short"
  let $realPrint = false
  let $still = false
  let $log = "—"
  // sheetSize() gives the sheet in CSS pixels for the same three settings: handy for your own layout maths.
  const $px = sheetSize($paper, $orientation, $margins)
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="İçerik" bind:value={$length} options={[{ value: "short", label: "Kısa belge" }, { value: "long", label: "Uzun belge" }]} />
      <Toggle label="Gerçekten yazdır" bind:value={$realPrint} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    {/* The props, group by group:
        - children: the content; it can change (here the length) and the sheets are cut again.
        - bind:paper / bind:orientation / bind:margins: the bar's choices are ours.
        - header / footer: (page, pages) => node, in the top and bottom margins of every sheet.
        - title: the document's title while printing (the "Save as PDF" file name).
        - onPrint: runs before the dialog; returning false stops it. Here it stops unless "Gerçekten yazdır" is on,
          so you can press Print without a dialog opening. onAfterPrint: after the dialog closed.
        - labels: every text of the bar, the page count (pages) and each sheet's accessible name (page).
        - motion: the sheets' entrance; false / "none" turns it off, reduced motion does the same.
        - class: our class on the preview's root (the tests use it). */}
    <PrintPreview class="lab-pp" bind:paper={$paper} bind:orientation={$orientation} bind:margins={$margins}
      title="March laboratuvar belgesi"
      header={(page: number, pages: number) => <span>Laboratuvar · {page}/{pages}</span>}
      footer={(page: number) => <span>— {page} —</span>}
      onPrint={() => { $log = $realPrint ? "yazdırılıyor" : "yazdır istendi (deneme)"; return $realPrint }}
      onAfterPrint={() => { $log = "yazdırma bitti" }}
      motion={() => !$still}
      labels={{
        print: "Yazdır", paper: "Kâğıt", orientation: "Yön", portrait: "Dikey", landscape: "Yatay",
        margins: "Kenar", none: "Yok", narrow: "Dar", normal: "Normal", wide: "Geniş",
        pages: (n: number) => `${n} sayfa`, page: (page: number, pages: number) => `Sayfa ${page} / ${pages}`,
      }}>
      <div sx={{ flex: "col", gap: 2 }}>
        <h2 style={{ margin: "0" }}>Laboratuvar belgesi</h2>
        {() => Array.from({ length: $length === "long" ? 40 : 2 }, (_, i) => <p style={{ margin: "0" }}>{`${i + 1}. ${PARAGRAPH}`}</p>)}
      </div>
    </PrintPreview>
    {/* A second, bare preview: controls={false} hides the bar, footer={false} drops the page number, motion={false}
        makes it appear at once. Good for a small "this is how it will look" thumbnail. */}
    <PrintPreview class="lab-pp-bare" paper="a5" orientation="landscape" margins="narrow" controls={false} footer={false} motion={false}>
      <p style={{ margin: "0" }}>Kartpostal boyutunda küçük bir önizleme.</p>
    </PrintPreview>
    <Badge class="lab-pp-log">{() => `kâğıt: ${$paper} · yön: ${$orientation} · kenar: ${$margins} · ${$px.width}×${$px.height} px · son: ${$log}`}</Badge>
  </div>
}
