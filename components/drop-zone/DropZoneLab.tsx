// DropZoneLab: the full-featured DropZone example; it uses every prop at least once.
//
// Props shown here: onFiles, onText, onUrl, onReject, accept, multiple, maxSize, paste, page, browse, size, icon,
// labels (title, hint, browse, over, page, taken, text, link, wrongType, tooBig, label), disabled, motion, class and
// children.
// Use it as a reference when you need one specific option: find the prop below, copy the line. The switches above the
// zone change the props live, so you can try each one with a real file, a pasted screenshot or a pasted link.
// DropZoneLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { DropZone } from "march/files"
import { Badge, Segmented, Toggle } from "march/ui"

export function DropZoneLab() {
  // The Lab's own settings (each one is a prop below) and a log of the callbacks.
  let $size = "md"
  let $paste = "zone"
  let $single = false
  let $noBrowse = false
  let $page = false
  let $disabled = false
  let $still = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Boyut" bind:value={$size} options={[{ value: "md", label: "Yüksek" }, { value: "sm", label: "Tek satır" }]} />
      <Segmented size="sm" aria-label="Yapıştırma" bind:value={$paste}
        options={[{ value: "zone", label: "Alanda" }, { value: "page", label: "Sayfada" }, { value: "off", label: "Yok" }]} />
      <Toggle label="Tek dosya" bind:value={$single} />
      <Toggle label="Gözat yok" bind:value={$noBrowse} />
      <Toggle label="Tüm pencere" bind:value={$page} />
      <Toggle label="Devre dışı" bind:value={$disabled} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    {/* paste, page, multiple and browse are read once when the zone is drawn, so the zone is drawn again inside this
        function whenever one of them changes. size, disabled and motion are live (they may be functions). */}
    {() => {
      const pasteOn = $paste === "off" ? false : $paste === "page" ? "page" : "zone"
      const multiple = !$single, browse = !$noBrowse, page = $page
      // The props, group by group:
      // - accept / maxSize: the zone refuses other types and files over 2 KB (small, so a test file can be "too big").
      // - multiple={false}: only the first accepted file is taken. browse={false}: no Browse button.
      // - paste: "zone" (focus in the zone), "page" (anywhere, except other fields) or false.
      // - page: while files are dragged anywhere over the window, a veil takes them.
      // - size: "md" (a tall area) or "sm" (one row); icon: any icon string or glyph, icon={false} hides it.
      // - disabled: the zone takes nothing and Browse is off.
      // - motion: false / "none" turns the lift, pop and shake off; reduced motion does the same by itself.
      // - labels: every text, including the sentences said in the live region (functions get the details).
      // - onFiles / onText / onUrl / onReject: what was taken, and what was refused with the reason.
      return <DropZone class="lab-drop"
        accept=".txt,.md,image/*" maxSize={2048} multiple={multiple}
        paste={pasteOn}
        page={page}
        browse={browse}
        size={() => ($size === "sm" ? "sm" : "md")}
        icon="lucide:inbox"
        disabled={() => $disabled}
        motion={() => !$still}
        labels={{
          title: "Notlarını ve resimlerini bırak", hint: "Ya da tıklayıp Ctrl + V ile yapıştır", browse: "Gözat",
          over: "Bırak, alalım", page: "Laboratuvara bırak", label: "Laboratuvar bırakma alanı",
          taken: (n: number) => `${n} dosya alındı`, text: "Metin alındı", link: "Bağlantı alındı",
          wrongType: (name: string) => `${name} bu alana uymuyor`, tooBig: (name: string, max: string) => `${name} çok büyük (en çok ${max})`,
        }}
        onFiles={(files: File[]) => { $log = `dosya: ${files.map((f) => f.name).join(", ")}` }}
        onText={(text: string) => { $log = `metin: ${text}` }}
        onUrl={(url: string) => { $log = `bağlantı: ${url}` }}
        onReject={(files: File[], reason: "type" | "size") => { $log = `ret (${reason}): ${files.map((f) => f.name).join(", ")}` }}>
        {/* children: our own content inside the zone, under its texts. */}
        <span sx={{ text: "sm", color: "muted" }}>.txt, .md ve resimler · en çok 2 KB</span>
      </DropZone>
    }}
    <Badge class="lab-drop-log">{() => `Son: ${$log}`}</Badge>
  </div>
}
