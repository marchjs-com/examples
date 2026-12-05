// AgeGateLab: the full-featured AgeGate example; it uses every prop at least once.
//
// Props shown here: minAge, mode, now, remember, rememberFor, storageKey, keepBirthDate, onPass, onBlock, onExit,
// retry, locale, title, blockedContent, children, labels, icons, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// AgeGateLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { AgeGate } from "march/account"
import { Button } from "march/ui"
import { storage } from "march/managers/storage"
import { lock } from "march/icons"

// A fixed clock: the age is computed against it, so 15.06.2008 is exactly 18 here, whatever day the tests run.
const NOW = new Date(2026, 5, 15, 12, 0)
const KEY = "age-gate-lab"

export function AgeGateLab() {
  // The Lab's state: the mode (buttons switch it), a round counter that rebuilds the gate, and what the hooks got.
  let $mode: "fields" | "picker" | "confirm" = "fields"
  let $round = 0
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "32rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $mode = "fields" }}>Alanlar</Button>
      <Button size="sm" on:click={() => { $mode = "picker" }}>Takvim</Button>
      <Button size="sm" on:click={() => { $mode = "confirm" }}>Evet / hayır</Button>
      {/* "Forget": removes the remembered pass (the same key as storageKey, in the session area) and rebuilds. */}
      <Button size="sm" on:click={() => { storage().session.removeSync(KEY); $round++ }}>Unut</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son istek: ${$log}`}</p>
    {/* The props, group by group:
        - class: our own class (the tests find the gate by it).
        - minAge: the limit. mode: "fields" (day · month · year), "picker" (a DatePicker) or "confirm" (yes / no).
        - now: the clock (NOW above). locale: the field order ("tr": day month year) and the calendar's language.
        - remember / rememberFor / storageKey: keep a pass in the session (this tab) for 1 hour under our own key.
        - keepBirthDate: hand the date to onPass (and store it with the pass). Leave it off unless you must keep it.
        - onPass / onBlock / onExit: the hooks. retry: "I entered it wrong" on the blocked card.
        - title: own heading content. blockedContent: own blocked title and message (the exit buttons stay).
        - children: the content behind the gate.
        - labels: every text; texts with the age in them are functions.
        - icons: gate (the check) and blocked; false hides one.
        - motion: "rise" (default), "fade", "none" / false, or (el, state) => playback. */}
    {() => {
      void $round
      return <AgeGate class="lab-age" minAge={18} mode={$mode} now={() => NOW} locale="tr"
        remember="session" rememberFor="1h" storageKey={KEY} keepBirthDate
        onPass={(r) => { $log = `geçti · ${r.age ?? "?"} · ${r.birthDate ?? "-"}` }}
        onBlock={(r) => { $log = `engel · ${r.age ?? "?"}` }}
        onExit={() => { $log = "çıkış" }}
        retry
        title={<span>Yaş kontrolü <small>(18+)</small></span>}
        blockedContent={<p>Bu sayfa yalnız yetişkinler için. Seni başka bir sayfaya alalım.</p>}
        labels={{ submit: "Doğrula", yes: "Evet, 18 yaşından büyüğüm", no: "Hayır", exit: "Çık", retry: "Tekrar dene", question: (n: number) => `${n} yaşında ya da büyük müsün?` }}
        icons={{ gate: lock, blocked: false }}
        motion="fade">
        <p class="lab-secret" sx={{ p: 4 }}>Gizli içerik: yetişkinlere özel tadım menüsü.</p>
      </AgeGate>
    }}
  </div>
}
