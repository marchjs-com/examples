// WakeLockToggleLab: the full-featured WakeLockToggle example; it uses every prop at least once.
//
// Props shown here: value (with bind:value, which also passes setValue), onChange, variant, hint, onError, labels
// (label, on, unsupported, failed) and class. The helper wakeLockSupported is used too.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// WakeLockToggleLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
// Try it on a phone: turn it on, leave the phone alone, and the screen does not dim. On a browser without a screen
// wake lock every control here is disabled and says why.
import { WakeLockToggle, wakeLockSupported } from "march/device"
import { Toggle } from "march/ui"

// Every text of the component, in our own words.
const LABELS = {
  label: "Ekranı uyanık tut",
  on: "Bu sayfa açıkken ekran kararmaz.",
  unsupported: "Bu tarayıcı ekranı uyanık tutamıyor.",
  failed: "Tarayıcı izin vermedi; pil tasarrufu açık olabilir.",
}

export function WakeLockToggleLab() {
  // The wanted state, shared by the switch and the button (bind:value on both), our own hint switch and a log.
  let $awake = false
  let $ownHint = true
  let $log = "—"
  return <div class="lab-wake" sx={{ flex: "col", gap: 3 }}>
    <p class="lab-support" sx={{ text: "sm", color: "muted" }}>
      {wakeLockSupported() ? "Bu tarayıcıda ekran uyanık tutulabilir." : "Bu tarayıcıda ekran uyanık tutma yok."}
    </p>
    <Toggle label="Kendi ipucum" bind:value={$ownHint} />
    {/* The props, group by group:
        - bind:value: the wanted state is ours (value + setValue); onChange: called with every new value.
        - variant="switch": a labelled Toggle (the default).
        - hint: our own line under it (a function, so the switch above can take it away: then the default line shows,
          labels.on while the lock is held). The reasons (unsupported / failed) always win over our hint.
        - onError(error): the browser refused (battery saver, not allowed); the switch turns back off by itself.
        - labels: label (the name), on, unsupported, failed.
        - class: our class on the root (the tests use it). */}
    <WakeLockToggle class="lab-switch" variant="switch" bind:value={$awake} labels={LABELS}
      hint={() => ($ownHint ? "Sunum yaparken ya da tarif okurken açın." : undefined)}
      onChange={(on: boolean) => { $log = on ? "açıldı" : "kapandı" }}
      onError={(e: unknown) => { $log = `hata: ${e instanceof Error ? e.name : "bilinmiyor"}` }} />
    {/* variant="button": an icon button with aria-pressed, the same wanted state, so both controls move together. */}
    <WakeLockToggle class="lab-button" variant="button" bind:value={$awake} labels={LABELS} />
    {/* hint={false}: no line under it at all (not even the reasons): use it where the page explains it elsewhere. */}
    <WakeLockToggle class="lab-quiet" hint={false} labels={{ label: "Sessiz anahtar" }} />
    <p class="lab-log" sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => `Son: ${$log}`}</p>
  </div>
}
