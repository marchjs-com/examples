import { TimeZoneConverter } from "march/time"
import { Card, Badge } from "march/ui"

// A HADİ İstanbul panel streamed live from Kadıköy for friends abroad: the organizer pins the start (Saturday
// 14 March 2026, 20:00 İstanbul time) and everyone sees it in their own city, with "+1 gün" where it is already
// Sunday. Viewers add their own city with the search and drag the cursor to plan around it.
// Use this composition on any event page with a remote audience: the event time is the anchor, the zones are theirs.

// The start with its offset: one instant, the same for every viewer whatever their machine's time zone.
const START = Date.parse("2026-03-14T20:00:00+03:00")
// Our own city names in Turkish (TimeZoneConverter translates the cities March knows; cityName overrides all of them).
const CITY: Record<string, string> = {
  "Europe/Istanbul": "İstanbul (Kadıköy)", "Europe/Berlin": "Berlin", "Europe/London": "Londra",
  "America/New_York": "New York", "Australia/Sydney": "Sidney",
}

export function LiveStreamTimes() {
  // bind:instant: the cursor writes the instant back (epoch ms); bind:zones: the list the viewer edits.
  let $at = START
  let $zones = ["Europe/Istanbul", "Europe/Berlin", "Europe/London", "America/New_York", "Australia/Sydney"]
  // TimeZoneConverter props:
  // - home="Europe/Istanbul": the ruler is İstanbul's day; every other row shows its difference and the day change.
  // - workHours={[10, 23]}: the band marks the hours when people can reasonably watch (in each zone's own hours).
  // - step={30}: arrow keys and drags move the cursor by 30 minutes (Shift+arrow an hour, PageUp / PageDown 6 h).
  // - hour12={false} + locale="tr": 24-hour times and Turkish day names everywhere.
  // - cityName: our names; a zone without one falls back to the id's city.
  // - labels: the texts that carry meaning here (the cursor's name, the search, the summer time badge).
  // Accessibility: the cursor is a slider whose value text is the İstanbul time and date; each row says its time,
  // offset and day change in text, and the rulers are only a picture of that. The search is a Combobox.
  return <Card title="Canlı yayın: Kadıköy'den şehir panelleri" subtitle="HADİ İstanbul · 14 Mart, 20:00">
    <div sx={{ flex: "col", gap: 3 }}>
      <TimeZoneConverter bind:instant={$at} bind:zones={$zones} home="Europe/Istanbul" workHours={[10, 23]} step={30}
        hour12={false} locale="tr" cityName={(z: string) => CITY[z] ?? z.split("/").pop()!.replace(/_/g, " ")}
        labels={{ cursor: "Yayın saati", add: "Şehrini ekle…", dst: "Yaz saati" }} color="brand-orange" />
      {/* A reminder that the cursor is a planning tool: when it leaves the start, a badge offers the way back. */}
      {() => ($at !== START ? <Badge tone="warn" onClick={() => { $at = START }}>Yayın saatine dön</Badge> : null)}
    </div>
  </Card>
}
