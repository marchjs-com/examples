import { Video360 } from "march/components/video/video-360"

// Video360Lab: every Video360 prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: src / image, poster, yaw / bind:yaw, pitch / bind:pitch, fov / bind:fov, autoRotate, controls,
// compass, keyboard, gyro, autoplay, muted, loop, onViewChange, labels, motion and class.
export function Video360Lab() {
  let $view = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main" style={{ aspectRatio: "16 / 9" }}>
      {/* onViewChange: every view change; labels: every text, compass(yaw) a function. pitch: start looking up 10°. */}
      <Video360 image="/media/cover-2.jpg" pitch={10} autoRotate={0} onViewChange={(v) => { $view = `${Math.round(v.yaw)}° / ${Math.round(v.fov)}°` }}
        labels={{ viewer: "Panorama", reset: "Başa dön", compass: (y) => `${Math.round(y)} derece` }} />
    </div>
    <span class="lab-view" sx={{ text: "sm", color: "muted" }}>{() => $view}</span>
    <div class="lab-bare" style={{ aspectRatio: "16 / 9" }}>
      {/* every part off: no buttons, no compass, no keys, no device motion, no smoothing */}
      <Video360 image="/media/cover-3.jpg" controls={false} compass={false} keyboard={false} gyro={false} motion={false} class="my-360" />
    </div>
  </div>
}
