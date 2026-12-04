import { Camera } from "march/capture"

// ScanTheTicket: a door scanner for an event. The camera opens straight in QR mode; a found code is handed to
// onCode (it is never opened by itself) and its corners are drawn over the picture.
// Real-life use: tickets at a venue, a Wi-Fi code, a table's menu link.
export function ScanTheTicket() {
  let $code = ""
  // source="demo": a drawn stand-in camera so the example runs anywhere; remove it to use the real camera.
  // detectCode: the hook used where the browser has no BarcodeDetector. Here it answers with a fixed ticket after a
  // second; in an app, pass a QR library's reader.
  const reader = () => new Promise<{ text: string }>((done) => setTimeout(() => done({ text: "TICKET-2026-0042" }), 1000))
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ height: "24rem" }}>
      <Camera source="demo" mode="qr" modes={["qr"]} detectCode={reader} onCode={(text) => { $code = text }} filtersBar={false} />
    </div>
    <strong>{() => ($code ? `Welcome! Ticket ${$code}` : "Point the camera at a ticket")}</strong>
  </div>
}
