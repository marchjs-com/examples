// ShelfInstall: a real step in a furniture assembly app — "lay your phone on the shelf and level it before you drill".
// The level reads the phone's motion sensors; on a laptop, or where the page does not allow the sensors, it says why in
// words and offers a demo you tilt by dragging.
//
// What it shows:
// - source="device": the motion sensors (deviceTilt from march/capture). iOS asks for permission from a tap, so the
//   component shows a "Use motion sensors" button by itself; a refused permission or a browser without sensors shows
//   the reason and a "Use the demo" button. Nothing throws.
// - variant="bubble" (the default): the round bullseye for a phone lying flat; the bubble runs to the high side.
// - onLevel: our step list ticks "Level" off and unlocks "Drill" while the phone is level.
// - labels.start / labels.demo: the panel's buttons in our own words.
// When to use it: hanging shelves, frames, washing machines, tripods; anything a phone can lie on.
import { SpiritLevel } from "march/device"
import { Button, Card } from "march/ui"

export function ShelfInstall() {
  // Whether the phone is level right now (from onLevel), and whether this step is done.
  let $level = false
  let $done = false
  return <div style={{ maxWidth: "28rem" }}>
    <Card title="Adım 4 / 7: Rafı terazile">
      <div sx={{ flex: "col", gap: 3 }}>
        <p sx={{ text: "sm", color: "muted" }}>
          Telefonunuzu ekranı yukarı bakacak şekilde rafın üstüne koyun. Kabarcık ortaya gelene kadar vidaları ayarlayın.
        </p>
        {/* A shelf needs ±0.5° at most; range 8 makes small tilts easy to see. */}
        <SpiritLevel source="device" tolerance={0.5} range={8}
          labels={{ start: "Telefonun algılayıcılarını aç", demo: "Telefonum yok, denemeyi göster" }}
          onLevel={(level: boolean) => { $level = level }} />
        {/* The step list follows onLevel; colour is never the only sign, the words change too. */}
        <ul sx={{ text: "sm" }}>
          <li>✔ Dübeller takıldı</li>
          <li>{() => ($level ? "✔ Raf düz" : "○ Raf düz değil")}</li>
          <li>{() => ($done ? "✔ Vidalar sıkıldı" : "○ Vidaları sık")}</li>
        </ul>
        {/* The next action is disabled until the shelf is level. */}
        <Button variant="primary" icon="lucide:drill" disabled={() => !$level} on:click={() => { $done = true }}>Vidaları sıktım</Button>
      </div>
    </Card>
  </div>
}
