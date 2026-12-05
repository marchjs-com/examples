// VideoCallCheck: a real "before you join" screen of a video call app. It shows this device's real battery and
// connection with DeviceStatus (no props: the device manager reads navigator.getBattery and navigator.connection) and
// picks a video quality from the same connection, so people understand why the picture may start in low quality.
//
// What it shows:
// - <DeviceStatus variant="detail" />: the pill on top plus a list with speed (Mbit/s), latency (ms) and data saver.
// - The values come from the device manager; your own code reads the same manager (`device().network()`), so the
//   status and the decision never disagree.
// - Where the browser does not tell (Safari and Firefox share neither the battery nor the connection type), the
//   status says "unknown" instead of guessing; our quality advice falls back to "Otomatik" the same way.
// When to use it: a pre-join or pre-upload check, a field app's header, a kiosk's corner.
import { DeviceStatus } from "march/device"
import { device } from "march/managers/device"
import { Button, Card, Badge } from "march/ui"

export function VideoCallCheck() {
  // The device manager's live values: reading them inside a function keeps the advice up to date.
  const d = device()
  type Advice = { label: string; tone: "warn" | "success" | "info" | "neutral" }
  const quality = (): Advice => {
    const n = d.network()
    if (n.saveData) return { label: "Düşük (veri tasarrufu açık)", tone: "warn" }
    if (n.effectiveType === "4g" || n.type === "wifi" || n.type === "ethernet") return { label: "HD 720p", tone: "success" }
    if (n.effectiveType === "3g") return { label: "Standart 360p", tone: "info" }
    if (n.effectiveType === "2g" || n.effectiveType === "slow-2g") return { label: "Yalnız ses", tone: "warn" }
    return { label: "Otomatik", tone: "neutral" }
  }
  // A low battery warning from the same manager; null means the browser does not tell, so we say nothing.
  const lowBattery = () => { const b = d.battery(); return b != null && !b.charging && b.level < 0.2 }

  let $joined = false
  return <div style={{ maxWidth: "30rem" }}><Card title="Haftalık ekip toplantısı">
    <div sx={{ flex: "col", gap: 3 }}>
      <p sx={{ text: "sm", color: "muted" }}>Katılmadan önce cihazınızın durumu:</p>
      {/* The real device: no battery / network / online props. */}
      <DeviceStatus variant="detail" />
      <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
        <span sx={{ text: "sm" }}>Önerilen görüntü kalitesi:</span>
        {() => { const q = quality(); return <Badge tone={q.tone}>{q.label}</Badge> }}
      </div>
      {() => (lowBattery() ? <p sx={{ text: "sm", color: "danger" }}>Piliniz azaldı: toplantı uzun sürerse şarja takın.</p> : null)}
      <div sx={{ flex: "row", gap: 2 }}>
        <Button variant="primary" icon="lucide:video" on:click={() => { $joined = true }}>Toplantıya katıl</Button>
        <Button variant="ghost" icon="lucide:mic">Yalnız sesle katıl</Button>
      </div>
      <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => ($joined ? "Bağlanılıyor…" : "")}</p>
    </div>
  </Card></div>
}
