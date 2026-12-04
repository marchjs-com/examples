import { OfflineBand, type OfflineBandState } from "march/app"
import { Button, Badge } from "march/ui"
import { animate } from "march/motion"
import { zap, check } from "march/icons"

// OfflineBandLab: every OfflineBand prop in one place, the full-featured reference example.
// Props used: online, position, tone, queued, onRetry, texts (offline, back, queued as text and as a function,
// retry), backFor, icon, backIcon, motion (a preset, false and your own function), onChange, class.
// Use it to look up a prop and as the fixture OfflineBandLab.test.tsx checks (the lab-… classes are its hooks).

export function OfflineBandLab() {
  let $online = true
  let $queued = 3
  let $retries = 0
  let $state: OfflineBandState = "hidden"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button class="lab-toggle" size="sm" on:click={() => { $online = !$online }}>{() => ($online ? "Go offline" : "Go online")}</Button>
      <Button class="lab-queue" size="sm" variant="ghost" on:click={() => { $queued = $queued + 1 }}>Queue one more</Button>
      <Badge class="lab-state">{() => `state: ${$state}`}</Badge>
      <Badge class="lab-retries">{() => `retries: ${$retries}`}</Badge>
    </div>

    {/* .lab-full: every prop.
        - online: our signal (in an app leave it out: the browser's connection is used).
        - position "inline": here in the flow; "top" / "bottom" pin it to the page's (or OverlayScope's) edge.
        - tone "danger": the offline colour ("ink" default, "warn", "neutral"); "back online" is always success.
        - queued + texts.queued as a function: our own plural wording.
        - onRetry: returns a promise, so Retry is busy until it settles.
        - backFor 0: "back online" leaves at once (default 2400 ms).
        - icon / backIcon: our own icons instead of the default glyphs (false removes one).
        - motion "fade" (default "slide"); onChange reports "offline", "back" and "hidden". */}
    <OfflineBand class="lab-full" online={() => $online} position="inline" tone="danger" queued={() => $queued}
      onRetry={() => new Promise<void>((done) => setTimeout(() => { $retries = $retries + 1; done() }, 50))}
      texts={{ offline: "No connection", back: "Connected again", retry: "Try now", queued: (n: number) => `${n} edits waiting` }}
      backFor={0} icon={zap} backIcon={check} motion="fade" onChange={(s: OfflineBandState) => { $state = s }} />

    {/* .lab-quiet: motion={false} (it appears and leaves at once; reduced motion does the same), a fixed text for
        queued, no icons, the default tone, and the default backFor, so "back online" stays a moment. */}
    <OfflineBand class="lab-quiet" online={() => $online} position="inline" queued={() => $queued}
      texts={{ queued: "Changes are waiting" }} icon={false} backIcon={false} motion={false} />

    {/* .lab-own: your own motion, a function (el, shown) => …; a returned promise or animation keeps the band in
        the page until it ends. animate() runs on March's one motion engine (global speed, pause, reduced motion). */}
    <OfflineBand class="lab-own" online={() => $online} position="inline" tone="neutral"
      motion={(el: HTMLElement, shown: boolean) => animate(el, { opacity: shown ? [0, 1] : [1, 0], transform: shown ? ["scale(.96)", "none"] : ["none", "scale(.96)"] }, { duration: 200 })} />
  </div>
}
