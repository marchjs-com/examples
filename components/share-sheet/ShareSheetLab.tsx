// ShareSheetLab: the full-featured ShareSheet example; it uses every prop at least once.
//
// Props shown here: open (bind:open), data, native, targets (href and onSelect), builtIn, qr, onShare, onClose,
// labels (title, copy, copied, qr, qrHint, email, sms, more) and class. It also shows canShareNative(data), the helper
// that says whether this browser has a system share sheet for the data.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ShareSheetLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ShareSheet, canShareNative, type ShareData } from "march/files"
import { Badge, Button, Segmented, Toggle } from "march/ui"

const DATA: ShareData = { title: "March laboratuvarı", text: "Paylaşım sayfasının tüm seçenekleri", url: "https://marchjs.com/lab/share-sheet" }

export function ShareSheetLab() {
  let $open = false
  // native: "first" tries the system sheet before ours, "button" adds it as "More options" inside ours, "off" = false.
  // The Lab starts at "off" so the same sheet opens on every device (and in the tests).
  let $native = "off"
  let $qr = true
  let $sms = true
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Sistem sayfası" bind:value={$native}
        options={[{ value: "first", label: "Önce sistem" }, { value: "button", label: "Düğme olarak" }, { value: "off", label: "Hiç" }]} />
      <Toggle label="QR kod" bind:value={$qr} />
      <Toggle label="Mesaj hedefi" bind:value={$sms} />
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Button icon="lucide:share-2" on:click={() => { $open = true }}>Paylaş</Button>
      <Badge>{canShareNative(DATA) ? "Sistem paylaşımı var" : "Sistem paylaşımı yok"}</Badge>
    </div>
    <Badge class="lab-share-log">{() => `açık: ${$open ? "evet" : "hayır"} · son: ${$log}`}</Badge>
    {/* native, builtIn and qr are read when the sheet is drawn, so it is drawn again when one of them changes.
        The props, group by group:
        - bind:open: our button opens it; closing (Escape, the scrim, ×) writes false back and calls onClose.
        - data: what is shared; a function or a signal works too, so it can follow the page.
        - native: "first" (default), "button" or false.
        - builtIn: the built-in targets, ["email", "sms"] by default; qr: the QR code of the link (needs a url).
        - targets: your own places: `href(data)` builds a link opened in a new tab, `onSelect(data)` runs your action.
        - onShare(target): which way was used ("native", "copy", "email", "sms", "qr" or your id).
        - labels: every text; class: our class on the sheet (it is in a layer, outside this example's root). */}
    {() => {
      const native = $native === "off" ? false : $native === "button" ? "button" : "first"
      const builtIn: ("email" | "sms")[] = $sms ? ["email", "sms"] : ["email"]
      const qr = $qr
      return <ShareSheet class="lab-share-sheet" bind:open={$open} data={DATA} native={native} builtIn={builtIn} qr={qr}
        targets={[
          { id: "docs", label: "Belgelerde aç", icon: "lucide:book-open", href: (d: ShareData) => d.url ?? "https://marchjs.com" },
          { id: "board", label: "Panoya as", icon: "lucide:pin", onSelect: (d: ShareData) => { $log = `panoya asıldı: ${d.title}`; $open = false } },
        ]}
        onShare={(target: string) => { $log = `hedef: ${target}` }}
        onClose={() => { $log = "kapandı" }}
        labels={{
          title: "Laboratuvarı paylaş", copy: "Bağlantıyı kopyala", copied: "Kopyalandı", qr: "QR göster",
          qrHint: "Telefonunla tara, bağlantı açılsın", email: "E-posta", sms: "Mesaj", more: "Diğer seçenekler",
        }} />
    }}
  </div>
}
