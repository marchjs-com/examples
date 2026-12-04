import { ghostText, type GhostContext } from "march/app"
import { Textarea, Card, Badge } from "march/ui"

// The reply box of a support inbox: the real-life use of ghost text.
// Agents answer the same questions all day; the saved replies come up as they type. In a real app `suggest` would ask
// a model or your server: it may return a Promise, and its `signal` is aborted when a newer keystroke makes the
// question old, so pass it to fetch(). Here it is a local list, answered after a short pretend delay.
//
// Options used:
// - debounce: wait 150 ms after the last keystroke before asking (fewer questions while typing fast).
// - minLength: ask only from 3 characters on.
// - wordKey: Ctrl+→ (Alt+→ on a Mac) takes only the next word of the suggestion.
// - onAccept: called with what was taken and how ("all" or "word"); here it counts.

const REPLIES = [
  "Merhaba, bize yazdığınız için teşekkür ederiz. Siparişinizi hemen kontrol ediyorum.",
  "Siparişiniz bugün kargoya verildi; takip numarası e-postanıza gönderildi.",
  "İade talebiniz alındı, 3 iş günü içinde hesabınıza yansıyacak.",
]

// The pretend model: the saved reply that starts with the text, after 120 ms, unless the question was aborted.
const suggest = ({ before, signal }: GhostContext) => new Promise<string | null>((resolve) => {
  const t = setTimeout(() => {
    const r = REPLIES.find((x) => x.toLocaleLowerCase("tr").startsWith(before.toLocaleLowerCase("tr")) && x.length > before.length)
    resolve(r ? r.slice(before.length) : null)
  }, 120)
  signal.addEventListener("abort", () => { clearTimeout(t); resolve(null) }, { once: true })
})

export function SupportReply() {
  let $taken = 0
  return <Card>
    <div sx={{ flex: "col", gap: 2 }}>
      <Badge>{() => `Alınan öneriler: ${$taken}`}</Badge>
      <Textarea rows={4} ariaLabel="Yanıtınız" placeholder="“Merhaba”, “Siparişiniz” ya da “İade” yazın"
        ref={(el: HTMLTextAreaElement) => ghostText(el, { suggest, debounce: 150, minLength: 3, wordKey: true, onAccept: () => { $taken = $taken + 1 } })} />
    </div>
  </Card>
}
