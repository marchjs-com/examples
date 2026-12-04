import { FlashReport } from "march/library"
import type { FlashReport as Report } from "march/media-tools/flash"
import { Card, Button, Badge, Alert } from "march/ui"
import { testClip } from "./testClip.ts"

// UploadReview: the real-life FlashReport example, the upload step of a video-sharing app.
// What it shows: before a clip is published it is checked for flashes that can harm people with photosensitive
// epilepsy. If it is risky, viewers will be warned before they can play it; the person uploading sees the result and
// gets a "publish with warning" button instead of the plain one.
// Props / APIs shown here: src (a video Blob to check and play in a small player), onReport (receives the report, with
// `safe`, `maxPerSecond`...) and how a page uses the report to change its own buttons.
// How to use it as a reference: copy the onReport line and the button. The report says `safe` (true when no danger was
// found) and the peak flashes per second; use them to block, warn or label the upload however your product decides.

// Records the test clip (a small drawing with a strobe, about three seconds) and shows the report. It is an async
// component: it waits for the recording, then draws.
async function Review() {
  const clip = await testClip()
  // Some browsers cannot record from a canvas; say so instead of showing an empty card.
  if (!clip) return <Alert tone="warn">Bu tarayıcı tuvalden video kaydedemiyor.</Alert>
  // $report: the finished report, or null while it is still being made. $published: the state shown after the button.
  // "as" keeps the type wide: TypeScript would otherwise narrow a never-reassigned-here null to null
  let $report = null as Report | null
  let $published = ""
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The checker. src: the clip to check and play. onReport: called when the analysis ends; it stores the report,
        and the button below reads it. A narrow box keeps the small player compact. */}
    <div style={{ "max-inline-size": "18rem" }}>
      <FlashReport src={clip} onReport={(r) => $report = r} />
    </div>
    {/* The publish row. The button stays disabled until a report exists. Its text and the stored state depend on
        `report.safe`: a risky clip is published "with a warning", and a badge shows which one happened. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button variant="primary" disabled={!$report} on:click={() => $published = $report?.safe ? "Yayında" : "Uyarıyla yayında"}>
        {$report && !$report.safe ? "Uyarıyla yayınla" : "Yayınla"}
      </Button>
      {() => ($published ? <Badge tone="success">{$published}</Badge> : null)}
    </div>
  </div>
}

export function UploadReview() {
  return <Card title="Yeni video">
    <Review />
  </Card>
}
