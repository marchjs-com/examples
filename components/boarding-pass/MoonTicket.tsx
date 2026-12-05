// MoonTicket: the smallest fun BoardingPass — a ticket from Earth to the Moon. Drag the "Yolculuk" slider and the
// rocket (the plane icon) flies along the dashed arc between the two codes.
//
// What it shows:
// - passenger, from and to: the only required props. from / to are { code, city, time }.
// - progress (0–1): where the vehicle is on the arc. Here our Slider drives it; in a real app live tracking would.
//   Each change glides along the arc; reduced motion (or motion={false}) makes it jump.
// - status="boarding": the badge pulses (again only with motion on); statusText gives it our own words.
// - color: the band's colour, a theme token. seat / gate / cabin: the facts in a row.
// - The stub's QR code is made from the trip's facts when `code` is not given.
// When to use it: a party invitation, a game's level ticket, a playful "your order is on the way" card.
import { BoardingPass } from "march/life"
import { Slider } from "march/ui"

export function MoonTicket() {
  let $trip = 0.2
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "34rem" }}>
    <BoardingPass passenger="Astronot Mina" carrier="Yıldız Turları" number="AY 001" color="brand-purple"
      from={{ code: "DNY", city: "Dünya", time: "21:00" }} to={{ code: "AY", city: "Ay", time: "+3 gün" }}
      seat="Pencere 1A" gate="Rampa 3" cabin="Sıfır yerçekimi" status="boarding" statusText="Geri sayım"
      progress={() => $trip} />
    {/* The slider is a native range under the hood: arrow keys move it, and its text says how far the rocket is. */}
    <Slider aria-label="Yolculuk" min={0} max={1} step={0.05} bind:value={$trip} format={(v: number) => `%${Math.round(v * 100)}`} />
  </div>
}
