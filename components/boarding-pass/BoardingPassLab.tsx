// BoardingPassLab: the full-featured BoardingPass example; it uses every prop at least once.
//
// Props shown here: passenger, carrier, number, from, to, date, gate, seat, boarding, zone, cabin, terminal, code,
// status, statusText, mode, color, progress, details, notes, side + setSide (bind:side), onWallet, labels (every
// text) and motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// BoardingPassLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { BoardingPass, type PassStatus } from "march/life"
import { Segmented, Toggle, Slider } from "march/ui"

type Mode = "flight" | "train" | "bus"

export function BoardingPassLab() {
  // Everything the panel changes, as signals.
  let $status: PassStatus = "on-time"
  let $mode: Mode = "flight"
  let $ownText = false
  let $still = false
  let $progress = 0.5
  let $side: "front" | "back" = "front"
  let $wallet = 0
  return <div class="lab-bpass" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Durum" bind:value={$status}
        options={[{ value: "on-time", label: "Zamanında" }, { value: "boarding", label: "Biniş" }, { value: "delayed", label: "Rötar" }, { value: "gate-change", label: "Kapı" }, { value: "cancelled", label: "İptal" }, { value: "departed", label: "Kalktı" }]} />
      <Segmented size="sm" aria-label="Araç" bind:value={$mode} options={[{ value: "flight", label: "Uçak" }, { value: "train", label: "Tren" }, { value: "bus", label: "Otobüs" }]} />
      <Toggle label="Kendi durum metni" bind:value={$ownText} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <div style={{ maxWidth: "18rem" }}>
      <Slider aria-label="İlerleme" min={0} max={1} step={0.1} bind:value={$progress} format={(v: number) => `%${Math.round(v * 100)}`} />
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `yüz: ${$side} · cüzdan: ${$wallet}`}</p>
    {/* The props, group by group:
        - passenger, from, to (required); carrier and number on the band.
        - date (ISO date or a Date), gate, boarding, seat, zone, cabin: the facts on the front; terminal on the back.
        - code: the QR's text (default: number, codes, date, seat and name joined).
        - status + statusText: the badge (tone from the status, words from statusText or labels.status).
        - mode: the vehicle on the arc; progress 0–1: where it is; color: the band's theme token.
        - details / notes: rows and a note on the back. bind:side: "front" or "back".
        - onWallet: shows the "add to wallet" button and runs our code.
        - labels: every text; code(number) names the QR, route(from, to) names the route for screen readers.
        - motion: false / "none": no flight along the arc, no flip, no pulse (reduced motion does the same).
        - class: our class on the root. */}
    <BoardingPass class="lab-bpass-card" passenger="Deniz Arslan" carrier="Martı Hava" number="MH 208"
      from={{ code: "IST", city: "İstanbul", time: "09:40" }} to={{ code: "NAV", city: "Nevşehir", time: "11:05" }}
      date="2027-04-22" gate="B12" seat="12A" boarding="09:10" zone="2" cabin="Ekonomi" terminal="İç hatlar"
      code="MH208|IST|NAV|2027-04-22|12A" status={() => $status} statusText={() => ($ownText ? "25 dk rötar" : undefined)}
      mode={() => $mode} color="brand-blue" progress={() => $progress}
      details={[{ label: "Rezervasyon", value: "K7QZ2M" }, { label: "Bagaj", value: "15 kg" }]}
      notes="Kapı kalkıştan 20 dakika önce kapanır."
      bind:side={$side} onWallet={() => { $wallet++ }} motion={() => ($still ? "none" : true)}
      labels={{
        passenger: "Yolcu", date: "Tarih", gate: "Kapı", boarding: "Biniş", seat: "Koltuk", zone: "Bölge", cabin: "Kabin",
        terminal: "Terminal", more: "Arka yüzü göster", front: "Ön yüzü göster", wallet: "Cüzdana ekle",
        code: (n: string) => `${n} biniş kodu`, route: (a: string, b: string) => `${a} çıkışlı, ${b} varışlı`,
        status: { "on-time": "Zamanında", boarding: "Biniş başladı", delayed: "Rötarlı", "gate-change": "Kapı değişti", cancelled: "İptal edildi", departed: "Kalktı" },
      }} />
  </div>
}
