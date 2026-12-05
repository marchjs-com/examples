// DeviceCompassLab: the full-featured DeviceCompass example; it uses every prop at least once.
//
// Props shown here: source, heading, bearing, tolerance, mode, points, size, color, readout, haptic, onHeading, labels
// (turn, onCourse, hint, start, demo, demoNote), motion and class. The helper turnTo is used too.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// DeviceCompassLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
// The first compass takes our own heading (buttons), the second is the drawn stand-in, the third asks for the real
// sensors and falls back to the stand-in where there are none.
import { DeviceCompass, turnTo } from "march/device"
import { Button, Toggle } from "march/ui"

export function DeviceCompassLab() {
  // Our own heading and target, the last heading onHeading reported, and a switch for the motion prop.
  let $heading = 0
  let $bearing: number | null = 90
  let $seen = 0
  let $still = false
  // labels.turn: (degrees rounded to 5, side) → the guide line.
  const turnText = (deg: number, side: "left" | "right") => `${deg}° ${side === "right" ? "sağa" : "sola"} dön`

  return <div class="lab-dcompass" sx={{ flex: "col", gap: 4 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Button size="sm" on:click={() => { $heading = 0 }}>Kuzeye bak</Button>
      <Button size="sm" on:click={() => { $heading = 88 }}>Doğuya bak</Button>
      <Button size="sm" on:click={() => { $heading = 225 }}>Güneybatıya bak</Button>
      <Button size="sm" on:click={() => { $bearing = $bearing == null ? 90 : null }}>{() => ($bearing == null ? "Hedef koy" : "Hedefi kaldır")}</Button>
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <p class="lab-log" sx={{ text: "sm", color: "muted" }}>
      {() => `Yön: ${Math.round($seen)}° · en kısa dönüş: ${$bearing == null ? "—" : `${Math.round(turnTo($seen, $bearing))}°`}`}
    </p>
    <div sx={{ flex: ["row", "wrap"], gap: 4 }}>
      {/* 1. Our own heading (no source):
          - heading: degrees from north, clockwise; bearing: a target (null: none), marked on the dial with a guide line.
          - tolerance: degrees that count as on course; haptic={false}: no buzz when you come on course.
          - mode="rose": the rose turns under a fixed line; points={4}: only N, E, S, W; size: px.
          - color: a colour token; readout={false}: no rolling "045° NE" under the dial.
          - onHeading(heading): called as the heading changes (our log above).
          - labels.turn / labels.onCourse: the guide line; motion: false / "none" stops the spring and the drift.
          - class: our class on the root (the tests use it). */}
      <DeviceCompass class="lab-own" heading={() => $heading} bearing={() => $bearing} tolerance={5}
        mode="rose" points={4} size={180} color="brand-purple" readout={false} haptic={false}
        onHeading={(h: number) => { $seen = h }} motion={() => ($still ? "none" : true)}
        labels={{ turn: turnText, onCourse: "Rotadasın!" }} />
      {/* 2. source="demo": drag around the dial, or focus it: arrows 2° (Shift 10°), Page Up / Down 45°, Home north.
          mode="needle" turns the needle instead of the rose. labels.hint: the line under it. */}
      <DeviceCompass class="lab-demo" source="demo" mode="needle" points={8} size={180} bearing={45}
        motion={() => ($still ? false : true)} labels={{ hint: "Deneme: kadranı sürükleyin ya da ok tuşlarını kullanın." }} />
      {/* 3. source="device": the motion sensors. A panel shows labels.start (start them; iOS needs a tap) and
          labels.demo (switch to the stand-in); a page or browser without sensors says why in words.
          labels.demoNote belongs to the same shared sensor texts. */}
      <DeviceCompass class="lab-device" source="device" size={180}
        labels={{ start: "Algılayıcıları başlat", demo: "Denemeye geç", demoNote: "Deneme modu", hint: "Deneme: sürükleyerek döndürün." }} />
    </div>
  </div>
}
