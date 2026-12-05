// SunsetSpot: a real screen of a photography app — "where will the sun set tonight?". Pick the moment, point the
// phone, and the compass guides you to the right direction to set up the tripod.
//
// What it shows:
// - source="device": the compass heading from the phone's motion sensors (iOS's own heading, else the absolute
//   orientation). iOS asks for permission from a tap, so the component shows a "Use motion sensors" button by itself;
//   a laptop, a refused permission or a page that does not allow the sensors says why and offers the demo.
// - bearing: the target (here the sun's azimuth for the chosen moment); a live value, so the Segmented changes it.
// - mode="needle": the needle turns instead of the rose (some people read that more easily); points={8}: N, NE, E…
// - readout: the rolling "238° SW" under the dial.
// When to use it: a direction of prayer, a landmark, a satellite dish, the sun or the wind.
import { DeviceCompass } from "march/device"
import { Card, Segmented } from "march/ui"

// The sun's azimuth for Istanbul on a summer evening and morning (degrees from north). A real app computes it from
// the date and the location; fixed numbers keep the example simple.
const MOMENTS: Record<string, { bearing: number; time: string }> = {
  sunset: { bearing: 302, time: "20:39" },
  golden: { bearing: 290, time: "19:55" },
  sunrise: { bearing: 58, time: "05:33" },
}

export function SunsetSpot() {
  let $moment = "sunset"
  return <div style={{ maxWidth: "26rem" }}>
    <Card title="Galata Köprüsü · fotoğraf noktası">
      <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "center" }}>
        <Segmented aria-label="An" bind:value={$moment}
          options={[{ value: "sunrise", label: "Gün doğumu" }, { value: "golden", label: "Altın saat" }, { value: "sunset", label: "Gün batımı" }]} />
        <p sx={{ text: "sm", color: "muted" }}>{() => `Saat ${MOMENTS[$moment].time}, güneş ${MOMENTS[$moment].bearing}° yönünde.`}</p>
        {/* The real compass. labels.start / labels.demo: the sensor panel's buttons in our words. */}
        <DeviceCompass source="device" bearing={() => MOMENTS[$moment].bearing} mode="needle" points={8} readout={true}
          labels={{ start: "Pusulayı aç", demo: "Telefonsuz dene", onCourse: "Tripodu buraya kurun" }} />
      </div>
    </Card>
  </div>
}
