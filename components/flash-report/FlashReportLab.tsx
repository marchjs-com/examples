import { FlashReport, type FlashChoice } from "march/library"
import type { FlashReport as Report, FlashState } from "march/media-tools/flash"
import { Card, Segmented, Toggle, Button, Badge } from "march/ui"
import { animate } from "march/motion"
import { testFrames, testClip, calmCanvas } from "./testClip.ts"

// FlashReportLab: every FlashReport prop in one place, the full-featured reference example.
// Props shown here: the four sources (frames, src, media, canvas), fps, size, auto, warnBeforePlay, pauseOnDanger,
// live, timeline, card (your own warning card), hints, motion, sweepMotion (on the motion engine), labels, onReport,
// onChoice, onLive and class.
// Use it to look up a prop, to switch between the four sources, to flip each option and see what it changes, and as the
// fixture FlashReportLab.test.tsx checks. The clip is small and sits paused behind the warning until the viewer chooses.
// The controls at the top change the props; the component is drawn again with the new values each time.
type Source = "frames" | "src" | "media" | "canvas"

// Prepares the chosen kind of source and hands it to `render`, which draws the FlashReport. It is an async component:
// recording a clip takes about three seconds, so it waits for it and then draws.
// - frames: the test clip as a list of ImageData pictures (no recording, instant).
// - canvas: a calm animation on a canvas that is also shown, checked live while it is visible.
// - src: the clip recorded as a video Blob; FlashReport checks it and plays it in a small player of its own.
// - media: the clip put in a <video> element that we create (controls on); FlashReport checks and gates THAT element.
async function Stage(p: { source: Source; render: (s: { frames?: ImageData[]; src?: Blob; media?: HTMLVideoElement; canvas?: HTMLCanvasElement }) => unknown }) {
  if (p.source === "frames") return p.render({ frames: testFrames() })
  if (p.source === "canvas") { const { canvas } = calmCanvas(); return <div sx={{ flex: "col", gap: 2 }}>{canvas}{p.render({ canvas })}</div> }
  const clip = await testClip()
  if (!clip) return <Badge tone="warn">Bu tarayıcı video kaydedemiyor</Badge>
  if (p.source === "src") return p.render({ src: clip })
  const media = document.createElement("video")
  media.src = URL.createObjectURL(clip)
  media.controls = true
  return p.render({ media })
}

export function FlashReportLab() {
  // The option values the controls change: the source, the analysed frame rate and the five on / off switches.
  let $source: Source = "frames"
  let $fps = 30
  let $warn = true
  let $live = true
  let $timeline = true
  let $hints = true
  let $motion = true
  // What the callbacks report: the peak text (onReport), the viewer's choice (onChoice), flashes now (onLive).
  let $peak = "—"
  let $choice = "—"
  let $now = 0
  // sweepMotion: your own animation for the risk strip's sweep. It is called with the strip element, the start and end
  // positions in percent and whether the page is right-to-left; this one springs the strip across (and mirrors it for
  // right-to-left) instead of the default 260 ms glide.
  const sweep = (el: Element, from: number, to: number, rtl: boolean) =>
    animate(el, { transform: [`translateX(${rtl ? -from : from}%)`, `translateX(${rtl ? -to : to}%)`] }, { duration: 400, easing: "spring" })
  // card: a function that draws your own warning card. It receives the report (null while the analysis still runs) and
  // `choose`, the function to call with "safe" or "play"; calling it is what tells FlashReport the viewer decided.
  const ownCard = (r: Report | null, choose: (c: FlashChoice) => void) =>
    <Card class="lab-card" title={r ? "Dikkat: yanıp sönme" : "Denetleniyor"}>
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        <Button variant="primary" on:click={() => choose("safe")}>Yavaş ve yumuşak</Button>
        <Button on:click={() => choose("play")}>Anladım, oynat</Button>
      </div>
    </Card>
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The control panel: the source and the frame rate are Segmented switches, the rest are Toggles. */}
    <Card>
      <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
        <Segmented aria-label="Kaynak" options={[{ value: "frames", label: "kareler" }, { value: "src", label: "video" }, { value: "media", label: "öğe" }, { value: "canvas", label: "tuval" }]} bind:value={$source} />
        <Segmented aria-label="Kare hızı" options={[{ value: 15, label: "15 fps" }, { value: 30, label: "30 fps" }]} bind:value={$fps} />
        <Toggle label="Önce uyar" bind:value={$warn} />
        <Toggle label="Canlı gösterge" bind:value={$live} />
        <Toggle label="Risk şeridi" bind:value={$timeline} />
        <Toggle label="Öneriler" bind:value={$hints} />
        <Toggle label="Hareket" bind:value={$motion} />
      </div>
    </Card>
    {/* The function child runs again whenever a control changes. It reads every value into a local constant first, so the
        function depends on all of them, then draws the FlashReport through Stage (which builds the chosen source). */}
    {() => {
      const source = $source, fps = $fps, warn = $warn, live = $live, timeline = $timeline, hints = $hints, motion = $motion
      return <div style={{ "max-inline-size": "20rem" }}>
        {/* Prop by prop:
            - {...s}: the chosen source (frames, src, media or canvas) from Stage.
            - fps: how many pictures make one second, so flashes per second are counted right.
            - size={120}: the width in pixels the pictures are analysed at (smaller is faster). auto: check as soon as it
              appears (without it, a "Check for flashes" button starts the analysis).
            - warnBeforePlay: a risky clip is stopped and the warning card asks first. pauseOnDanger: the live meter
              pauses the clip when it finds danger; it is the opposite of the warning here, so only one is on at a time.
            - live: the live meter while it plays. timeline: the risk strip. hints: the improvement tips.
            - card: your own warning card for the frames source, the built-in card (true) for the others.
            - motion: false makes the strip jump instead of glide. sweepMotion: your own sweep animation.
            - labels: your own short texts: the safe line, the checking line and the two card buttons.
            - onReport: the finished report (peak flashes per second and whether it is safe). onChoice: "play" or "safe",
              what the viewer picked on the card. onLive: the live state, whose perSecond is the number now. */}
        <Stage source={source} render={(s) =>
          <FlashReport class="lab-fr" {...s} fps={fps} size={120} auto warnBeforePlay={warn} pauseOnDanger={!warn}
            live={live} timeline={timeline} hints={hints} card={source === "frames" ? ownCard : true} motion={motion} sweepMotion={sweep}
            labels={{ safe: "Temiz", checking: "Bakılıyor…", playAnyway: "Yine de", safeVersion: "Güvenli sürüm" }}
            onReport={(r: Report) => $peak = `${r.maxPerSecond}/sn · ${r.safe ? "güvenli" : "riskli"}`}
            onChoice={(c: FlashChoice) => $choice = c}
            onLive={(st: FlashState) => $now = st.perSecond} />} />
      </div>
    }}
    {/* The three callback values, printed so you can see them change. The classes are hooks for the tests. */}
    <p sx={{ color: "muted" }}>Rapor: <span class="lab-peak">{$peak}</span> · seçim: <span class="lab-choice">{$choice}</span> · şimdi: {$now}/sn</p>
  </div>
}
