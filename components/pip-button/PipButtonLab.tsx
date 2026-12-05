// PipButtonLab: the full-featured PipButton example; it uses every prop at least once.
//
// Props shown here: video (a function of a signal; also a video that forbids PiP and no video at all), labels (enter,
// exit, unsupported), icon, unsupported ("disable" and "hide"), onChange, variant and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// PipButtonLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Helpers without the button: canPip(video), inPip(video) and togglePip(video). The Lab prints canPip's answer.
import { onCleanup } from "march"
import { PipButton, canPip } from "march/device"
import { Badge } from "march/ui"

export function PipButtonLab() {
  let $video: HTMLVideoElement | null = null
  let $blocked: HTMLVideoElement | null = null
  let $log = "—"
  // A video without a file: a canvas that changes colour, played through captureStream().
  const canvas = document.createElement("canvas")
  canvas.width = 160
  canvas.height = 90
  const ctx = canvas.getContext("2d")
  const draw = () => {
    if (ctx) { ctx.fillStyle = `hsl(${(Date.now() / 20) % 360} 70% 55%)`; ctx.fillRect(0, 0, 160, 90) }
    raf = requestAnimationFrame(draw)
  }
  let raf = requestAnimationFrame(draw)
  onCleanup(() => cancelAnimationFrame(raf))
  return <div class="lab-pip" sx={{ flex: "col", gap: 3 }}>
    {/* 1. A playing video and a button with every option:
        - video: the element as a function, so the button picks it up once `ref` has filled the signal.
        - labels.enter / labels.exit: the name in each state; labels.unsupported: the name where it cannot work.
        - icon: our own icon (otherwise a drawn PiP glyph that changes while the video floats).
        - onChange(inside): the video entered (true) or left (false) picture in picture.
        - variant: the IconButton look; class: our class on the button. */}
    <div class="lab-pip-main" sx={{ flex: "row", gap: 3 }} style={{ alignItems: "center" }}>
      <video ref={(el: HTMLVideoElement) => { el.srcObject = canvas.captureStream?.(30) ?? null; el.muted = true; void el.play().catch(() => {}); $video = el }}
        muted playsinline aria-label="Renk değiştiren video" style={{ width: "10rem", borderRadius: "0.5rem" }} />
      <PipButton video={() => $video} class="lab-mine" variant="primary" icon="lucide:picture-in-picture"
        labels={{ enter: "Yüzen pencerede oynat", exit: "Sayfaya döndür", unsupported: "Resim içinde resim yok" }}
        onChange={(inside: boolean) => { $log = inside ? "yüzüyor" : "sayfada" }} />
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Badge class="lab-log">{() => `Durum: ${$log}`}</Badge>
      <Badge>{() => `canPip: ${canPip($video)}`}</Badge>
    </div>
    {/* 2. A video that says disablePictureInPicture (set in ref): the button is disabled and its name says why.
        unsupported="disable" is the default, written out here. */}
    <div class="lab-pip-blocked" sx={{ flex: "row", gap: 3 }} style={{ alignItems: "center" }}>
      <video ref={(el: HTMLVideoElement) => { el.disablePictureInPicture = true; $blocked = el }} muted playsinline
        aria-label="Resim içinde resme kapalı video" style={{ width: "6rem", height: "3.5rem", background: "var(--m-surface-2)", borderRadius: "0.5rem" }} />
      <PipButton video={() => $blocked} unsupported="disable" labels={{ unsupported: "Bu videoda resim içinde resim kapalı" }} />
    </div>
    {/* 3. No video yet (null) with unsupported="hide": the button is drawn but hidden until a video can float. */}
    <div class="lab-pip-none" sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      <span sx={{ text: "sm", color: "muted" }}>Video yokken gizli düğme:</span>
      <PipButton video={null} unsupported="hide" />
    </div>
  </div>
}
