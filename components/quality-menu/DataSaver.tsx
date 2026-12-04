import { QualityMenu, pickQuality, type QualitySource } from "march/video"
import { Segmented } from "march/ui"

// DataSaver: what "Auto" would pick on different networks. pickQuality(sources, network) is the rule QualityMenu uses;
// here the network is a choice you make, and the menu (with its own `network`) shows the same pick as "Auto (…)".
// Use this pattern to explain or test quality picks, or to pick a source yourself before playing.
const SOURCES: QualitySource[] = [{ src: "a-2160", height: 2160, bitrate: 16 }, { src: "a-1080", height: 1080, bitrate: 6 }, { src: "a-480", height: 480, bitrate: 1.2 }]
const NETS: Record<string, { downlink?: number; saveData?: boolean }> = { fiber: { downlink: 50 }, mobile: { downlink: 5 }, train: { downlink: 1 }, saver: { saveData: true } }

export function DataSaver() {
  let $net = "mobile"
  let $chosen = "—"
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <Segmented bind:value={$net} options={[{ value: "fiber", label: "Fiber" }, { value: "mobile", label: "Mobil" }, { value: "train", label: "Trende" }, { value: "saver", label: "Veri tasarrufu" }]} />
    <span>{() => `Otomatik seçim: ${SOURCES[pickQuality(SOURCES, NETS[$net])]!.height}p`}</span>
    {/* network: a function giving { downlink, saveData, effectiveType } (default: the device manager's reading).
        inverse={false}: a normal button, not over a video. */}
    <QualityMenu sources={SOURCES} network={() => NETS[$net]} inverse={false} onChange={(v, s) => { $chosen = `${v === "auto" ? "otomatik" : "elle"}: ${s.height}p` }} />
    <span sx={{ text: "sm", color: "muted" }}>{() => `Menüden seçilen: ${$chosen}`}</span>
  </div>
}
