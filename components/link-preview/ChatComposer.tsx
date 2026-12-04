// ChatComposer: a real-life LinkPreview. A chat message box that unfurls the first link you type, like messaging
// apps do, with a button to remove the preview before sending.
//
// What it shows and why: the preview follows the text: the first http(s) address found in the draft becomes the
// card's `url`, and the `unfurl` hook reads what the page says about itself. In a real app the hook asks your own
// server (which fetches the page), so the reader's browser never contacts the linked site and the page's CSP stays
// yours. Here the hook is a fake with made-up data and a short delay, so no network is used; while it waits, a
// skeleton keeps the card's shape. A new address cancels the old call through `signal`.
import { If } from "march"
import { Button, Textarea } from "march/ui"
import { LinkPreview } from "march/text"

// The fake unfurl hook: (url, { signal }) => Promise<data>. It "reads" the page after 700 ms.
const unfurl = (url: string, { signal }: { signal: AbortSignal }) => new Promise<{ title: string; description: string; siteName: string }>((resolve) => {
  const host = new URL(url).hostname.replace(/^www\./, "")
  const timer = setTimeout(() => resolve({ title: `${host} sayfasının başlığı`, description: "Sunucunuzun okuduğu Open Graph açıklaması burada görünür.", siteName: host }), 700)
  signal.addEventListener("abort", () => clearTimeout(timer))
})

export function ChatComposer() {
  // The draft, the address the reader removed (it stays hidden until a different link is typed) and the sent messages.
  let $draft = "Şuna bir bak: https://marchjs.example.com/blog/hiz"
  let $dismissed = ""
  let $sent = 0
  // The first http(s) address in the draft, or "" when there is none.
  const link = () => ($draft.match(/https?:\/\/\S+/) ?? [""])[0]
  return <div sx={{ flex: "col", gap: 2, p: 3 }} style={{ maxWidth: "30rem" }}>
    <Textarea bind:value={$draft} rows={3} aria-label="Mesaj" placeholder="Bir mesaj yaz, bir bağlantı yapıştır…" />
    {/* If draws the card only while there is a link the reader did not remove; it rebuilds only when that condition
        flips, not on every keystroke. The props:
        - url: an accessor, so typing a new address unfurls it again (and cancels the old call).
        - unfurl: the hook above. variant="row": a compact card that fits under a message box.
        - onRemove: shows the remove button; here it remembers the removed address.
        - labels.remove: the remove button's accessible name. */}
    <If when={() => link() !== "" && link() !== $dismissed}>
      <LinkPreview url={link} unfurl={unfurl} variant="row" onRemove={() => $dismissed = link()} labels={{ remove: "Önizlemeyi kaldır" }} />
    </If>
    <div sx={{ flex: ["row", "between"], gap: 2 }}>
      <span sx={{ text: "sm", color: "muted" }}>{() => `Gönderilen: ${$sent}`}</span>
      <Button variant="primary" size="sm" on:click={() => { $sent++; $draft = "" }}>Gönder</Button>
    </div>
  </div>
}
