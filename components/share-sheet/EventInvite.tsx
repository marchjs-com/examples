// EventInvite: a real event page of a neighbourhood book club. "Arkadaşını davet et" opens our own share sheet, with
// the system sheet one tap away as "Diğer seçenekler", and two places of our own: the map and the club's notice board.
//
// What it shows:
// - native="button": our sheet always opens first (it has the QR code and the club's own targets); where the browser
//   has a system share sheet, a "Diğer seçenekler" button inside ours opens it. native={false} would never offer it.
// - builtIn={["email"]}: only e-mail of the built-in targets (an invite by text message is not wanted here).
// - targets: `href(data)` builds a link from the shared data (opened in a new tab); `onSelect(data)` runs your own
//   action. Order: built-in targets, the QR code, then yours.
// - onShare(target) says which way people shared ("copy", "email", "qr", "map"…): count it for your own statistics
//   without any third-party tracking script.
// - labels: the sheet's title and the Copy texts are ours.
// When to use it: event pages, product pages, referral screens: anywhere sharing has a few obvious places to go.
import { ShareSheet } from "march/files"
import { Badge, Button, Card } from "march/ui"

const EVENT = {
  title: "Kitap kulübü: Tutunamayanlar",
  text: "Perşembe 19:00, Moda Kütüphanesi. Çay bizden!",
  url: "https://marchjs.com/etkinlik/kitap-kulubu-aralik",
}

export function EventInvite() {
  let $open = false
  let $pinned = false
  // How many times each way was used (onShare), shown as small badges under the card.
  let $counts: Record<string, number> = {}
  return <Card title={EVENT.title} subtitle="Moda Kütüphanesi · 11 Aralık Perşembe, 19:00">
    <div sx={{ flex: "col", gap: 3 }}>
      <p>Bu ayın kitabı Oğuz Atay'dan. Okumadıysan da gel: ilk bölümü birlikte okuyacağız.</p>
      <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
        <Button variant="primary" icon="lucide:user-plus" on:click={() => { $open = true }}>Arkadaşını davet et</Button>
        <span sx={{ text: "sm", color: "muted" }}>{() => ($pinned ? "Panoya asıldı ✓" : "")}</span>
      </div>
      <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
        {() => Object.entries($counts).map(([way, n]) => <Badge>{`${way}: ${n}`}</Badge>)}
      </div>
    </div>
    <ShareSheet bind:open={$open} data={EVENT} native="button" builtIn={["email"]}
      labels={{ title: "Davet et", copy: "Davet bağlantısını kopyala", copied: "Davet bağlantısı kopyalandı" }}
      targets={[
        { id: "map", label: "Haritada aç", icon: "lucide:map-pin", href: () => "https://www.openstreetmap.org/search?query=Moda%20K%C3%BCt%C3%BCphanesi" },
        { id: "board", label: "Kulüp panosuna as", icon: "lucide:clipboard-list", onSelect: () => { $pinned = true } },
      ]}
      onShare={(way: string) => { $counts = { ...$counts, [way]: ($counts[way] ?? 0) + 1 } }} />
  </Card>
}
