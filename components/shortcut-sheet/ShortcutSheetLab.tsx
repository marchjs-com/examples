// ShortcutSheetLab: the full-featured ShortcutSheet example; it uses every prop at least once.
//
// Props shown here: shortcuts, sources, open (bind:open → open + setOpen), onOpenChange, openKeys, inline, search,
// columnWidth, groupOrder, showInactive, hint, labels, motion, dialogMotion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ShortcutSheetLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { ShortcutSheet } from "march/guide"
import { animate } from "march/motion"

// Our own list. `keys` is one combo ("mod+k"), a sequence ("g d": G then D) or alternatives (["mod+y", "mod+shift+z"]);
// `active: false` marks a shortcut that does not work in this place (listed dimmed, or hidden with showInactive).
const LIST = [
  { keys: "mod+k", description: "Komut ara", group: "Genel" },
  { keys: "mod+z", description: "Geri al", group: "Düzen" },
  { keys: ["mod+y", "mod+shift+z"], description: "Yinele", group: "Düzen" },
  { keys: "g d", description: "Panoya git", group: "Gezinme" },
  { keys: "g r", description: "Raporlara git", group: "Gezinme" },
  { keys: "mod+shift+e", description: "Dışa aktar", group: "Düzen", active: false },
]

export function ShortcutSheetLab() {
  // The Lab's state: the dialog's open state (bind:open), the look, search on / off, dimmed rows, own motion,
  // and what the sheet told us last.
  let $open = false
  let $inline = false
  let $search = true
  let $inactive = true
  let $own = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" variant="primary" on:click={() => { $open = true }}>Yardımı aç</Button>
      <Button size="sm" on:click={() => { $inline = !$inline }}>{() => ($inline ? "Pencere yap" : "Sayfada göster")}</Button>
      <Button size="sm" on:click={() => { $search = !$search }}>{() => ($search ? "Aramayı kaldır" : "Arama ekle")}</Button>
      <Button size="sm" on:click={() => { $inactive = !$inactive }}>{() => ($inactive ? "Çalışmayanları gizle" : "Çalışmayanları göster")}</Button>
      <Button size="sm" on:click={() => { $own = !$own }}>{() => ($own ? "Hazır hareket" : "Kendi hareketim")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son olay: ${$log}`}</p>
    {/* The props, group by group (the sheet is drawn again when the look or a switch changes):
        - class: our class (the tests find the sheet by it).
        - shortcuts / sources: our list only; sources={[]} leaves out the app's hotkeys and commands.
        - bind:open: the dialog's open state lives in $open (Escape writes false back); onOpenChange tells us.
        - openKeys: F1 opens it (never while typing in a field); false would bind nothing. Default "?" and Ctrl+/.
        - inline: drawn in the page with its own heading, without a dialog or an opening key.
        - search / columnWidth / groupOrder / showInactive / hint: the search field, the narrowest column, which
          groups come first, whether dimmed rows are listed, and the "press F1" line under the dialog's sheet.
        - labels: every text; `hint` and `noMatch` are functions because they carry the key or the search.
        - motion: "stagger" (groups rise in one after another), false, or our own (columns) => playback; here our
          own fades the columns in with march/motion's animate, which honours reduced motion.
        - dialogMotion: the dialog's entrance ("scale", "fade", "rise", "none"). */}
    {() => {
      // read the switches here, so this function draws the sheet again when one changes
      const inline = $inline, search = $search, inactive = $inactive, own = $own
      return <ShortcutSheet class="lab-sheet" shortcuts={LIST} sources={[]}
      bind:open={$open} onOpenChange={(o: boolean) => { $log = o ? "açıldı" : "kapandı" }}
      openKeys="f1" inline={inline} search={search} columnWidth={200} groupOrder={["Genel", "Gezinme", "Düzen"]}
      showInactive={inactive} hint
      labels={{ title: "Klavye yardımı", search: "Kısayol ara", empty: "Liste boş", noMatch: (q: string) => `"${q}" bulunamadı`,
        other: "Diğer", then: "sonra", or: "ya da", unavailable: "Bu sayfada yok", hint: (k: string) => `Bu liste için ${k} tuşuna basın` }}
      motion={own ? (cols: HTMLElement) => { animate(cols, { opacity: [0, 1] }, { duration: 300 }) } : "stagger"}
      dialogMotion="rise" />
    }}
  </div>
}
