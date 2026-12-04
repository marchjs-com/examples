import { VideoMonitor, rateText, type VideoMonitorApi } from "march/components/video/video-monitor"
import { appUrl } from "march/base"

// VideoMonitorLab: every VideoMonitor prop in one place, so you can see what each one changes and copy the line you
// need. VideoMonitor is the source / program monitor of a pro editor: a letterboxed picture (a <video> in source mode,
// your renderer drawing into a canvas in program mode), SMPTE timecode with a go-to field, a mark bar (in / out,
// markers, the playhead), a glass transport with J-K-L and a shuttle, and safe-area guides.
//
// Props shown below: mode (source / program, from src or render), src, render, muted, width, height, fps, duration,
// bind:time, bind:playing, bind:markIn / bind:markOut, loop, rates, markers, guides, timecode, markBar, transport,
// shuttle, rateBadge, modeChip, readonly, motion, labels, class and the events onRateChange, onReady, onInsert,
// onOverwrite, onLift, onExtract. The bind: forms write through onTimeChange / onPlayChange / onMarksChange; also there:
// disabled, toolbarEnd (a slot in the bar) and onFrame (each drawn frame). rateText(r) writes a rate like the badge.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

// A program-mode renderer: draws a moving gradient and the time (an editor draws its sequence here).
function draw(t: number, canvas: HTMLCanvasElement) {
  const g = canvas.getContext?.("2d")
  if (!g) return
  const w = canvas.width || 640, h = canvas.height || 360
  const grad = g.createLinearGradient(0, 0, w, h)
  grad.addColorStop(0, `hsl(${(t * 40) % 360} 70% 45%)`)
  grad.addColorStop(1, `hsl(${(t * 40 + 120) % 360} 70% 30%)`)
  g.fillStyle = grad; g.fillRect(0, 0, w, h)
  g.fillStyle = "#fff"; g.font = "700 32px system-ui"; g.fillText(`${t.toFixed(2)} s`, 24, h - 28)
}

export function VideoMonitorLab() {
  let $t = 2
  let $in: number | null = 1
  let $out: number | null = 3
  let $playing = false
  let $rate = 0
  let $event = "yok"
  let $api: VideoMonitorApi | null = null
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="source: src, fps, bind:time / markIn / markOut / playing, markers, guides, rates, loop, labels, events, class">
      {/* fps 25: SMPTE timecode at 25 (29.97 and 59.94 switch to drop-frame). rates: the J / L steps. guides: two at once.
          labels: every text (here the monitor's name and the edit buttons). */}
      <span class="lab-main"><VideoMonitor src={appUrl("media/video.webm")} fps={25} duration={12} width={640} height={360} muted
        bind:time={$t} bind:markIn={$in} bind:markOut={$out} bind:playing={$playing} loop rates={[1, 2, 4]}
        markers={[{ at: 4, label: "Öğle", color: "var(--m-warn)" }, { at: 8, label: "Gece" }]} guides={["safe", "thirds"]} class="my-monitor"
        labels={{ monitor: "Lab monitörü", insert: "Ekle", overwrite: "Yaz" }}
        onRateChange={(r) => { $rate = r }} onReady={(api) => { $api = api }}
        onInsert={(e) => { $event = `ekle ${e.in}–${e.out}` }} onOverwrite={(e) => { $event = `yaz ${e.in}–${e.out}` }} /></span>
      <span class="lab-main-state">{() => `zaman ${$t.toFixed(2)} · işaret ${$in}–${$out} · ${$playing ? "oynuyor" : "durdu"} · hız ${rateText($rate)} · ${$event} · ${$api ? "api hazır" : ""}`}</span>
    </Row>
    <Row title="program: render, duration, modeChip false, transport parts, shuttle / rateBadge / markBar false, onLift, onExtract">
      {/* render: your renderer draws each frame into the canvas (program mode). transport: only play and step here;
          the edit buttons of program mode are lift and extract. */}
      <span class="lab-program"><VideoMonitor render={draw} duration={6} fps={30} transport={["step", "play", "edit"]} shuttle={false} rateBadge={false}
        markBar={false} modeChip={false} onLift={() => { $event = "kaldır" }} onExtract={() => { $event = "çıkar" }} /></span>
    </Row>
    <Row title="timecode / transport / guides false, readonly, motion false">
      {/* Every part off and read-only: a plain picture with the mark bar; marks cannot change. */}
      <span class="lab-bare"><VideoMonitor src={appUrl("media/video.webm")} fps={25} timecode={false} transport={false} guides={false} readonly motion={false} /></span>
    </Row>
  </div>
}
