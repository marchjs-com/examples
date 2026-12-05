// WineShopGate: a real online wine shop. The law asks for the date of birth, so the gate has three fields (day,
// month, year in the visitor's language order), remembers a pass for 30 days and sends younger visitors away.
//
// What it shows:
// - The default mode: three numeric fields with birthday autocomplete. A full field moves on to the next; Enter
//   continues. Impossible dates (31 February), empty fields and future dates get a clear error.
// - `remember` + `rememberFor="30d"`: a pass is stored through March's storage manager (local storage, key
//   "age-gate"), so returning visitors are not asked again for a month. Only `{ passed, minAge }` is stored: the
//   date of birth itself never leaves the fields (the card says so) unless you set `keepBirthDate`.
// - `onExit`: the "Leave" button of the blocked card; send people somewhere safe (here: the home page).
// - `onPass` / `onBlock` report the age, for your analytics (never the date).
// How to adapt: change `minAge` per country (18 in Türkiye, 21 in the US), or use mode="picker" for a calendar.
import { AgeGate } from "march/account"
import { Button, Card } from "march/ui"

const WINES = [
  { name: "Öküzgözü 2021", from: "Elazığ", price: "640 ₺" },
  { name: "Narince 2023", from: "Tokat", price: "520 ₺" },
  { name: "Kalecik Karası 2020", from: "Ankara", price: "710 ₺" },
]

export function WineShopGate() {
  let $note = ""
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "34rem" }}>
    <AgeGate minAge={18} remember rememberFor="30d"
      onPass={(r) => { $note = `Hoş geldin (${r.age} yaş)` }}
      onBlock={() => { $note = "18 yaşından küçükler alışveriş yapamaz" }}
      onExit={() => { $note = "Ana sayfaya yönlendirilecekti" }}>
      <div sx={{ gap: 2 }} style={{ display: "grid" }}>
        {WINES.map((w) => <Card sx={{ p: 3 }}>
          <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center", justifyContent: "space-between" }}>
            <div><strong>{w.name}</strong><div sx={{ text: "sm", color: "muted" }}>{w.from}</div></div>
            <Button size="sm" variant="primary">{`Sepete ekle · ${w.price}`}</Button>
          </div>
        </Card>)}
      </div>
    </AgeGate>
    <p sx={{ text: "sm", color: "muted" }}>{() => $note}</p>
  </div>
}
