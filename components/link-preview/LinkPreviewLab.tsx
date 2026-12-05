// LinkPreviewLab: the full-featured LinkPreview example; it uses every prop at least once.
//
// Props shown here: url, data, unfurl, variant, image, newTab, onRemove, onOpen, labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// LinkPreviewLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { LinkPreview } from "march/text"

// A small inline SVG picture (a data: URL), so nothing is loaded from the internet.
const IMAGE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 63"><rect width="120" height="63" fill="#c7d2fe"/><text x="60" y="42" font-size="30" text-anchor="middle">🚀</text></svg>')}`
// What the page says about itself (its Open Graph data), when it is already known.
const DATA = { title: "March 2.0 yayında", description: "Daha küçük çekirdek, yeni metin bileşenleri ve daha hızlı ilk boyama.", siteName: "March Blog", image: IMAGE }

// A fake unfurl hook (no network): it answers after 800 ms and stops when `signal` aborts (a new url cancels it).
const unfurl = (url: string, { signal }: { signal: AbortSignal }) => new Promise<typeof DATA>((resolve) => {
  const timer = setTimeout(() => resolve({ ...DATA, title: "Kancadan gelen başlık" }), 800)
  signal.addEventListener("abort", () => clearTimeout(timer))
})

const VARIANTS = ["card", "row", "compact"] as const

export function LinkPreviewLab() {
  // One signal per control: the variant, whether the image shows, whether the data comes from the hook, motion, and
  // the outputs of onRemove and onOpen.
  let $variant = 0
  let $image = true
  let $hook = false
  let $motion = true
  let $removed = false
  let $opened = 0
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $variant = ($variant + 1) % VARIANTS.length}>{() => `Görünüm: ${VARIANTS[$variant]}`}</Button>
      <Button size="sm" on:click={() => $image = !$image}>{() => ($image ? "Görseli gizle" : "Görseli göster")}</Button>
      <Button size="sm" on:click={() => $hook = !$hook}>{() => ($hook ? "Hazır veri" : "Kancayla yükle")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
      <Button size="sm" variant="ghost" on:click={() => $removed = false}>Geri getir</Button>
    </div>
    {/* The visible output of onRemove and onOpen. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Önizleme: ${$removed ? "kaldırıldı" : "görünür"} · açılma: ${$opened}`}</p>
    {/* The props, group by group:
        - class: our class (used by the tests).
        - url: the link; only http(s) addresses become a link (anything else is shown as text).
        - data: what the page says about itself; it wins over `unfurl`. An accessor: undefined hands over to the hook.
        - unfurl: your hook, (url, { signal }) => Promise<data>; while it works a skeleton keeps the card's shape.
        - variant: "card", "row" or "compact"; image: false hides the picture.
        - newTab: open in a new tab (the default) with noopener noreferrer; false would open it in this tab.
        - onRemove: shows the remove button (named by labels.remove). onOpen: runs when the card is opened.
        - labels: every text (remove, loading, newTab, the hidden "opens in a new tab").
        - motion: false (or reduced motion) skips the fade when the data arrives. */}
    {() => ($removed ? null : <LinkPreview class="lab-lp" url="https://blog.march.example.com/2-0"
      data={() => ($hook ? undefined : DATA)} unfurl={unfurl}
      variant={() => VARIANTS[$variant]} image={() => $image} newTab
      onRemove={() => $removed = true} onOpen={() => $opened++}
      labels={{ remove: "Önizlemeyi kapat", loading: "Önizleme hazırlanıyor", newTab: "yeni sekmede" }}
      motion={() => $motion} />)}
  </div>
}
