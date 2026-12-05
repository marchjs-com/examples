// ThrowLesson: a physics lesson page. A ball is thrown straight up from a balcony; the plot draws its height over time
// while the students move two sliders (the start height and the throw speed) and read the peak and the landing time.
//
// What it shows:
// - `functions` with a label: the chart's tooltip and data table say "Yükseklik (m)" instead of the raw formula.
// - `params` names the sliders ("Başlangıç yüksekliği", "Atış hızı") and gives them physical ranges and steps.
// - `onParams(values)` fires on every slider move; our page computes its own figures from the same values (peak height
//   = h + v² / 2g, landing time from the quadratic formula), so the text under the chart always matches the curve.
// - `domain` = 0…7 s and `range` = 0…65 m: time never runs backwards and the ground is the bottom of the chart, so the
//   axes stay still while the curve changes. `axes={false}` drops the x = 0 / y = 0 lines (the frame is enough here).
// - `editable` stays on (the default) so the sliders show, but the formula itself is the lesson's: students can still
//   type their own if the teacher asks (the formula list sits beside the chart).
// - Keyboard: every slider takes the arrow keys; the chart's points are reachable with the keyboard too, and a data
//   table is there for screen readers (LineChart does this by itself).
// When to use it: lessons, worksheets, any "what if" page where a formula meets two or three knobs.
import { FunctionPlot } from "march/calc"
import { Card, Badge } from "march/ui"

// g in m/s², rounded the way school books do.
const G = 9.8

export function ThrowLesson() {
  // The slider values, kept in our own signals through onParams (the starting values match `params` below).
  let $h = 10
  let $v = 15
  // Peak: where the speed is zero (t = v / g). Landing: the positive root of h + v t − g t² / 2 = 0.
  const peak = () => $h + ($v * $v) / (2 * G)
  const landing = () => ($v + Math.sqrt($v * $v + 2 * G * $h)) / G
  return <div style={{ maxWidth: "48rem" }}>
    <Card title="Ders 4 · Yukarı atış" subtitle="Balkondan yukarı atılan topun yüksekliği">
      <div sx={{ flex: "col", gap: 3 }}>
        <p sx={{ text: "sm", color: "muted" }}>
          Kaydırıcılarla başlangıç yüksekliğini ve atış hızını değiştir; tepe noktası ve yere iniş süresi aşağıda.
        </p>
        {/* x is the time in seconds; h and v are parameters, so they become the two sliders. */}
        <FunctionPlot
          functions={[{ expr: "h + v x - 4.9 x^2", label: "Yükseklik (m)", color: "brand-blue" }]}
          params={[
            { name: "h", min: 0, max: 30, step: 1, value: 10, label: "Başlangıç yüksekliği (m)" },
            { name: "v", min: 0, max: 25, step: 0.5, value: 15, label: "Atış hızı (m/s)" },
          ]}
          onParams={(values: Record<string, number>) => { $h = values.h ?? $h; $v = values.v ?? $v }}
          domain={[0, 7]} range={[0, 65]} axes={false} height={280}
          labels={{ title: "Topun yüksekliği", zoomIn: "Yakınlaştır", zoomOut: "Uzaklaştır", reset: "Görünümü sıfırla" }} />
        {/* Our own figures, from the same values the curve uses; toFixed keeps them short. */}
        <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
          <Badge tone="info">{() => `Tepe: ${peak().toFixed(1)} m`}</Badge>
          <Badge tone="success">{() => `Yere iniş: ${landing().toFixed(2)} s`}</Badge>
        </div>
      </div>
    </Card>
  </div>
}
