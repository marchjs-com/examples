// RobotBuddy: the smallest fun DeviceStatus — a little robot whose mood follows its own battery and signal. Slide the
// battery down and it gets sleepy; switch it offline and it feels lonely. The status bar above it is a DeviceStatus fed
// with our own values instead of the real device.
//
// What it shows:
// - battery={{ level, charging }}: your own battery (0–1) instead of navigator.getBattery(). The gauge springs to it
//   and takes the low / critical colours by itself.
// - network={{ type, effectiveType }} + online: your own connection; the signal bars follow (Wi-Fi 4, 4G 3, 3G 2,
//   2G 1, offline 0 with a slash).
// - signalBars(network, online): the same bar count as a number, for your own logic (here: the robot's mood).
// When to use it: a demo, a game, a device you control from a native shell or another machine.
import { DeviceStatus, signalBars } from "march/device"
import { Button, Slider, Toggle, Segmented } from "march/ui"

export function RobotBuddy() {
  // The robot's own "hardware": battery level (0–100 for the slider), charging, connection and online.
  let $level = 80
  let $charging = false
  let $net = "wifi"
  let $online = true

  // One network object from the Segmented choice. effectiveType decides the bars on mobile data.
  const network = () => ($net === "wifi" ? { type: "wifi", effectiveType: "4g" } : { type: "cellular", effectiveType: $net })
  // The mood: a plain function of the same values DeviceStatus shows (signalBars gives 0–4 like the drawn bars).
  const mood = () => {
    if (!$online) return { face: "🥺", text: "Kimse yok mu? İnternet gitti." }
    if ($charging) return { face: "😋", text: "Mmm, elektrik! Şarj oluyorum." }
    if ($level < 15) return { face: "😴", text: "Pilim bitiyor… beni şarja tak." }
    if (signalBars(network(), $online) <= 1) return { face: "🐢", text: "Sinyal çok zayıf, yavaş düşünüyorum." }
    return { face: "🤖", text: "Her şey yolunda, oynayalım!" }
  }

  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "26rem" }}>
    {/* The robot's "screen": DeviceStatus in its default pill variant on top, the face under it. */}
    <div sx={{ p: 4, gap: 3, radius: 3, flex: "col" }} style={{ alignItems: "center", background: "var(--m-surface-2)" }}>
      <DeviceStatus battery={() => ({ level: $level / 100, charging: $charging })} network={network} online={() => $online} />
      {/* The face is decoration with a text next to it, so the emoji gets role="img" and a name. */}
      <span role="img" aria-label="Robot" style={{ fontSize: "4rem", lineHeight: "1" }}>{() => mood().face}</span>
      <p sx={{ text: "sm" }} aria-live="polite">{() => mood().text}</p>
    </div>
    {/* The controls write our signals; DeviceStatus reads them through the functions above and updates live. */}
    <Slider aria-label="Pil" min={0} max={100} step={1} bind:value={$level} format={(v: number) => `%${v}`} />
    <Segmented aria-label="Bağlantı" bind:value={$net}
      options={[{ value: "wifi", label: "Wi-Fi" }, { value: "4g", label: "4G" }, { value: "3g", label: "3G" }, { value: "2g", label: "2G" }]} />
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "center" }}>
      <Toggle label="Şarjda" bind:value={$charging} />
      <Toggle label="Çevrimiçi" bind:value={$online} />
      <Button size="sm" variant="ghost" on:click={() => { $level = 80; $charging = false; $net = "wifi"; $online = true }}>Baştan</Button>
    </div>
  </div>
}
