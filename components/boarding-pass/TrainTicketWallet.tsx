// TrainTicketWallet: a real ticket screen — a high-speed train ticket in a travel app. The front has the route, the
// platform, the seat and a QR code to scan; "Arka yüz" flips the card to the coach details and the rules; a status
// badge says the train is late, and "Cüzdana ekle" hands the ticket to our own wallet code.
//
// What it shows:
// - mode="train": a train rides the arc instead of a plane ("bus" draws a bus).
// - date, gate (here the platform), boarding, seat, zone (the coach), cabin, terminal (the station hall).
// - status="delayed" + statusText: the badge's colour comes from the status, the words from us ("12 dk rötar").
// - code: the exact text of the QR code; in your app this is the ticket's own code from your server.
// - details and notes: rows and a note on the back. bind:side: the visible face; our "Kart" / "Ayrıntılar" buttons
//   flip it too, so the app can open straight onto the back.
// - onWallet: without it there is no "add to wallet" button; making the pass file is up to your server.
// - labels: Turkish words for every fact and button. The flip is a 3D turn; reduced motion swaps the faces at once.
// When to use it: a ticket in a travel app, a bus company's booking confirmation, an event entry pass.
import { BoardingPass } from "march/life"
import { Button } from "march/ui"

export function TrainTicketWallet() {
  let $side: "front" | "back" = "front"
  let $saved = false
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "34rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" variant="secondary" on:click={() => { $side = "front" }}>Kart</Button>
      <Button size="sm" variant="secondary" on:click={() => { $side = "back" }}>Ayrıntılar</Button>
    </div>
    <BoardingPass mode="train" passenger="Zeynep Kaya" carrier="Bozkır Ekspres" number="BE 4417"
      from={{ code: "ANK", city: "Ankara", time: "07:40" }} to={{ code: "KNY", city: "Konya", time: "09:25" }}
      date="2027-03-08" gate="Peron 2" boarding="07:25" seat="14C" zone="Vagon 5" cabin="Ekonomi" terminal="Ana gar holü"
      code="BE4417-20270308-14C-ZKAYA" status="delayed" statusText="12 dk rötar" color="brand-orange" progress={0}
      details={[{ label: "Bilet no", value: "4417-0308-114" }, { label: "Tarife", value: "Tam" }, { label: "Bagaj", value: "1 büyük valiz" }]}
      notes="Kalkıştan 10 dakika önce perona gelin. Kimliğinizi yanınızda bulundurun."
      bind:side={$side} onWallet={() => { $saved = true }}
      labels={{
        passenger: "Yolcu", date: "Tarih", gate: "Peron", boarding: "Biniş", seat: "Koltuk", zone: "Vagon", cabin: "Sınıf",
        terminal: "Gar", more: "Arka yüzü göster", front: "Ön yüzü göster", wallet: "Cüzdana ekle",
        code: (n: string) => `${n} bilet kodu`, route: (a: string, b: string) => `${a} - ${b} treni`,
        status: { delayed: "Rötarlı", "on-time": "Zamanında", boarding: "Biniş başladı" },
      }} />
    {/* Our own feedback for the wallet hook, as a polite status line. */}
    {() => ($saved ? <p role="status" sx={{ color: "success" }}>Bilet cüzdanınıza eklendi.</p> : null)}
  </div>
}
