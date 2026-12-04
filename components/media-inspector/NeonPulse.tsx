import { MediaInspector } from "march/library"
import { onCleanup } from "march"
import { onFrame } from "march/motion"

// NeonPulse: the creative-simple MediaInspector example, a "stats for the curious" layer on a live neon video.
// What it shows: rings drawn on a canvas become a live video stream. The statistics sit on top of the video as a
// translucent layer (the overlay variant): the resolution, the live frame rate, the frame counts and a small graph of the
// frame rate. Press Shift+I to hide the layer and bring it back.
// Props shown here: media (a function that gives the video element), variant="overlay", fields, graphs, ranges.
// How to use it as a reference: copy the overlay pattern for any player. The video's parent must be positioned
// (position: relative) because the overlay is placed inside it.

// Builds the live stream: a dark canvas with six rings that grow outward and fade, each in a shifting hue. The drawing
// runs on the motion engine's frame clock; `essential` keeps it running even with reduced motion (it is the
// video's content), and onCleanup stops the clock when the component goes away. captureStream(30) turns the canvas into
// a 30 frames-per-second video stream; null when the browser cannot do that.
function neonStream(): MediaStream | null {
  const c = document.createElement("canvas")
  c.width = 360; c.height = 202
  const g = c.getContext("2d")
  if (!g || !c.captureStream) return null
  onCleanup(onFrame((t) => {
    g.fillStyle = "#07060f"; g.fillRect(0, 0, c.width, c.height)
    for (let i = 0; i < 6; i++) {
      const r = ((t / 12 + i * 34) % 204)
      g.strokeStyle = `hsl(${(t / 20 + i * 60) % 360} 100% 65% / ${1 - r / 204})`
      g.lineWidth = 4; g.beginPath(); g.arc(c.width / 2, c.height / 2, r, 0, Math.PI * 2); g.stroke()
    }
  }, { essential: true }))
  return c.captureStream(30)
}

export function NeonPulse() {
  // The video element once it exists. It starts null and is set by the `ref` callback below.
  let $video: HTMLVideoElement | null = null
  const stream = neonStream()
  return <div style={{ position: "relative", maxWidth: "360px", borderRadius: "14px", overflow: "hidden" }}>
    {/* The video: the ref callback receives the element, plays the stream into it (srcObject) and stores it in `$video`
        so the inspector can read it. muted + playsinline let it play without a tap. */}
    <video ref={(v: Element) => { const el = v as HTMLVideoElement; el.srcObject = stream; el.play().catch(() => {}); $video = el }}
      autoplay muted playsinline style={{ display: "block", width: "100%" }} />
    {/* The inspector. media: a function, so it finds the video once it exists. variant="overlay": a translucent layer
        on the video (Shift+I shows and hides it). fields: the number tiles, in this order. graphs: the live graphs;
        only the frame-rate one here. ranges={false}: no buffered-ranges bar (a live stream has no file to buffer). */}
    <MediaInspector media={() => $video} variant="overlay" fields={["resolution", "fps", "frames"]} graphs={["fps"]} ranges={false} />
  </div>
}
