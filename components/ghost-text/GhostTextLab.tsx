import { GhostText, ghostText } from "march/app"
import { TextInput, Badge } from "march/ui"
import { animate } from "march/motion"

// GhostTextLab: every ghost text option and the GhostText layer in one place, the full-featured reference example.
// ghostText(field, options) options used: suggest, debounce, minLength, acceptKeys, wordKey, motion ("fade" and our own
// function), labels (hint, announce), onAccept, onDismiss, class.
// GhostText (the layer alone) props used: field, text, motion, class.
// The extension (ghostTextExtension) gives TextInput and Textarea a `ghost` prop with the same options; it is set up
// once per app with extend([TextInput, Textarea], ghostTextExtension), so the Lab leaves it out.
// Use it to look up an option and as the fixture GhostTextLab.test.tsx checks (the lab-… classes are its hooks).

export function GhostTextLab() {
  let $log: string[] = []
  const note = (s: string) => { $log = [...$log.slice(-3), s] }
  let $shown = "orld"
  let layerField: HTMLInputElement | null = null
  let $ready = false
  return <div sx={{ flex: "col", gap: 3 }}>
    <Badge class="lab-log">{() => $log.join(" · ") || "—"}</Badge>

    {/* .lab-field: the behaviour with every option. acceptKeys ["Tab"]: only Tab takes it (→ moves the caret as
        usual); wordKey takes one word with Ctrl+→; minLength 2; debounce 0 (ask at once); labels: our screen reader
        hint and announcement; onAccept / onDismiss report what happened; class goes on the ghost layer. */}
    <TextInput class="lab-field" ariaLabel="Lab field" ref={(el: HTMLInputElement) => ghostText(el, {
      suggest: ({ before }) => (before.endsWith("Hel") ? "lo world" : null),
      debounce: 0, minLength: 2, acceptKeys: ["Tab"], wordKey: true, class: "lab-ghost",
      labels: { hint: "Tab takes it", announce: (s: string) => `Idea: ${s}` },
      motion: (el: HTMLElement) => animate(el, { opacity: [0, 1] }, { duration: 100 }),
      onAccept: (text: string, how: "all" | "word") => note(`accept ${how} ${text}`), onDismiss: (s: string) => note(`dismiss ${s}`),
    })} />

    {/* .lab-layer: the GhostText layer alone: we decide what it shows (`text`) and it draws it after the caret of
        `field`. motion "fade" (default "blur"). Useful when the suggestion comes from your own state machine. */}
    <TextInput class="lab-layer-field" ariaLabel="Layer field" value="Hello w" ref={(el: HTMLInputElement) => { layerField = el; $ready = true }} />
    {() => ($ready && layerField ? <GhostText class="lab-layer" field={layerField} text={() => $shown} motion="fade" /> : null)}
  </div>
}
