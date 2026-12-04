// SettingsReview: a real-life DiffViewer example: reviewing a proposed change to a shop's settings before saving it.
//
// What it shows: the live settings and a teammate's proposal, compared as JSON. Review mode puts Accept / Reject on
// every change; the settings that would be saved are written below as you decide, and "Kaydet" is enabled once every
// change has a decision.
// When to use this pattern: approving config changes, AI-suggested edits, imported data: anything a person should
// look at piece by piece before it is applied.
//
// How it works: with `json` the two values are written with sorted keys and two spaces, so key order never shows up
// as a change. onReview hands back the decisions and the text with the accepted changes applied (rejected and
// undecided ones keep the old lines); here we parse it back into an object.
//
// Animation: a decided change settles, the navigator's current change pulses. All on the motion engine.
// Keyboard: n / p (or Alt+↓ / Alt+↑) move between changes while focus is inside the viewer.
import { DiffViewer, type DiffDecision } from "march/office"
import { Button, CodeView } from "march/ui"

const LIVE = { magaza: "Kadıköy", saatler: { hafta: "09:00-21:00", pazar: "kapalı" }, kargo: { ucret: 49, esik: 750 }, odeme: ["kart", "nakit"] }
const PROPOSAL = { magaza: "Kadıköy", saatler: { hafta: "09:00-22:00", pazar: "11:00-18:00" }, kargo: { ucret: 39, esik: 600 }, odeme: ["kart", "nakit", "havale"] }

export function SettingsReview() {
  let $decisions: Record<number, DiffDecision> = {}
  let $result = JSON.stringify(LIVE, null, 2)
  let $total = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* json: compare values, not text. review: Accept / Reject per change. bind:decisions keeps the choices;
        api gives us the number of changes so we know when everything is decided. */}
    <DiffViewer before={LIVE} after={PROPOSAL} json review bind:decisions={$decisions} height="320px"
      labels={{ before: "Yayındaki ayarlar", after: "Öneri" }}
      api={(a) => $total = a.hunks().length}
      onReview={(_d, text) => $result = text} />
    <CodeView code={$result} lang="json" label="Kaydedilecek ayarlar" />
    <Button disabled={Object.keys($decisions).length < $total}>Kaydet</Button>
  </div>
}
