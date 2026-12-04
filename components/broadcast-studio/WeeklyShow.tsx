import { BroadcastStudio } from "march/capture"
import { videoFx } from "march/vfx"
import { chromaKey } from "march/vfx/filters/chroma-key"
import { slide } from "march/vfx/transitions/slide"
import { demoScene } from "march/vfx/demo"

// WeeklyShow: a weekly talk show with a host and a guest, a slide deck, a virtual set and a lower third. "Go live"
// hands the program stream to your own server hook (RTMP or WebRTC is your server's job), with the destinations
// that are switched on in the Output tab.
// Real-life use: company all-hands, school broadcasts, a creator's weekly stream.
export function WeeklyShow() {
  let $status = "off air"
  // the virtual set's background: a drawn city (any image, canvas or video works)
  const backdrop = document.createElement("canvas")
  demoScene(backdrop, { scene: "city", width: 960, height: 540 })
  // keyer: the chroma key removes the green screen and shows the input named "set" behind the host
  return <div sx={{ flex: "col", gap: 2 }}>
    <BroadcastStudio demo title="The Weekly"
      sources={[{ id: "host", name: "Ada", kind: "camera", input: "demo" }, { id: "guest", name: "Mert", kind: "camera", input: "demo" }, { id: "deck", name: "Slides", kind: "screen", input: "demo" }]}
      videoFx={videoFx} keyer={chromaKey({ bg: "input", background: "set" })} set={backdrop}
      transitions={[{ id: "slide", label: "Slide", transition: slide({ direction: "left" }) }]}
      lowerThird={{ name: "Ada Lovelace", title: "Host" }} ticker="Questions? Write them in the chat" logo="WEEKLY"
      destinations={[{ id: "site", name: "Our site", url: "rtmp://stream.example/live" }, { id: "social", name: "Social page", on: false }]}
      onGoLive={(stream, to) => { $status = `live on ${to.map((d) => d.name).join(", ")}`; return () => { $status = "off air" } }} />
    <span sx={{ text: "sm", color: "muted" }}>{() => $status}</span>
  </div>
}
