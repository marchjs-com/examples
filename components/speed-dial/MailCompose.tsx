// MailCompose: a real-life SpeedDial. The "new" button of a mail app on a phone: it fans up into New message, New
// event, Scan a document and New contact, with labels, and dims the inbox behind it while open.
//
// What it shows and why: a speed dial suits a screen with one main action and a few related ones. The labels sit next
// to each action (showLabels, default true), `scrim` dims the page so the choices stand out and a tap on the dim area
// closes it, and bind:open lets the app know it is open (here: the title says so). In a real app you would pin it to
// the screen corner with `placement="bottom-end"`; inside this example it sits in the corner of the phone frame.
// Keyboard: Tab to the button, Enter opens and focuses the first action, arrows move, Escape closes and returns focus.
import { SpeedDial } from "march/workspace"
import { mail, calendar, fileText, user } from "march/icons"

const INBOX = ["Haftalık rapor hazır", "Toplantı saati değişti", "Faturanız oluşturuldu", "Yeni yorum: tasarım taslağı"]

export function MailCompose() {
  let $open = false
  let $last = ""
  return <div style={{ position: "relative", maxWidth: "22rem", height: "28rem", border: "1px solid var(--m-border)", borderRadius: "24px", overflow: "hidden" }}>
    <div sx={{ p: 3, flex: "col", gap: 2 }}>
      <strong>{() => ($open ? "Ne oluşturalım?" : "Gelen kutusu")}</strong>
      {INBOX.map((m) => <div sx={{ p: 2 }} style={{ borderBottom: "1px solid var(--m-border)" }}>{m}</div>)}
      <span sx={{ text: "sm", color: "muted" }}>{() => $last}</span>
    </div>
    <div style={{ position: "absolute", insetInlineEnd: "20px", insetBlockEnd: "20px" }}>
      {/* Each action: id, label, icon (from march/icons) and onSelect. The dial closes after a pick by itself. */}
      <SpeedDial bind:open={$open} scrim label="Oluştur"
        actions={[
          { id: "mail", label: "Yeni ileti", icon: mail, onSelect: () => { $last = "Yeni ileti açıldı" } },
          { id: "event", label: "Yeni etkinlik", icon: calendar, onSelect: () => { $last = "Takvim açıldı" } },
          { id: "scan", label: "Belge tara", icon: fileText, onSelect: () => { $last = "Tarayıcı açıldı" } },
          { id: "contact", label: "Yeni kişi", icon: user, onSelect: () => { $last = "Kişi formu açıldı" } },
        ]} />
    </div>
  </div>
}
