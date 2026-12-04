import { LivePlayer } from "march/video"

// NightConcert: a live concert page. The LIVE badge pulses while you watch the live edge; pause for a few seconds and
// "Go live" appears to jump back. The viewer count rolls to its new value.
// Use this pattern for any live stream: events, sports, a webcam.
export function NightConcert() {
  let $watching = 1240
  // live: forced here because the demo plays a file; a real stream (HLS / DASH without an end) is live by itself.
  // behindAt: seconds behind the edge before "Go live" shows. viewers: the count (here a button changes it).
  return <div sx={{ flex: "col", gap: 2 }}>
    <LivePlayer src="/media/video.webm" title="Gece konseri" live behindAt={3} viewers={() => $watching} player={{ muted: true, loop: true }} />
    <span sx={{ text: "sm", color: "muted" }}>{() => `${$watching} kişi izliyor`}</span>
  </div>
}
