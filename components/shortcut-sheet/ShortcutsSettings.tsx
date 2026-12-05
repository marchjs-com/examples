// ShortcutsSettings: a real "Keyboard" tab of a document editor's settings. The editor's actions are commands
// (march/managers/command): one registry that menus, the command palette, toolbars and this sheet all read.
//
// What it shows:
// - command({ id, title, shortcut, group, run }) registers an action once; bindCommandKeys() makes every command's
//   shortcut work. Both are removed with this component.
// - <ShortcutSheet inline sources={["commands"]} /> draws the sheet in the page (no dialog, no opening key) and lists
//   only the commands, grouped by their `group`, with a search box.
// - A command whose `when` is false right now (nothing to undo yet) is listed dimmed with "Not available here".
// When to use it: a help or settings page that documents the shortcuts; pair it with a dialog sheet elsewhere.
import { ShortcutSheet } from "march/guide"
import { command } from "march/managers/command"
import { bindCommandKeys } from "march/managers/command/ui"

export function ShortcutsSettings() {
  // What the last shortcut did (shown under the sheet), and how many edits there are to undo.
  let $log = "Bir kısayola basın, örneğin Ctrl+S"
  let $edits = 0
  // The editor's commands. `group` becomes the heading in the sheet; `when` decides whether a command works now.
  command({ id: "doc.save", title: "Kaydet", shortcut: "mod+s", group: "Belge", run: () => { $log = "Belge kaydedildi" } })
  command({ id: "doc.print", title: "Yazdır", shortcut: "mod+p", group: "Belge", run: () => { $log = "Yazdırma açıldı" } })
  command({ id: "edit.bold", title: "Kalın", shortcut: "mod+b", group: "Biçim", run: () => { $edits = $edits + 1; $log = "Kalın yapıldı" } })
  command({ id: "edit.italic", title: "İtalik", shortcut: "mod+i", group: "Biçim", run: () => { $edits = $edits + 1; $log = "İtalik yapıldı" } })
  command({ id: "edit.undo", title: "Geri al", shortcut: "mod+z", group: "Düzen", when: () => $edits > 0, run: () => { $edits = $edits - 1; $log = "Geri alındı" } })
  // Make the shortcuts work (Ctrl+S runs doc.save…). The sheet only lists them; this binds them.
  bindCommandKeys()
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {/* inline: drawn here, with its own heading. groupOrder puts "Belge" first; columnWidth is the narrowest
        column (the groups flow into as many columns as fit). The commands module is loaded by the sheet only
        because sources asks for it. */}
    <ShortcutSheet inline sources={["commands"]} groupOrder={["Belge", "Biçim", "Düzen"]} columnWidth={220}
      labels={{ title: "Klavye kısayolları", search: "Kısayol ya da tuş ara" }} />
    <p aria-live="polite" sx={{ text: "sm", color: "muted" }}>{() => $log}</p>
  </div>
}
