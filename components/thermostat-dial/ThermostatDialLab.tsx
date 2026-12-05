// ThermostatDialLab: the full-featured ThermostatDial example; it uses every prop at least once.
//
// Props shown here: value + setValue (through bind:value), mode + setMode (through bind:mode), current, modes, unit,
// min, max, step, size, disabled, onCommit, labels (label, now, warmer, cooler, mode, heat, cool, auto, off, heating,
// cooling, holding, isOff), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ThermostatDialLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ThermostatDial, thermostatAction, type ThermostatMode } from "march/home"
import { Segmented, Toggle, Slider } from "march/ui"

type Unit = "C" | "F"

// °C ↔ °F, rounded to the unit's step, for the unit switch below.
const toF = (c: number) => Math.round(c * 1.8 + 32)
const toC = (f: number) => Math.round(((f - 32) / 1.8) * 2) / 2

export function ThermostatDialLab() {
  // Everything the panel changes, as signals.
  let $target = 21
  let $mode: ThermostatMode = "heat"
  let $unit: Unit = "C"
  let $room = 19
  let $size = 240
  let $locked = false
  let $switch = true
  let $still = false
  let $last = "henüz yok"
  // Switching the unit converts both numbers, so the needles stay on the same real temperature.
  const setUnit = (u: Unit | null) => {
    if (!u || u === $unit) return
    $target = u === "F" ? toF($target) : toC($target)
    $room = u === "F" ? toF($room) : toC($room)
    $unit = u
  }
  return <div class="lab-tdial" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Birim" value={$unit} onChange={setUnit}
        options={[{ value: "C", label: "°C" }, { value: "F", label: "°F" }]} />
      <Toggle label="Kilitli" bind:value={$locked} />
      <Toggle label="Kip seçimi" bind:value={$switch} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
      <div style={{ minWidth: "14rem" }}>
        <Slider aria-label="Oda sıcaklığı" min={5} max={90} step={0.5} bind:value={$room} format={(v: number) => `oda ${v}°`} />
      </div>
      <div style={{ minWidth: "14rem" }}>
        <Slider aria-label="Kadran boyutu" min={180} max={320} step={20} bind:value={$size} format={(v: number) => `${v} px`} />
      </div>
    </div>
    {/* thermostatAction: the same verdict the dial shows, for our own text. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `durum: ${thermostatAction($mode, $target, $room)} · son: ${$last}`}</p>
    {/* The props, group by group:
        - value / bind:value: the target needle. mode / bind:mode: "heat", "cool", "auto" or "off" ("off" also locks
          the dial and the − / + buttons).
        - current: the room now, the short second needle; the arc between it and the target glows while working.
        - modes: the modes offered; [] hides the switch (the "Kip seçimi" toggle).
        - unit / min / max / step: "C" (10–30, half degrees) or "F" (50–86, whole degrees); we pass the same ranges
          explicitly so you can see where to change them.
        - size: the dial's width in px. disabled: nothing can be changed (the "Kilitli" toggle).
        - onCommit({ value, mode }): once per finished change (drag released, key, − / +, mode); send it to the device here.
        - labels: every text; heating / cooling / holding receive the formatted target ("21,5°").
        - motion: false / "none" stops the needle spring; reduced motion does the same by itself.
        - class: our class on the root.
        Keyboard: arrows move one step, Page Up / Down four, Home / End to the ends. */}
    <div style={{ display: "grid", justifyItems: "center" }}>
      <ThermostatDial class="lab-tdial-dial" bind:value={$target} bind:mode={$mode} current={() => $room}
        modes={() => ($switch ? ["heat", "cool", "auto", "off"] : [])} unit={() => $unit}
        min={() => ($unit === "F" ? 50 : 10)} max={() => ($unit === "F" ? 86 : 30)} step={() => ($unit === "F" ? 1 : 0.5)}
        size={() => $size} disabled={() => $locked} motion={() => ($still ? "none" : true)}
        onCommit={(s: { value: number; mode: ThermostatMode }) => { $last = `${s.value}° · ${s.mode}` }}
        labels={{
          label: "Salon termostatı", now: "Oda", warmer: "Daha sıcak", cooler: "Daha serin", mode: "Çalışma kipi",
          heat: "Isıt", cool: "Soğut", auto: "Oto", off: "Kapat",
          heating: (t: string) => `${t} hedefine ısıtılıyor`, cooling: (t: string) => `${t} hedefine soğutuluyor`,
          holding: (t: string) => `${t} korunuyor`, isOff: "Termostat kapalı",
        }} />
    </div>
  </div>
}
