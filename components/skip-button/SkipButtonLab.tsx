import { SkipButton } from "march/video"

// SkipButtonLab: every SkipButton prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: player / time, ranges, onSkip, hide, fill, icon, placement, motion, look, labels and class.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  <div style={{ minHeight: "3rem" }}>{props.children}</div>
</div>

export function SkipButtonLab() {
  let $t = 10
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <Row title="time, ranges, onSkip, labels, placement inline">
      <span class="lab-intro"><SkipButton time={() => $t} placement="inline" ranges={[{ start: 0, end: 30, kind: "intro" }]} labels={{ intro: "Açılışı geç" }}
        onSkip={(r) => { $t = r.end; $log = `atlandı: ${r.kind}` }} /></span>
    </Row>
    <Row title="hide (credits never shows), fill false, icon false, look solid, motion false">
      <span class="lab-hidden"><SkipButton time={50} placement="inline" fill={false} icon={false} look="solid" motion={false} hide={["credits"]}
        ranges={[{ start: 40, end: 60, kind: "credits" }]} /></span>
    </Row>
    <Row title="a range of your own text (label on the range), class">
      <span class="lab-custom"><SkipButton time={5} placement="inline" class="my-skip" ranges={[{ start: 0, end: 10, label: "Soğuk açılışı geç" }]} /></span>
    </Row>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => `t=${$t} · ${$log}`}</span>
  </div>
}
