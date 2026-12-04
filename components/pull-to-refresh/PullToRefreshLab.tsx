// PullToRefreshLab: the full-featured PullToRefresh example; it uses every prop at least once.
//
// Props shown here: onRefresh, threshold, disabled, onPhase, labels, variant (the indicator's look: spinner, arrow,
// dots, blob or ring), haptic (a short vibration at the threshold), indicator (your own content: the second area),
// icon, settle, refreshButton, class and the content (children).
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// PullToRefreshLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.

import { PullToRefresh, Button, Segmented } from "march/ui"
import { Icon, arrowDown, arrowUp, hourglass } from "march/icons"

export function PullToRefreshLab() {
  // How many refreshes have finished.
  let $count = 0
  // The phase reported by onPhase (idle, pull, ready, refreshing).
  let $phase = "idle"
  // Whether refreshing is switched off (the disabled prop).
  let $off = false
  // The indicator's look (the variant prop), chosen with the Segmented control above the area.
  let $variant = "spinner"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $off = !$off}>{() => ($off ? "Yenilemeyi aç" : "Yenilemeyi kapat")}</Button>
    </div>
    {/* variant: the indicator's look. The area below is drawn again when it changes (it is read when the area is made). */}
    <Segmented bind:value={$variant} aria-label="Gösterge türü" options={[{ value: "spinner", label: "Dönen" }, { value: "arrow", label: "Ok" }, { value: "dots", label: "Noktalar" }, { value: "blob", label: "Damla" }, { value: "ring", label: "Halka" }]} />
    <p sx={{ text: "sm", color: "muted" }}>{() => `Evre: ${$phase} · yenileme: ${$count} · tür: ${$variant}`}</p>
    {/* Each PullToRefresh is its own scroll area, so each one sits in an element with a height. */}
    <div style={{ height: "200px" }}>
      {/* The first area uses most props:
          - threshold: pull distance in px; settle: ms of the spring back (false snaps); refreshButton: the keyboard
            button.
          - disabled: a function, so the area can be switched off at run time; onPhase: reports the phase.
          - onRefresh: async work (the promise keeps the indicator turning); labels: the announced texts and the button
            text;
            icon: what turns inside the indicator; class: on the area (the tests use it).
          - variant: spinner, arrow (flips at the threshold), dots, blob (an elastic drop) or ring (fills with the pull).
          - haptic: "medium" vibrates (on phones that can) when the pull passes the threshold; false turns it off. */}
      {() => <PullToRefresh class="lab-ptr" threshold={56} settle={180} refreshButton disabled={() => $off}
        variant={$variant as "spinner"} haptic="medium"
        onPhase={(p: string) => $phase = p}
        onRefresh={() => new Promise((ok) => setTimeout(ok, 300)).then(() => { $count++ })}
        labels={{ pull: "Çekmeye devam", release: "Bırakın, yenilensin", refreshing: "Yenileniyor…", refresh: "Şimdi yenile" }}
        icon={hourglass}>
        {Array.from({ length: 12 }, (_, i) => <p sx={{ p: 1 }}>{`Öğe ${i + 1}`}</p>)}
      </PullToRefresh>}
    </div>
    {/* The second area draws its own indicator and has no keyboard button. */}
    <div style={{ height: "120px" }}>
      {/* indicator as a function draws your own content for every phase (an arrow that flips when the pull is ready).
          refreshButton={false}: give keyboard users another way to refresh when you hide the button.
          haptic={false}: no vibration at the threshold. */}
      <PullToRefresh class="lab-own" refreshButton={false} haptic={false}
        indicator={(phase: string) => <Icon of={phase === "ready" ? arrowUp : arrowDown} />}>
        <p sx={{ p: 1 }}>Kendi göstergem: çekince oklar</p>
      </PullToRefresh>
    </div>
  </div>
}
