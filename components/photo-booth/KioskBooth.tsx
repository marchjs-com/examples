import { PhotoBooth } from "march/capture"

// KioskBooth: a booth for a fair stand on a tablet. Big touch targets (kiosk), a polaroid print with the brand frame,
// pose prompts during the countdown, and it resets itself 30 seconds after the last session so the next visitor
// starts fresh. onDone hands the print and every single shot to your upload.
// Real-life use: trade-fair stands, weddings, store openings.
export function KioskBooth() {
  let $sessions = 0
  return <div sx={{ flex: "col", gap: 2 }}>
    <PhotoBooth source="demo" kiosk resetAfter={30} shots={1} layout="polaroid" frame="hadi" countdown={5}
      prompts={["Big smile!", "Now a silly face!"]} develop="print" onDone={() => { $sessions++ }} />
    <span sx={{ text: "sm", color: "muted" }}>{() => `${$sessions} visitors today`}</span>
  </div>
}
