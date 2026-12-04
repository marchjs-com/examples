import { Toggle } from "march/ui"
import { MediaInspector } from "march/library"
import { mediaStats } from "march/media-tools/stats"
import { onCleanup } from "march"
import { onFrame } from "march/motion"

// MediaInspectorLab: every MediaInspector prop in one place, the full-featured reference example.
// Props shown here: media, stats (a sampler shared with another panel), interval, sampler, variant, hotkey, open +
// onOpenChange, fields, graphs, header, ranges, copy, motion, labels and class.
// Use it to look up a prop, to see the overlay and the plain panel side by side, and as the fixture
// MediaInspectorLab.test.tsx checks. The video is a live stream of coloured stripes drawn on a canvas.

// Builds the live stream: eight coloured stripes whose hues move with time. The drawing runs on the motion engine's
// frame clock (`essential`: it keeps running with reduced motion), and onCleanup stops it when the component goes away.
// captureStream(24) makes the canvas a 24 frames-per-second video stream; null where the browser cannot.
function stripes(): MediaStream | null {
  const c = document.createElement("canvas")
  c.width = 320; c.height = 180
  const g = c.getContext("2d")
  if (!g || !c.captureStream) return null
  onCleanup(onFrame((t) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(${(t / 10 + i * 45) % 360} 70% 55%)`; g.fillRect(i * 40, 0, 40, 180) }
  }, { essential: true }))
  return c.captureStream(24)
}

export function MediaInspectorLab() {
  // The video element (set by the ref below), whether the overlay is open, how many times it was opened or closed, and
  // whether motion is on.
  let $video: HTMLVideoElement | null = null
  let $open = true
  let $toggles = 0
  let $motion = true
  const stream = stripes()
  // a sampler of its own, shared by the small panel below (stats={shared})
  // mediaStats(media, { interval }) is the engine under the inspector: it reads the video every 500 ms and exposes the
  // numbers as signals. Passing it to a second inspector (stats=) makes both show the same samples without sampling twice.
  const shared = mediaStats(() => $video, { interval: 500 })
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The controls: show or hide the overlay (a two-way link to `$open`), switch motion, and a counter of open / close events. */}
    <div sx={{ flex: ["row", "wrap"], gap: 3, text: "sm" }}>
      <Toggle label="Katman açık" bind:value={$open} />
      <Toggle label="Hareket" bind:value={$motion} />
      <span>Aç/kapa: {$toggles}</span>
    </div>
    {/* The video with the overlay on top. The wrapper is positioned (position: relative) because the overlay is placed
        inside its parent. */}
    <div style={{ position: "relative", maxWidth: "420px", borderRadius: "12px", overflow: "hidden" }}>
      <video ref={(v: Element) => { const el = v as HTMLVideoElement; el.srcObject = stream; el.play().catch(() => {}); $video = el }}
        autoplay muted playsinline style={{ display: "block", width: "100%" }} />
      {/* The overlay inspector, prop by prop:
          - media: a function giving the video once it exists. interval: milliseconds between samples (250 is the default).
          - sampler: facts the element cannot give: the MIME type (so the codec chip says VP8 in WebM) and how many
            samples the graphs remember (history).
          - variant="overlay": a translucent layer over the video. hotkey: the key that shows and hides it (Shift+K here,
            the default is Shift+I). open / onOpenChange: the shown state, controlled from outside, and the callback
            when the person closes it (the close button or the hotkey); the Lab counts those.
          - fields: the tiles, in this order. graphs: the live graphs. header: the title row. ranges={false}: no buffered
            bar. copy: the "copy as JSON" button.
          - motion: a function, so it follows the Lab's switch (false makes numbers swap and graphs jump).
          - labels: your own texts: the title, one tile's name, the close button and the "not available" mark.
          - class: a hook for the tests. */}
      <MediaInspector
        media={() => $video}
        interval={250}
        sampler={{ type: "video/webm;codecs=vp8", history: 60 }}
        variant="overlay"
        hotkey="shift+k"
        open={() => $open}
        onOpenChange={(o) => { $open = o; $toggles++ }}
        fields={["fps", "resolution", "rendered", "codec", "frames", "network", "ready", "volume"]}
        graphs={["fps", "dropped"]}
        header={true}
        ranges={false}
        copy={true}
        motion={() => $motion}
        labels={{ title: "Lab istatistik", fps: "Kare hızı", close: "Gizle", na: "—" }}
        class="lab-minsp"
      />
    </div>
    {/* A small second panel (the default "panel" variant) that shows the same video through the shared sampler: stats
        gives it the sampler above, so it does not sample by itself. It shows other tiles (time, buffer, stalls, latency),
        no graphs and no header. */}
    <MediaInspector stats={shared} fields={["time", "buffer", "stalls", "latency"]} graphs={false} header={false} class="lab-minsp-small" />
  </div>
}
