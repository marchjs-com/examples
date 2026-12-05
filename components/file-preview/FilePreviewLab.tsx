// FilePreviewLab: the full-featured FilePreview example; it uses every prop at least once.
//
// Props shown here: file, previewers, header, download, onDownload, maxText, rows, labels (download, open, loading,
// failed, empty, cut, more, binary, sample) and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// FilePreviewLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { FilePreview, type PreviewSource, type PreviewContext, type FileKind } from "march/files"
import { Button, Toggle } from "march/ui"

// One source per kind of view. Files are built in code, so the Lab needs nothing from the network.
const SOURCES: { key: string; label: string; file: PreviewSource | null }[] = [
  { key: "note", label: "Not", file: new File(["# Notlar\n\n- FilePreview türü addan ve tipten bulur.\n- Metin CodeView ile çizilir.\n"], "notlar.md", { type: "text/markdown" }) },
  // 600 characters with maxText={200} below: the preview shows the first 200 bytes and our `cut` note.
  { key: "long", label: "Uzun", file: new File(["Lorem ipsum dolor sit amet. ".repeat(22)], "uzun.txt", { type: "text/plain" }) },
  // 30 rows with rows={5}: a table of five and our `more` note.
  { key: "table", label: "Tablo", file: new File(["no,şehir\n" + Array.from({ length: 30 }, (_, i) => `${i + 1},Şehir ${i + 1}`).join("\n")], "sehirler.csv", { type: "text/csv" }) },
  // An unknown kind: the first bytes in hex (labels.binary names the view).
  { key: "bin", label: "İkili", file: { name: "veri.bin", bytes: new Uint8Array([0x4d, 0x41, 0x52, 0x43, 0x48, 0x00, 0x01, 0x02, 0xff, 0x10]) } },
  // A PDF from a File: FilePreview makes a blob address and shows a card with labels.open (a new tab, no frame).
  { key: "pdf", label: "PDF", file: new File(["%PDF-1.4\n%örnek\n"], "rapor.pdf", { type: "application/pdf" }) },
  // Our own kind ".renk", drawn by the previewer below; the second one is broken on purpose (labels.failed).
  { key: "palette", label: "Palet", file: new File(["#f97316\n#22c55e\n#3b82f6\n#a855f7"], "gunbatimi.renk", { type: "text/plain" }) },
  { key: "broken", label: "Bozuk", file: new File(["mavi?"], "bozuk.renk", { type: "text/plain" }) },
  { key: "none", label: "Yok", file: null },
]

export function FilePreviewLab() {
  let $pick = "note"
  let $head = true
  let $log = "—"
  const current = () => SOURCES.find((x) => x.key === $pick)?.file ?? null

  // previewers: own views, tried before the built-in ones. match(file, kind) chooses, render(file, ctx) draws; ctx
  // reads the file (ctx.text(), ctx.bytes(), ctx.url()). A rejected promise (an async render that throws) shows
  // labels.failed.
  const palette = {
    match: (f: PreviewSource, _kind: FileKind) => f.name?.endsWith(".renk") === true,
    render: async (_file: PreviewSource, ctx: PreviewContext) => {
      const colours = (await ctx.text()).split("\n").map((x) => x.trim()).filter(Boolean)
      if (!colours.every((c) => /^#[0-9a-f]{6}$/i.test(c))) throw new Error("Geçersiz renk satırı")
      return <div class="lab-swatches" sx={{ flex: "row", gap: 2, p: 3 }}>
        {colours.map((c) => <div title={c} role="img" aria-label={c} style={{ width: "3rem", height: "3rem", borderRadius: "12px", background: c }} />)}
      </div>
    },
  }

  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {SOURCES.map((x) => <Button size="sm" variant="ghost" pressed={() => $pick === x.key} on:click={() => { $pick = x.key }}>{x.label}</Button>)}
    </div>
    <p sx={{ text: "sm", color: "muted" }} class="lab-fprev-log">{() => `Son: ${$log}`}</p>
    {/* The props, group by group:
        - file: a function, so the preview follows our pick; null shows labels.empty.
        - previewers: our ".renk" palette view (tried first).
        - header (true by default) and download (true): the name / size bar with the Download button.
        - onDownload: called instead of saving the file.
        - maxText: text bytes shown at most (200 here, normally 256 KB); rows: CSV rows shown (5 here, normally 100).
        - labels: every text; cut(shown, total) and more(rows) are functions.
        - class: our class on the root (the tests find this preview by it). */}
    <FilePreview class="lab-fprev" file={current} previewers={[palette]} header download maxText={200} rows={5}
      onDownload={(f: PreviewSource) => { $log = `indirildi ${f.name ?? "?"}` }}
      labels={{
        download: "İndir", open: "Yeni sekmede aç", loading: "Açılıyor…", failed: "Okunamadı", empty: "Dosya seçilmedi",
        cut: (shown: string, total: string) => `İlk ${shown} gösteriliyor (toplam ${total})`,
        more: (n: number) => `İlk ${n} satır`, binary: "İlk baytlar (onaltılık)",
        sample: "Pijamalı hasta yağız şoföre çabucak güvendi",
      }} />
    {/* header is a plain boolean: to switch it live, draw the preview again inside a function. download={false}
        keeps the bar but drops the button (a file people may look at but not take). */}
    <Toggle label="Küçük önizlemede başlık" bind:value={$head} />
    {() => <FilePreview class="lab-fprev-mini" header={$head} download={false}
      file={{ name: "kucuk.json", text: JSON.stringify({ başlık: $head, indirme: false }) }} />}
  </div>
}
