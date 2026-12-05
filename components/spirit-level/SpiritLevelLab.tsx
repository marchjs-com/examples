// SpiritLevelLab: the full-featured SpiritLevel example; it uses every prop at least once.
//
// Props shown here: variant, source, roll, pitch, tolerance, range, readout, haptic, color, onLevel, labels (reading,
// level, hint, start, demo, demoNote), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SpiritLevelLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
// The first two levels take our own angles, the third is the drawn stand-in, the fourth asks for the real sensors (and
// falls back to the stand-in where there are none), so the page works on a laptop too.
import { SpiritLevel } from "march/device"
import { Button, Toggle } from "march/ui"

export function SpiritLevelLab() {
  // Our own angles for the first two levels, a log of onLevel, and a switch for the motion prop.
  let $roll = 0
  let $pitch = 0
  let $log = "—"
  let $still = false
  const step = (r: number, p: number) => { $roll = Math.max(-12, Math.min(12, $roll + r)); $pitch = Math.max(-12, Math.min(12, $pitch + p)) }

  return <div class="lab-spirit" sx={{ flex: "col", gap: 4 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Button size="sm" on:click={() => step(2, 0)}>Sağı indir</Button>
      <Button size="sm" on:click={() => step(-2, 0)}>Solu indir</Button>
      <Button size="sm" on:click={() => step(0, 2)}>Üstü indir</Button>
      <Button size="sm" on:click={() => { $roll = 0; $pitch = 0 }}>Düzle</Button>
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <p class="lab-log" sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => `Son: ${$log}`}</p>
    <div sx={{ cols: 2, gap: 4 }}>
      {/* 1. Our own values (no source):
          - roll / pitch: degrees (+ roll: the right side is lower; + pitch: the top edge is lower).
          - tolerance: degrees that count as level; range: the degrees at the edge of the vial.
          - readout: the degrees under it ("Dümdüz" when level, our labels.level).
          - haptic={false}: no buzz when it becomes level (default true; silent where there is no vibration).
          - color: the colour token when level; onLevel: true when it becomes level, false when it leaves it.
          - labels.reading: the spoken reading (screen readers), labels.level: the word for level.
          - motion: false / "none" stops the glide, the glow and the stand-in's sway (reduced motion does the same).
          - class: our class on the root (the tests use it). */}
      <SpiritLevel class="lab-own" variant="bubble" roll={() => $roll} pitch={() => $pitch} tolerance={1} range={12}
        readout={true} haptic={false} color="brand-blue" motion={() => ($still ? "none" : true)}
        onLevel={(level: boolean) => { $log = level ? "düz" : "eğik" }}
        labels={{
          level: "Dümdüz",
          reading: (r: number, p: number, level: boolean) => (level ? "Terazi dümdüz" : `Yana ${r.toFixed(1)}°, öne ${p.toFixed(1)}° eğik`),
        }} />
      {/* 2. variant="bar": a tube for a phone on its edge; only roll counts. readout={false} hides the degrees. */}
      <SpiritLevel class="lab-bar" variant="bar" roll={() => $roll} readout={false} color="brand-green" motion={() => ($still ? false : true)} />
      {/* 3. source="demo": the drawn stand-in. Drag it, or focus it and use the arrow keys (Shift: bigger steps);
          Home levels it. Until it is touched it sways slowly (still with motion off). labels.hint: the line under it. */}
      <SpiritLevel class="lab-demo" source="demo" range={10} motion={() => ($still ? "none" : true)}
        labels={{ hint: "Deneme: sürükleyin ya da ok tuşlarıyla eğin; Home düzler." }} />
      {/* 4. source="device": the motion sensors. Until they run, a panel shows labels.start (start them; iOS needs a tap)
          and labels.demo (switch to the stand-in). A page or browser without sensors shows the reason in words.
          labels.demoNote is part of the shared sensor texts; set it with the others. */}
      <SpiritLevel class="lab-device" source="device"
        labels={{ start: "Algılayıcıları başlat", demo: "Denemeye geç", demoNote: "Deneme modu", hint: "Deneme: sürükleyerek eğin." }} />
    </div>
  </div>
}
