import { Button, Card } from "march/ui"
import { MediaInspector } from "march/library"
import { onFrame } from "march/motion"

// LessonQuality: the real-life MediaInspector example, the quality check of a lesson video.
// What it shows: a "slide" drawn on a canvas is recorded for three seconds (MediaRecorder) and then plays in a loop.
// Beside it the inspector shows the resolution, the estimated bitrate, the frame rate, the number of dropped frames, how
// much is buffered ahead and the stalls. The speed button changes the playback rate; the frame rate and the buffer graph
// react to it.
// Props shown here: media (a function), sampler ({ type, bytes }: the facts the browser cannot read from a recording),
// fields (which tiles, in which order), graphs (which live graphs) and labels ({ title }).
// How to use it as a reference: when your video comes from a Blob or a recorder the element knows nothing about its
// codec or size; tell the sampler with `sampler`, as done here, and the inspector can show the codec chip and the bitrate.

// A recorded clip: its address (an object URL), its MIME type and its size in bytes.
type Clip = { url: string; type: string; bytes: number }
// Draws the slide on a canvas (a title, a progress bar that fills over the clip's length and a changing line with
// the elapsed seconds), records the canvas with MediaRecorder and resolves with the clip, or null where recording is
// not possible. The drawing runs on the motion engine's frame clock (`essential`: it keeps running with reduced
// motion). The recorder collects a chunk every 500 ms and, after `seconds`, stops; the chunks become one Blob.
function recordLesson(seconds: number): Promise<Clip | null> {
  const c = document.createElement("canvas")
  c.width = 640; c.height = 360
  const g = c.getContext("2d")
  if (!g || !c.captureStream || typeof MediaRecorder === "undefined") return Promise.resolve(null)
  const stop = onFrame((t) => {
    g.fillStyle = "#f6f3ea"; g.fillRect(0, 0, 640, 360)
    g.fillStyle = "#1d3557"; g.font = "700 34px system-ui, sans-serif"; g.fillText("Ders 4 · Kesirler", 40, 70)
    g.fillStyle = "#e76f51"; g.fillRect(40, 110, 560 * ((t / (seconds * 1000)) % 1), 18)
    g.fillStyle = "#457b9d"; g.font = "28px system-ui, sans-serif"; g.fillText(`¾ + ⅛ = ⅞   (${(t / 1000).toFixed(1)} sn)`, 40, 190)
  }, { essential: true })
  return new Promise((done) => {
    // Prefer VP9 when the recorder supports it, otherwise plain WebM, otherwise let the browser choose.
    const type = ["video/webm;codecs=vp9", "video/webm"].find((x) => MediaRecorder.isTypeSupported(x)) ?? ""
    const rec = new MediaRecorder(c.captureStream(30), type ? { mimeType: type } : {})
    const parts: Blob[] = []
    rec.ondataavailable = (e) => parts.push(e.data)
    rec.onstop = () => { stop(); const b = new Blob(parts, { type: rec.mimeType }); done({ url: URL.createObjectURL(b), type: b.type, bytes: b.size }) }
    rec.start(500)
    setTimeout(() => rec.stop(), seconds * 1000)
  })
}

export function LessonQuality() {
  // The <video> element, the recorded clip and the current playback rate. The inspector reads the first two.
  let $video: HTMLVideoElement | null = null
  let $clip: Clip | null = null
  let $rate = 1
  // Start recording the lesson (3 seconds). When it is ready, store it, give the video its source and start playing.
  recordLesson(3).then((c) => { $clip = c; if ($video && c) { $video.src = c.url; $video.play().catch(() => {}) } })
  return <div sx={{ flex: ["row", "wrap"], gap: 3, items: "start" }}>
    {/* The player and the speed button. The button steps the rate 1, 1.5, 2 and back to 1, and applies it to the video. */}
    <Card sx={{ flex: "col", gap: 2 }}>
      <video ref={(v: Element) => { $video = v as HTMLVideoElement }} autoplay loop muted playsinline style={{ width: "320px", borderRadius: "10px", background: "#111" }} />
      <Button size="sm" on:click={() => { $rate = $rate === 2 ? 1 : $rate + 0.5; if ($video) $video.playbackRate = $rate }}>Hız: {$rate}×</Button>
    </Card>
    {/* The inspector, as a panel beside the player. media: a function that finds the video. sampler: the type (for the
        codec chip) and the size in bytes (for the bitrate estimate: size over duration), both given as functions
        because the clip does not exist yet when the page is drawn. fields: the tiles to show, in this order. graphs: the
        live graphs. labels.title: the panel's heading. */}
    <MediaInspector media={() => $video} sampler={{ type: () => $clip?.type, bytes: () => $clip?.bytes }}
      fields={["resolution", "bitrate", "fps", "frames", "buffer", "rate", "stalls"]} graphs={["buffer", "fps", "dropped"]}
      labels={{ title: "Ders videosu kalitesi" }} />
  </div>
}
