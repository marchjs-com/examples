// MoodKeys: the smallest useful ShortcutSheet — a face that changes with the number keys, and "?" to see them all.
//
// What it shows:
// - Shortcuts are bound once in the HotkeyManager (march/managers/hotkey) with a `description` and a `group`. That
//   description is what makes a binding appear in the sheet: a binding without one stays private.
// - <ShortcutSheet /> with no props lists every described hotkey, grouped, and binds "?" and Ctrl+/ (⌘/ on a Mac) to
//   open itself. Neither key fires while you type in a field, and the bindings go away with this component.
// When to use it: any app with more than two or three shortcuts; people cannot use what they cannot discover.
import { ShortcutSheet } from "march/guide"
import { hotkeys } from "march/managers/hotkey"

// [key, face, name]: the data the bindings and the sheet are made from
const MOODS: [string, string, string][] = [["1", "😊", "Mutlu"], ["2", "😴", "Uykulu"], ["3", "🤔", "Düşünceli"], ["4", "🥳", "Kutlamada"]]

export function MoodKeys() {
  // The face on screen: one signal, written by the shortcuts.
  let $face = "😊"
  // One binding per mood. `group` puts them under one heading in the sheet; the sheet draws "1" as a key cap.
  for (const [key, face, name] of MOODS) hotkeys.bind(key, () => { $face = face }, { description: `${name} ${face}`, group: "Ruh hâli" })
  // A sequence: press r, then s (within a second). The sheet shows it as "R then S" (translated).
  hotkeys.bind("r s", () => { $face = MOODS[Math.floor(Math.random() * MOODS.length)]![1] }, { description: "Rastgele yüz", group: "Eğlence" })
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    <p aria-live="polite" style={{ fontSize: "4rem", lineHeight: "1", margin: "0" }}>{() => $face}</p>
    <p sx={{ text: "sm", color: "muted" }}>1–4 tuşlarıyla yüzü değiştirin, r sonra s ile şansınızı deneyin; hepsini görmek için ? tuşuna basın.</p>
    {/* The sheet itself: nothing to configure. It draws nothing visible until "?" opens its dialog. */}
    <ShortcutSheet />
  </div>
}
