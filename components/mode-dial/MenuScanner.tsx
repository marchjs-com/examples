import { ModeDial } from "march/capture"

// MenuScanner: a restaurant app's scanner switches between scanning the table's QR code, the menu page and the bill.
// The dial is the same control a camera uses; each mode changes what the screen below says.
// Real-life use: scanner apps, document apps, any "few modes, one at a time" picker on a dark screen.
export function MenuScanner() {
  let $mode = "qr"
  const hints: Record<string, string> = { qr: "Point at the table's code", menu: "Fit the menu page in the frame", bill: "Photograph the bill" }
  return <div style={{ background: "#0b0d12", color: "#fff", padding: "1rem", borderRadius: "1rem" }}>
    <p style={{ textAlign: "center", minHeight: "1.5rem" }}>{() => hints[$mode]}</p>
    <ModeDial value={() => $mode} onChange={(m) => { $mode = m }} label="Scan mode" dot={false}
      options={[{ value: "qr", label: "Table" }, { value: "menu", label: "Menu" }, { value: "bill", label: "Bill" }]} />
  </div>
}
