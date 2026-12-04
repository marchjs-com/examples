// ChatInbox: a real-life OneHanded. A phone chat list where "Yeni sohbet" sits at the top right, far from the thumb.
//
// What it shows and why: on a tall phone the top of the screen is hard to reach with one hand. Swipe down on the
// bottom edge (or press the floating button at the bottom right) and the whole list slides down under the thumb.
// Escape, or a tap on the empty area at the top, brings it back. The app inside needs no changes: it is just children.
import { Button, Card } from "march/ui"
import { OneHanded } from "march/touch"

// The demo chats.
const CHATS = [
  { name: "Ayşe", last: "Akşam koşuya geliyor musun?" },
  { name: "Kitap kulübü", last: "Bu ayın kitabı belli oldu 📚" },
  { name: "Mert", last: "Fotoğrafları gönderdim" },
  { name: "Aile", last: "Pazar kahvaltısı bizde" },
  { name: "Bisiklet grubu", last: "Rota: Moda → Bostancı" },
  { name: "Zeynep", last: "Teşekkürler!" },
]

export function ChatInbox() {
  // The name of the chat that was last opened, to show that the buttons still work while the app is shifted.
  let $opened = ""
  // OneHanded takes the height of its element as the screen, so the wrapper gets a phone-like height and width.
  return <div style={{ height: "480px", maxWidth: "380px" }}>
    {/* - side="end": the narrowed app leans toward the thumb side (the end of the reading direction, so the right in
          left-to-right languages).
        - narrow={0.9}: the shifted app shrinks to 90 percent.
        - button: shows the floating toggle at the bottom end corner, an alternative to the swipe.
        - offset={0.38}: the app slides down by 38 percent of its height. */}
    <OneHanded side="end" narrow={0.9} button offset={0.38}>
      <div sx={{ flex: "col", gap: 2, p: 3 }}>
        <div sx={{ flex: ["row", "between"], gap: 2 }}>
          <strong>Sohbetler</strong>
          <Button size="sm" variant="primary" on:click={() => $opened = "Yeni sohbet"}>Yeni sohbet</Button>
        </div>
        <p sx={{ text: "sm", color: "muted" }}>{() => ($opened ? `Açıldı: ${$opened}` : "Bir sohbete dokunun")}</p>
        {CHATS.map((c) => <Card title={c.name} subtitle={c.last} actions={<Button size="sm" variant="ghost" on:click={() => $opened = c.name}>Aç</Button>} />)}
      </div>
    </OneHanded>
  </div>
}
