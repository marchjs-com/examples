// PostcardShare: the smallest fun ShareSheet — a drawn postcard from a seaside town and one "Kartpostalı gönder"
// button. On a phone the system share sheet opens (WhatsApp, Messages, AirDrop…); on a computer without one, our own
// bottom sheet takes over with Copy link, e-mail, text message and a QR code to scan with the phone.
//
// What it shows:
// - bind:open: the button opens the sheet; the sheet writes false back when it closes (Escape, the scrim, ×).
// - data: { title, text, url } is what is shared; the sheet's preview card shows the title and the link's host.
// - native is left at its default "first": the system sheet is tried first; ours opens when there is none or it fails.
// - targets: one own place, "Buzdolabına as", with onSelect: your own action instead of a link.
// - No third-party scripts and no tracking buttons: every target is a link or an action you write.
// When to use it: any "share this" button: a photo, a post, a playlist, a result screen of a game.
import { ShareSheet } from "march/files"
import { Button } from "march/ui"

export function PostcardShare() {
  let $open = false
  // How many postcards are on our pretend fridge (the own target's action).
  let $onFridge = 0
  return <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "flex-start" }}>
    {/* The postcard: an inline SVG drawing (sky, sea, sun and a sailboat), so the example needs no image file. */}
    <svg viewBox="0 0 320 200" role="img" aria-label="Deniz kenarından kartpostal" style={{ width: "100%", maxWidth: "320px", height: "auto", borderRadius: "12px" }}>
      <rect width="320" height="120" fill="#7cc6f2" />
      <rect y="120" width="320" height="80" fill="#2b7bb9" />
      <circle cx="250" cy="55" r="28" fill="#ffd166" />
      <path d="M120 120 L150 60 L150 120 Z" fill="#fff" />
      <path d="M100 122 L175 122 L165 138 L110 138 Z" fill="#8c5a3c" />
      <text x="16" y="34" fill="#fff" style={{ font: "700 22px system-ui" }}>Selamlar Ayvalık'tan!</text>
    </svg>
    <Button icon="lucide:send" variant="primary" on:click={() => { $open = true }}>Kartpostalı gönder</Button>
    <span sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => ($onFridge ? `Buzdolabında ${$onFridge} kartpostal var` : "")}</span>
    {/* The sheet itself is invisible until open; it lives in a layer above the page. */}
    <ShareSheet bind:open={$open}
      data={{ title: "Selamlar Ayvalık'tan!", text: "Deniz harika, sen de gel 🌊", url: "https://marchjs.com/kartpostal/ayvalik" }}
      targets={[{ id: "fridge", label: "Buzdolabına as", icon: "lucide:magnet", onSelect: () => { $onFridge = $onFridge + 1 } }]} />
  </div>
}
