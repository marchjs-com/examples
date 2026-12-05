// WhereAreYou: the smallest useful TimeZonePicker — choose a place and a greeting answers with the time of day there.
//
// What it shows:
// - TimeZonePicker is a search field over every time zone Intl knows. Type a city ("Tokyo"), a country ("Japonya"),
//   an abbreviation ("JST") or an offset ("+9"); each row shows the flag, the city, the offset and the time now.
// - The pin button beside it (Detect) takes this device's own zone.
// - bind:value keeps the chosen IANA id ("Asia/Tokyo") in our signal; any Intl date format can use it as timeZone.
// When to use it: profile settings, sign-up, "where are you joining from".
import { TimeZonePicker } from "march/time"

const greet = (hour: number) => (hour < 5 ? "İyi geceler 🌙" : hour < 12 ? "Günaydın ☀️" : hour < 18 ? "İyi günler 🌤️" : "İyi akşamlar 🌆")

export function WhereAreYou() {
  let $zone: string | null = "Asia/Tokyo"
  // the hour in the chosen zone right now (Intl does the time zone math, summer time included)
  const hour = () => Number(new Intl.DateTimeFormat("en", { timeZone: $zone ?? "UTC", hour: "numeric", hourCycle: "h23" }).format(new Date()))
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "26rem" }}>
    {/* remember={false}: this example does not keep its recent picks on the device. */}
    <TimeZonePicker bind:value={$zone} remember={false} aria-label="Neredesiniz?" />
    <p sx={{ text: "xl" }} role="status">{() => ($zone ? greet(hour()) : "Bir şehir seçin")}</p>
  </div>
}
