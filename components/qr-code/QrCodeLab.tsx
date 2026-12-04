// QrCodeLab: the full-featured QrCode example; it uses every prop at least once.
//
// Props shown here: value, ecc, size, shape, eyes, color, eyeColor, background, margin, logo, logoSize, caption, label,
// fallback, onError, onCode, motion, reveal, leave, appear and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// QrCodeLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: the first code uses its own reveal timing ({ duration, stagger }) and a "fade" leave; the second turns
// motion off. Both stay on the motion engine, so reduced motion and "Stop all" apply.
import { QrCode, Segmented, Button } from "march/ui"

export function QrCodeLab() {
  let $text = "https://marchjs.com"
  let $shape: "square" | "rounded" | "dot" = "square"
  let $errors = 0
  let $version = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The shape switch changes `shape` live; the code is redrawn with the reveal. */}
    <Segmented size="sm" aria-label="Modül biçimi" bind:value={$shape} options={["square", "rounded", "dot"]} />
    <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
      {/* The first code, every look option:
          - ecc="Q": 25 % error correction. size: 168 px. margin: 4 modules of quiet zone (the standard's value).
          - eyes="rounded", color / eyeColor: theme colours of the modules and of the corner eyes.
          - background="theme": the page's own colours instead of the light paper card.
          - logo + logoSize: a node in a cleared centre, 0.2 of the code.
          - reveal: timing over the default wave; leave: the old code fades; appear: also animate the first draw.
          - onCode: the encoded matrix (we keep its version); label: the accessible name; class: on the root. */}
      <QrCode class="lab-qr" value={$text} ecc="Q" size={168} margin={4} shape={$shape} eyes="rounded" color="brand-blue" eyeColor="brand-orange"
        background="theme" logo={<b>M</b>} logoSize={0.2} caption="marchjs.com" label="March sitesi"
        reveal={{ duration: 500, stagger: 80 }} leave="fade" appear onCode={(c) => $version = c.version} />
      {/* The second code: a text too long for any QR code. fallback draws our own message, onError counts the errors,
          background="none" removes the card and motion={false} turns every animation off. */}
      <QrCode class="lab-long" value={"x".repeat(3000)} background="none" motion={false}
        fallback={(e: Error) => <span class="lab-fb">Çok uzun ({e.name})</span>} onError={() => $errors++} />
    </div>
    <span class="lab-version" sx={{ text: "sm", color: "muted" }}>Sürüm {$version} · hata {$errors}</span>
    <Button size="sm" variant="ghost" class="lab-change" on:click={() => $text = "https://marchjs.com/social/qr-code"}>Bağlantıyı değiştir</Button>
  </div>
}
