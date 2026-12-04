import { UpdatePrompt } from "march/app"
import { Button, Card } from "march/ui"
import { onCleanup } from "march"

// A web app getting a new release: the real-life use of UpdatePrompt.
// The new version downloads first ("installing": a progress bar), then waits ("ready"): the card shows the version, a
// "What's new" list and two buttons. Later puts it away for `snooze` ms (here 20 s) and onSnooze tells you until when,
// so you could remember it across pages. Escape works like Later.
//
// With march/sw you would leave out `state`, `progress` and `onUpdate`: the prompt shows while a new worker waits and
// Reload calls applyUpdate(), which reloads once the new version has taken over. Here a timer plays the download.

export function AppRelease() {
  let $state: "idle" | "installing" | "ready" = "idle"
  let $pct = 0
  let $version = "3.1"
  let $snoozedUntil = ""
  let timer: ReturnType<typeof setTimeout> | undefined
  onCleanup(() => clearTimeout(timer))
  // the pretend download: 20 % every 300 ms, then ready
  const tick = () => { $pct = $pct + 20; if ($pct >= 100) $state = "ready"; else timer = setTimeout(tick, 300) }
  const release = () => { clearTimeout(timer); $pct = 0; $state = "installing"; timer = setTimeout(tick, 300) }
  // Reload: here we only pretend (800 ms), then the app runs the new version
  const reload = () => new Promise<void>((done) => { timer = setTimeout(() => { $version = "3.2"; $state = "idle"; done() }, 800) })

  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        <Button variant="primary" on:click={release}>Yeni sürüm yayınla</Button>
        <span sx={{ color: "muted" }}>{() => `Çalışan sürüm: ${$version}${$snoozedUntil ? ` · ertelendi: ${$snoozedUntil}` : ""}`}</span>
      </div>
      {/* variant "band": a full-width strip instead of a card; notes sit behind a "What's new" disclosure. */}
      <UpdatePrompt state={() => $state} progress={() => $pct} onUpdate={reload} position="inline" variant="band"
        version="3.2" notes={["Sohbete dosya ekleme", "Daha hızlı arama", "Koyu temada grafikler"]}
        snooze={20000} onSnooze={(until: number) => { $snoozedUntil = new Date(until).toLocaleTimeString("tr-TR") }} />
    </div>
  </Card>
}
