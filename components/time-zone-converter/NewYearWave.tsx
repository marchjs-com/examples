import { TimeZoneConverter } from "march/time"

// The New Year wave: the moment the clock strikes midnight in İstanbul, where is it already 2027 and where is it still
// 2026? A small, read-only board pinned to that one instant: Tokyo has been in 2027 for six hours, while London, New
// York and Los Angeles still read 31 December and carry a "−1 gün" badge.
// It is the most minimal TimeZoneConverter: a fixed instant, a fixed list, no editing, no day bar.
// Use a board like this to show one moment around the world: a launch, a live final, a global countdown.

// Midnight in İstanbul (UTC+3) on New Year's Eve, written with its offset so it is the same instant everywhere.
const MIDNIGHT = "2027-01-01T00:00:00+03:00"

export function NewYearWave() {
  // TimeZoneConverter props:
  // - instant: the moment shown, here an ISO text (epoch ms or a Date work too). Without bind:instant the cursor can
  //   still be dragged to explore, it just is not written back anywhere.
  // - zones: IANA zone ids in order; home: the reference zone, its day is the ruler and "−1 gün" is counted from it.
  // - editable={false}: no search, no remove / reorder tools, a clean board. nav={false}: no previous / next day bar.
  // - dayHours: the hours that count as daylight; the rest of each ruler is shaded as night.
  // - color: the theme token of the cursor and the working-hours band.
  // Everything comes from Intl, so summer time is always right and no time zone table ships with the page.
  // Motion: the cursor and the marks glide to a new time; motion={false} makes them jump (reduced motion does too).
  return <TimeZoneConverter instant={MIDNIGHT} home="Europe/Istanbul" editable={false} nav={false} dayHours={[7, 19]}
    zones={["Asia/Tokyo", "Europe/Istanbul", "Europe/London", "America/New_York", "America/Los_Angeles"]} color="brand-gold" />
}
