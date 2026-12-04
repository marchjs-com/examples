import { UpdatePrompt, type UpdatePromptState } from "march/app"
import { Button, Badge } from "march/ui"
import { animate } from "march/motion"
import { sparkles } from "march/icons"

// UpdatePromptLab: every UpdatePrompt prop in one place, the full-featured reference example.
// Props used: state, onUpdate, snooze (ms and false), onSnooze, variant (card, band), position (inline here; top and
// bottom pin it to the page's edge in the toast layer), version, notes, notesOpen, progress (a number and null for
// an indeterminate bar), texts (every text and the version function), icon (ours and false), motion ("pop", false and
// our own function), class.
// Use it to look up a prop and as the fixture UpdatePromptLab.test.tsx checks (the lab-… classes are its hooks).

export function UpdatePromptLab() {
  let $state: UpdatePromptState = "installing"
  let $pct: number | null = 40
  let $updates = 0
  let $snoozes = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button class="lab-ready" size="sm" on:click={() => { $state = "ready" }}>Ready</Button>
      <Button class="lab-unknown" size="sm" variant="ghost" on:click={() => { $pct = null }}>Unknown progress</Button>
      <Badge class="lab-count">{() => `updates: ${$updates} · snoozes: ${$snoozes}`}</Badge>
    </div>

    {/* .lab-card: a card with the version, the notes open from the start, our texts, our icon and the "pop" motion.
        onUpdate returns a promise: Reload is busy until it settles. snooze 60 s, onSnooze counts. */}
    <UpdatePrompt class="lab-card" state={() => $state} progress={() => $pct} position="inline" variant="card"
      version="5.0" notes={["Offline mode", "Faster start"]} notesOpen icon={sparkles} motion="pop"
      texts={{ title: "Version ready", text: "Switch when you like.", installing: "Downloading…", reload: "Switch now", later: "Not now", whatsNew: "Changes", version: (v: string) => `v${v}` }}
      onUpdate={() => new Promise<void>((done) => setTimeout(() => { $updates = $updates + 1; done() }, 30))}
      snooze={60000} onSnooze={() => { $snoozes = $snoozes + 1 }} />

    {/* .lab-band: a band without Later (snooze={false}: Escape does nothing either), no icon, no motion. */}
    <UpdatePrompt class="lab-band" state={() => $state} position="inline" variant="band" snooze={false} icon={false} motion={false} />

    {/* .lab-own: our own motion, a function (el, shown) => …; animate() runs on March's motion engine. */}
    <UpdatePrompt class="lab-own" state={() => $state} position="inline"
      motion={(el: HTMLElement, shown: boolean) => animate(el, { opacity: shown ? [0, 1] : [1, 0] }, { duration: 150 })} />
  </div>
}
