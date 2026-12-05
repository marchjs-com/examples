// TermsAcceptLab: the full-featured TermsAccept example; between its two panels it uses every prop at least once.
//
// Props shown here: title, sections, children, version, updated, mode, requireScroll, accepted, onAccept, onChange,
// onDecline, onPrint, onDownload, height, now, labels, icons, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// TermsAcceptLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { TermsAccept } from "march/account"
import { Button } from "march/ui"
import { arrowDown, sparkles } from "march/icons"

// A fixed clock: the "Accepted on …" date reads it, so the example and its tests never depend on today.
const NOW = new Date(2026, 5, 15, 12, 0)

const SECTIONS = Array.from({ length: 8 }, (_, i) => ({
  title: `${i + 1}. Madde`,
  body: "Bu madde, örnek koşulların bir parçasıdır. Metin, kaydırma kutusunun dolması ve okuma çizgisinin ilerlemesi için yeterince uzundur.",
}))

export function TermsAcceptLab() {
  // The Lab's state: whether reading to the end is required (a button flips it) and what the hooks got.
  let $strict = true
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "40rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $strict = !$strict }}>{() => ($strict ? "Okuma zorunlu" : "Okuma serbest")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son istek: ${$log}`}</p>
    {/* Panel 1, button mode. The props, group by group:
        - class: our own class (the tests find the panel by it).
        - title / version / updated: the heading and the line under it ("Sürüm 4 · Güncelleme: …").
        - sections: the text as { title, body } (panel 2 uses children instead).
        - requireScroll: Accept stays locked until the end was seen (here a signal the button above flips).
        - onAccept(version) / onDecline / onPrint / onDownload: the hooks; the last three add their buttons.
        - height: the box height. now: the clock (NOW above).
        - labels: every text; texts with a version or a date are functions.
        - icons: toEnd (the hint button), accepted (the note), print, download; false hides one.
        - motion: the unlock and the accepted note: "rise" (default), "fade", "none" / false (also makes "Scroll to
          the end" jump instead of glide), or (el, state) => playback. "none" here keeps the tests instant. */}
    <TermsAccept class="lab-terms" title="Üyelik Sözleşmesi" version="4" updated={new Date(2026, 4, 1)} sections={SECTIONS}
      requireScroll={$strict}
      onAccept={(v) => { $log = `kabul ${v}` }}
      onDecline={() => { $log = "red" }}
      onPrint={() => { $log = "yazdır" }}
      onDownload={() => { $log = "indir" }}
      height="12rem" now={() => NOW}
      labels={{ accept: "Onaylıyorum", decline: "Kabul etmiyorum", print: "Yazdır", download: "PDF indir", toEnd: "Sona git", locked: "Onaylamak için sonuna kadar oku.", accepted: (d: string) => `${d} tarihinde onaylandı` }}
      icons={{ toEnd: arrowDown, accepted: sparkles }}
      motion="none" />
    {/* Panel 2, checkbox mode: the text as children, already accepted (a ticked box), onChange reports unticking. */}
    <TermsAccept class="lab-terms-box" mode="checkbox" accepted
      onAccept={(v) => { $log = `kutu ${v}` }} onChange={(on) => { $log = `kutu: ${on}` }}>
      <p>Pazarlama e-postaları almayı kabul ediyorum. İstediğim an aboneliği bırakabilirim.</p>
    </TermsAccept>
  </div>
}
