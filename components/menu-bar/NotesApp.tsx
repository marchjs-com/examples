import { MenuBar, Textarea, action, toast } from "march/ui"

// NotesApp: a small note editor with the menu bar a desktop app has: File, Edit, View, Help. The commands are the
// app's real ones (new, save, clear, monospace text…), and the entries follow the app's state:
//   - `disabled` as an accessor: "Save" is off while nothing changed, "Undo clear" only after a clear;
//   - `checked` for an on / off view setting (monospace text);
//   - an `action()` entry: "Temizle" (clear) asks for confirmation and shows a success toast by itself (danger: red, at the end).
// The shortcuts in the menus are only labels: a real app also binds the keys (a shortcut manager or a keydown handler).
// Use this pattern for any editor-like page: settings, documents, admin tools with many commands.

export function NotesApp() {
  let $text = "Alışveriş:\n- ekmek\n- peynir"
  let $saved = $text
  let $mono = false
  let $lastCleared: string | null = null
  // A confirmed, destructive command: action() brings the confirmation dialog and the toast.
  const clear = action("Temizle", () => { $lastCleared = $text; $text = "" }, { danger: true, confirm: "Not silinsin mi?", success: "Not temizlendi" })
  return <div sx={{ flex: "col", gap: 2 }}>
    <MenuBar label="Not menüsü" menus={[
      { label: "Dosya", items: [
        { label: "Yeni", shortcut: "mod+n", onSelect: () => { $text = ""; $saved = "" } },
        // Save is disabled while the text equals the saved copy.
        { label: "Kaydet", shortcut: "mod+s", disabled: () => $text === $saved, onSelect: () => { $saved = $text; toast("Kaydedildi") } },
      ] },
      { label: "Düzen", items: [
        { label: "Tümünü kopyala", shortcut: "mod+shift+c", onSelect: () => { void navigator.clipboard?.writeText($text) } },
        { label: "Temizlemeyi geri al", disabled: () => $lastCleared == null, onSelect: () => { $text = $lastCleared ?? ""; $lastCleared = null } },
        "-",
        // The action entry: its label, danger colour and confirmation come from the action.
        clear,
      ] },
      { label: "Görünüm", items: [
        { label: "Eş aralıklı yazı", checked: () => $mono, onSelect: () => { $mono = !$mono } },
      ] },
      { label: "Yardım", items: [
        { label: "Kısayollar", onSelect: () => toast("Ctrl+N yeni, Ctrl+S kaydet") },
      ] },
    ]} />
    {/* The note itself. mono switches to a monospace font (the View › Monospace text setting). */}
    <Textarea aria-label="Not" bind:value={$text} rows={6} mono={$mono} />
    <span>{$text === $saved ? "Kaydedildi" : "Kaydedilmemiş değişiklik var"}</span>
  </div>
}
