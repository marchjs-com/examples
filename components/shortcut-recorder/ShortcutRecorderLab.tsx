// ShortcutRecorderLab: the full-featured ShortcutRecorder example; it uses every prop at least once.
//
// Props shown here: value / bind:value, onChange, requireModifier, conflicts, taken, registered, commandId, portable,
// onConflict, recordOnFocus, renderKey, clearIcon, labels, motion, disabled, readonly, onFocus, onBlur and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ShortcutRecorderLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ShortcutRecorder } from "march/entry"
import { command } from "march/managers/command"
import { animate } from "march/motion"
import { onCleanup } from "march"

export function ShortcutRecorderLab() {
  // One registered command, so the conflict check has something to find.
  const save = command({ id: "doc.save", title: "Kaydet", shortcut: "ctrl+s", run: () => {} })
  onCleanup(() => save.dispose())
  let $main = ""
  let $strict = ""
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The main recorder, group by group:
        - class: our class (the tests find it by it).
        - bind:value: the normalized combination ("ctrl+shift+k"), "" when cleared.
        - conflicts="warn": a taken combination is kept, with a warning; onConflict tells us who has it.
        - taken: more taken keys besides the registered commands (here: the browser's own Ctrl+W).
        - registered: also check march/managers/hotkey and march/managers/command (the default, written out).
        - portable: the primary modifier is written as "mod" (Ctrl on Windows / Linux, ⌘ on a Mac).
        - recordOnFocus={false}: focusing does not start recording; Enter, Space or a click does.
        - renderKey: our own key caps (here a <kbd> with a class) instead of March's Kbd.
        - clearIcon: our own icon for the clear button.
        - labels: every text the recorder writes or says.
        - motion: our own entrance for the recorded keys, with march/motion's animate (reduced motion respected).
        - onFocus / onBlur: the usual field events. */}
    <ShortcutRecorder class="lab-main" bind:value={$main} conflicts="warn" taken={[{ keys: "ctrl+w", label: "Sekmeyi kapat" }]} registered portable
      onConflict={(k: string, by: string) => { $log = `çakışma: ${by}` }} recordOnFocus={false}
      renderKey={(text: string) => <kbd class="lab-key">{text}</kbd>} clearIcon="lucide:eraser"
      labels={{ label: "Ana kısayol", empty: "Boş", recording: "Tuşlara basın…", help: "Esc: vazgeç · ⌫: temizle", clear: "Kısayolu sil",
        needsModifier: "Ctrl ya da Alt ile birlikte basın", conflict: (by: string) => `“${by}” bunu kullanıyor`, recorded: (k: string) => `Yeni kısayol: ${k}`, cleared: "Silindi" }}
      motion={(el: HTMLElement) => animate(el, { opacity: [0, 1], transform: ["translateY(4px)", "none"] }, { duration: 180 })}
      onChange={(k: string) => { $log = `değer: ${k || "boş"}` }} onFocus={() => {}} onBlur={() => {}} />
    {/* A strict one: taken keys are refused (conflicts="block"), a plain key is allowed (requireModifier={false}),
        commandId="doc.save" means Ctrl+S is this command's own and is accepted; motion={false} pops nothing. */}
    <ShortcutRecorder class="lab-strict" bind:value={$strict} conflicts="block" requireModifier={false} commandId="doc.save" motion={false} />
    {/* Locked ones: disabled (out of the tab order) and readonly (shown, never recorded). */}
    <ShortcutRecorder value="ctrl+k" disabled />
    <ShortcutRecorder value="alt+f4" readonly />
    <p sx={{ text: "sm", color: "muted" }}>{() => `Ana: ${$main || "—"} · Sıkı: ${$strict || "—"} · son: ${$log}`}</p>
  </div>
}
