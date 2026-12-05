// ShortcutSettings: a real-life ShortcutRecorder — the "Klavye kısayolları" page of an editor, where every command's
// shortcut can be changed and put back to its default.
//
// What it shows:
// - The commands are registered once with the command manager (march/managers/command). Each row's recorder gets the
//   command's id (`commandId`), so its own current shortcut is not reported as a conflict, while another command's is:
//   try giving "Yazdır" the keys of "Kaydet" (Ctrl+S).
// - conflicts="warn" (the default) saves the keys and warns; switch to "block" to refuse them instead.
// - Changing a shortcut here only changes our list; a real app would also save it and re-register the command.
// When to use it: a settings page for power users; pair it with a ShortcutSheet that lists the current keys.
import { ShortcutRecorder } from "march/entry"
import { command } from "march/managers/command"
import { Button, Card } from "march/ui"
import { onCleanup } from "march"

const DEFAULTS: Record<string, { title: string; keys: string }> = {
  "doc.save": { title: "Kaydet", keys: "ctrl+s" },
  "doc.print": { title: "Yazdır", keys: "ctrl+p" },
  "doc.find": { title: "Bul", keys: "ctrl+f" },
  "view.zen": { title: "Odak modu", keys: "" },
}

export function ShortcutSettings() {
  // The registry: one command per row (removed with the example).
  for (const [id, d] of Object.entries(DEFAULTS)) {
    const c = command({ id, title: d.title, shortcut: d.keys || undefined, run: () => {} })
    onCleanup(() => c.dispose())
  }
  let $keys: Record<string, string> = Object.fromEntries(Object.entries(DEFAULTS).map(([id, d]) => [id, d.keys]))
  return <Card title="Klavye kısayolları">
    <div sx={{ flex: "col", gap: 2 }}>
      {Object.entries(DEFAULTS).map(([id, d]) => <div sx={{ flex: "row", gap: 3 }} style={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <span style={{ paddingTop: "8px" }}>{d.title}</span>
        <div sx={{ flex: "row", gap: 1 }} style={{ alignItems: "flex-start" }}>
          {/* value + onChange: our record keeps one string per command. commandId skips the command's own keys in the
              conflict check; labels.label gives each field its own name ("Kaydet kısayolu"). */}
          <ShortcutRecorder value={$keys[id] ?? ""} onChange={(k: string) => { $keys = { ...$keys, [id]: k } }}
            commandId={id} labels={{ label: `${d.title} kısayolu` }} />
          {/* Back to the default; disabled while it already is. */}
          <Button size="sm" variant="ghost" disabled={() => $keys[id] === d.keys} on:click={() => { $keys = { ...$keys, [id]: d.keys } }}>Varsayılan</Button>
        </div>
      </div>)}
    </div>
  </Card>
}
