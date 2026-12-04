// SecretDoor: a creative, simple ConsentEmbed. A closed door: the page behind it loads only when you choose to open it.
//
// What it shows and why: ConsentEmbed never loads a frame before the reader agrees. Until then it shows a card: your
// own picture (`poster`), the title, a line about it and what loading means. Here the "other side" is a page of this
// app's own origin (the site's sample page embed/poll.html), which a page whose CSP has frame-src 'self' may frame; a third-party address would also need to be allowed in the
// page's CSP (frame-src). The button text, the notice and the shape of the box are all yours to change.
import { ConsentEmbed } from "march/text"

export function SecretDoor() {
  return <div sx={{ p: 3 }} style={{ maxWidth: "28rem" }}>
    {/* - src: a page of our own origin (the site's sample poll), resolved against this page's address.
        - title: the card's heading, and the frame's title once loaded (screen readers announce it).
        - provider / description: who hosts it and one line under the heading.
        - poster: a node of our own behind the card (never a picture from the provider).
        - aspect={4 / 3}: the box's shape before and after loading.
        - notice / labels.load: the explanation under the heading and the button's text. */}
    <ConsentEmbed src={new URL("../embed/poll.html", location.href).href} title="Gizli oda" provider="Bu site"
      description="Kapının ardında ne olduğunu kimse bilmiyor…" aspect={4 / 3}
      poster={<div style={{ height: "100%", display: "grid", placeItems: "center", fontSize: "4rem", background: "linear-gradient(180deg, #78350f, #451a03)" }}>🚪</div>}
      notice="Kapıyı açarsan içerideki sayfa yüklenir. Hazır mısın?" labels={{ load: "Kapıyı aç" }} />
  </div>
}
