import { SeatPicker, seatRows, type SeatPlan, type SeatStatus } from "march/location"
import { Button } from "march/ui"

// HADİ's open-air cinema on the Moda seaside (Kadıköy, İstanbul): a screen, cushions up front, deck chairs behind,
// wheelchair places at the ends of the first row. At most four tickets per order, and no single empty seat may be left
// between two taken ones. The buy button wakes up with a pick and says how many tickets.
// Use this composition for any ticketed seating: a cinema, a theatre, a concert hall (seatRows bends rows into arcs).

const plan: SeatPlan = {
  categories: [{ id: "front", name: "Minder", price: 180, color: "brand-green" }, { id: "back", name: "Şezlong", price: 260, color: "brand-purple" }],
  shapes: [{ kind: "screen", x: 300, y: 30, w: 420, h: 24, label: "Perde" }],
  sections: [
    // seatRows builds several rows from one spec: names, seats per row, an aisle after seat 7 (gaps), an arc (curve)
    // and the wheelchair places per row.
    { id: "front", name: "Minderler", category: "front", rows: seatRows({ labels: "ABC", count: 14, x: 300, y: 110, curve: 700, gaps: [7], accessible: { A: [1, 14] } }) },
    { id: "back", name: "Şezlonglar", category: "back", rows: seatRows({ labels: "DE", count: 12, x: 300, y: 230, spacing: 38, rowGap: 44 }) },
  ],
}

export function OpenAirCinema() {
  let $seats: string[] = []
  let $paid = ""
  // Live availability: in your app this object comes from your server (a socket, polling). A seat that turns taken
  // while someone has it picked flashes and leaves their pick, with a note.
  const live: Record<string, SeatStatus> = { "B-4": "taken", "B-5": "taken", "D-6": "held" }
  // SeatPicker props:
  // - plan + bind:value: the drawing and the picked ids ("A-3").
  // - status: the live states on top of the plan.
  // - max={4}: a fifth pick is refused with a note; gapRule="block": a pick that would leave a single free seat
  //   between two occupied ones is refused ("warn" would only tell).
  // - label: the plan's accessible name. The built-in summary lists the picked seats as removable chips with the total
  //   in Turkish lira (currency "TRY" by default, formatted with Intl).
  // Keyboard: arrows go to the nearest seat, Page Up / Down to the other section, Enter / Space picks, + / − zoom.
  return <div sx={{ flex: "col", gap: 2 }}>
    <SeatPicker plan={plan} bind:value={$seats} status={live} max={4} gapRule="block" label="Moda açık hava sineması" />
    <Button variant="primary" disabled={$seats.length === 0}
      on:click={() => { $paid = `${$seats.length} bilet ayrıldı: ${$seats.join(", ")}`; $seats = [] }}>
      {$seats.length ? `${$seats.length} bilet al` : "Koltuk seçin"}
    </Button>
    <span sx={{ text: "sm", color: "muted" }} role="status">{$paid}</span>
  </div>
}
