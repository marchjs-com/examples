// DeviceStatusLab: the full-featured DeviceStatus example; it uses every prop at least once.
//
// Props shown here: show, battery, network, online, variant, labels (wifi, wired, cellular, offline, online, unknown,
// saveData, battery, charging, speed, latency, connection), motion and class. The helper signalBars is used too.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// DeviceStatusLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
// Every value here is ours (no real battery or connection), so the example looks the same on every device.
import { DeviceStatus, signalBars } from "march/device"
import { Button, Segmented, Toggle } from "march/ui"

// Every text of the component, in our own words. Leave one out and the translated default is used.
const LABELS = {
  wifi: "Kablosuz",
  wired: "Kablolu ağ",
  cellular: "Hücresel",
  offline: "Bağlantı yok",
  online: "Bağlı",
  unknown: "Bilinmiyor",
  saveData: "Veri tasarrufu",
  battery: "Pil",
  charging: "Şarjda",
  speed: "İndirme hızı",
  latency: "Gecikme süresi",
  connection: "Ağ",
}

export function DeviceStatusLab() {
  // The Lab's own device: a connection kind, online, a battery that can also be "unknown" (null), data saver.
  let $kind = "4g"
  let $online = true
  let $batteryKnown = true
  let $saveData = false
  let $still = false
  let $variant = "detail"

  // network: Partial<NetworkInfo>. type picks Wi-Fi / wired / cellular; effectiveType the bars on cellular;
  // downlink (Mbit/s) and rtt (ms) are listed by variant="detail"; saveData adds the "data saver" mark.
  const network = () => ({
    type: $kind === "wifi" ? "wifi" : $kind === "ethernet" ? "ethernet" : "cellular",
    effectiveType: $kind === "wifi" || $kind === "ethernet" ? "4g" : $kind,
    downlink: $kind === "3g" ? 1.5 : 12,
    rtt: $kind === "3g" ? 300 : 60,
    saveData: $saveData,
  })
  // battery: { level 0–1, charging } or null (null means "the browser does not tell": a dash and "Bilinmiyor").
  const battery = () => ($batteryKnown ? { level: 0.18, charging: false } : null)

  return <div class="lab-dstat" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Bağlantı türü" bind:value={$kind}
        options={[{ value: "wifi", label: "Wi-Fi" }, { value: "ethernet", label: "Kablo" }, { value: "4g", label: "4G" }, { value: "3g", label: "3G" }]} />
      <Segmented size="sm" aria-label="Görünüm" bind:value={$variant}
        options={[{ value: "detail", label: "Ayrıntılı" }, { value: "pill", label: "Hap" }]} />
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "center" }}>
      <Toggle label="Çevrimiçi" bind:value={$online} />
      <Toggle label="Veri tasarrufu" bind:value={$saveData} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" on:click={() => { $batteryKnown = !$batteryKnown }}>{() => ($batteryKnown ? "Pili bilinmez yap" : "Pili geri getir")}</Button>
    </div>
    {/* The props, group by group:
        - battery / network / online: our own values (functions, so they stay live). Leave them out for the device's.
        - variant: "detail" (a list with speed, latency, data saver, battery, charging) or "pill" (one row).
        - labels: every text; motion: false / "none" stops the battery gauge's spring and the bars' transition.
        - class: our class on the root (the tests use it). */}
    <DeviceStatus class="lab-full" battery={battery} network={network} online={() => $online}
      variant={() => ($variant === "pill" ? "pill" : "detail")} labels={LABELS} motion={() => ($still ? "none" : true)} />
    {/* show: only some parts. A battery-only pill for a corner, a network-only one for an upload page. */}
    <div sx={{ flex: ["row", "wrap"], gap: 4 }}>
      <DeviceStatus class="lab-battery-only" show={["battery"]} battery={battery} labels={LABELS} motion={false} />
      <DeviceStatus class="lab-network-only" show={["network"]} network={network} online={() => $online} labels={LABELS} />
    </div>
    {/* signalBars(network, online): the bar count as a number (0–4), the same rule the drawing uses. */}
    <p class="lab-bars" sx={{ text: "sm", color: "muted" }}>{() => `Çubuk sayısı: ${signalBars(network(), $online)}`}</p>
  </div>
}
