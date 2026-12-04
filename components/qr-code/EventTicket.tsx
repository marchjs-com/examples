// EventTicket: the real-life QrCode example.
//
// What it shows: a concert ticket. The QR code carries the ticket id with a logo in the middle; "Yeni bilet" issues
// another ticket so you can watch the code change. A badge shows what the encoder chose (version and error
// correction), read from onCode.
// When to use this pattern: tickets, boarding passes, check-in codes, loyalty cards: a code that identifies one record.
//
// Why the logo works: a logo hides the middle of the code. QrCode then raises the error correction to H (30 % of the
// code may be missing) and leaves the modules under the logo out, so it still scans. Keep logoSize at 0.3 or less.
//
// Animation: each new ticket reveals in a wave; the logo pops last. All on the motion engine (reduced motion: instant).
// Accessibility: `label` names the code ("Bilet TCK-..."), the caption is a real figcaption under it.
import { QrCode, Card, Button, Badge } from "march/ui"

// A ticket id that looks real: a prefix and six random characters.
const newId = () => "TCK-" + Math.random().toString(36).slice(2, 8).toUpperCase()

export function EventTicket() {
  let $id = newId()
  // What the encoder picked for the current code (QR version 1-40 and the error correction level).
  let $info = ""
  // A logo is any node; here a small letter in a brand colour. An image address works too (logo="/logo.svg").
  const logo = <span sx={{ text: ["lg", "bold"], color: "brand-pink" }}>M</span>
  return <Card title="Mart Konseri" subtitle="Cumartesi 21:00 · Salon B">
    <div sx={{ flex: ["col", "center"], gap: 2 }}>
      {/* rounded modules + rounded eyes; eyeColor gives the three corner squares their own colour.
          onCode reports the matrix after every new code: we keep its version and level for the badge below. */}
      <QrCode value={`https://hadi.app/t/${$id}`} logo={logo} logoSize={0.24} shape="rounded" eyes="rounded" eyeColor="brand-pink"
        label={`Bilet ${$id}`} caption={$id} onCode={(c) => $info = `Sürüm ${c.version} · Düzeltme ${c.ecc}`} />
      <Badge tone="info">{$info}</Badge>
      <Button variant="secondary" on:click={() => $id = newId()}>Yeni bilet</Button>
    </div>
  </Card>
}
