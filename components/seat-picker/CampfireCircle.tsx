import { SeatPicker, seatTable, type SeatPlan } from "march/location"

// A campfire circle: ten logs around the fire, two already taken, one a wheelchair place. Pick a log and sit down.
// A playful, minimal SeatPicker: one "table" (the fire) with its "chairs" (the logs) placed around it by seatTable.
// Use a single round table like this for small, informal seating: a workshop table, a dinner, a board game night.

// seatTable places `chairs` evenly around a round table (numbered clockwise from the top): `status` marks chairs by
// number, `accessible` the wheelchair places. The price is 0: the summary below writes "ücretsiz" (free) instead.
const plan: SeatPlan = {
  categories: [{ id: "log", name: "Kütük", price: 0, color: "brand-orange" }],
  sections: [{ id: "circle", name: "Ateş başı", category: "log", tables: [seatTable({ id: "log", label: "Ateş", x: 0, y: 0, chairs: 10, r: 46, status: { 3: "taken", 8: "taken" }, accessible: [6] })] }],
}

export function CampfireCircle() {
  let $spot: string[] = []
  // SeatPicker props:
  // - plan: the drawing; bind:value: the picked seat ids ("log-4").
  // - max={1}: a new pick replaces the old one, like a radio button.
  // - legend={false}, controls={false}: no key and no zoom buttons, the circle is small enough.
  // - height: the drawing's height in px.
  // - formatPrice: our own price text; label: the plan's accessible name (a role="listbox").
  // - summary: our own line under the plan, from { seats, count, total }.
  // Keyboard: arrows move to the nearest log in that direction, Enter or Space picks.
  // Motion: a picked log pops, a refused one shakes; motion={false} turns it off.
  return <SeatPicker plan={plan} bind:value={$spot} max={1} legend={false} controls={false} height={300}
    formatPrice={() => "ücretsiz"} label="Kamp ateşi çemberi"
    summary={(s) => (s.count ? `Yerin hazır: kütük ${s.seats[0]!.seat.label} 🔥` : "Ateşin başında bir yer seç")} />
}
