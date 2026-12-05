// NewInEditor: a real "what's new" moment in a document editor's toolbar. Two features shipped this week: one dot
// wraps the Comments button, the other hangs on the Export button that the toolbar draws itself (`target`). Each tip
// has a picture, a "Learn more" link and "Got it"; once seen, the dot is gone for this browser.
//
// What it shows:
// - Without `seen`, the beacon remembers the seen state in localStorage through the storage manager (key
//   `beacon.<id>`); resetBeacon(id) forgets it (a "Show tips again" setting), beaconSeen(id) reads it.
// - target: a CSS selector (or an element) to hang the dot on when you cannot wrap the element.
// - media: any node above the title: a Picture, a short video, a drawing.
// - onLearnMore shows "Learn more" and is called by it (open the help page there).
// - placement chooses the side of the tip; it flips when there is no room.
// When to use it: announce one new feature where it lives, once, without interrupting work.
import { FeatureBeacon, resetBeacon } from "march/guide"
import { Button } from "march/ui"

// A small drawing for the media slot (no image file needed).
const commentsPicture = () => <svg viewBox="0 0 280 110" role="img" aria-label="Yorum balonları" style={{ display: "block", width: "100%", height: "auto" }}>
  <rect width="280" height="110" fill="var(--m-surface-2)" />
  <rect x="40" y="22" width="120" height="44" rx="12" fill="var(--m-accent, var(--m-primary))" opacity=".85" />
  <rect x="120" y="50" width="120" height="40" rx="12" fill="var(--m-cat-2)" opacity=".9" />
</svg>

export function NewInEditor() {
  let $note = ""
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ p: 3, gap: 2, radius: 3 }} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", border: "1px solid var(--m-border)", background: "var(--m-surface)" }}>
      <Button size="sm" variant="ghost" icon="lucide:bold">Kalın</Button>
      <Button size="sm" variant="ghost" icon="lucide:italic">İtalik</Button>
      {/* Wrapping: the dot sits on the Comments button's top end corner. */}
      <FeatureBeacon id="editor-comments-2026" title="Satır içi yorumlar" text="Bir cümleyi seçip yorum bırakın; ekip yanıtlasın."
        media={commentsPicture} onLearnMore={() => { $note = "Yardım: Satır içi yorumlar sayfası açılacaktı" }}
        onSeen={(id: string) => { $note = `Görüldü: ${id}` }}>
        <Button size="sm" variant="ghost" icon="lucide:message-square">Yorumlar</Button>
      </FeatureBeacon>
      <Button id="editor-export" size="sm" variant="ghost" icon="lucide:download">Dışa aktar</Button>
    </div>
    {/* On a target: the toolbar drew the Export button; the beacon finds it by its id and puts the dot inside it. */}
    <FeatureBeacon id="editor-pdf-2026" target="#editor-export" corner="top-start" placement="bottom"
      title="PDF olarak dışa aktar" text="Sayfa düzeni ve yorumlarla birlikte." color="brand-orange"
      onSeen={(id: string) => { $note = `Görüldü: ${id}` }} />
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      {/* resetBeacon forgets the remembered state; the dots return the next time the page is drawn. */}
      <Button size="sm" on:click={() => { resetBeacon("editor-comments-2026"); resetBeacon("editor-pdf-2026"); $note = "İpuçları sıfırlandı: sayfayı yeniden çizince noktalar döner" }}>İpuçlarını yeniden göster</Button>
      <span sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $note}</span>
    </div>
  </div>
}
