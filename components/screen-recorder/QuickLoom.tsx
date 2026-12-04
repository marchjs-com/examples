import { ScreenRecorder } from "march/capture"

// QuickLoom: a "record a quick video" button for a support page. Pick screen + camera, press Start: the browser asks
// what to share, 3-2-1, and the mixed picture (your screen with you in a bubble) is recorded. Stop plays it back with
// a Download link.
// screen="demo" and camera="demo" draw stand-ins so the example runs anywhere; remove them for the real devices.
export function QuickLoom() {
  return <ScreenRecorder screen="demo" camera="demo" mic={false} />
}
