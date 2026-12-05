// DraftEditor: a real-life AutosaveIndicator — a blog post draft that saves itself, with a flaky server and a network
// switch so every state can be seen.
//
// What it shows:
// - autosave() keeps the last error: when the save fails the line says "Kaydedilemedi" (the error's message is its
//   tooltip) with a "Yeniden dene" button that calls the helper's retry().
// - `online`: while it returns false a change waits as "Çevrimdışı · değişiklikler sırada" and is saved as soon as it
//   returns true again (by default the helper reads the browser's online state through march/managers/viewport).
// - `maxWait`: while someone types without a pause, the draft is still saved at least every 5 seconds.
// - The helper saves at once when the tab is hidden or closed (flushOnHide, on by default).
// When to use it: editors, long forms, settings pages without a Save button.
import { AutosaveIndicator, autosave } from "march/entry"
import { Card, TextInput, Textarea, Toggle } from "march/ui"

export function DraftEditor() {
  let $title = "Kapadokya'da üç gün"
  let $body = "İlk gün Göreme'de gün doğumunu izledik…"
  let $flaky = false
  let $online = true
  // A pretend server: 800 ms per save, and a failure while "flaky" is on.
  const api = (draft: { title: string; body: string }) => new Promise<void>((ok, fail) =>
    setTimeout(() => ($flaky ? fail(new Error("Sunucu 503: biraz sonra deneyin")) : ok()), 800, draft))
  const saving = autosave(() => ({ title: $title, body: $body }), api, {
    delay: 1000, maxWait: 5000, online: () => $online,
    equals: (a, b) => a.title === b.title && a.body === b.body,
  })
  return <Card title="Taslak" actions={<AutosaveIndicator autosave={saving} />}>
    <div sx={{ flex: "col", gap: 2 }}>
      <TextInput bind:value={$title} aria-label="Başlık" />
      <Textarea bind:value={$body} rows={5} aria-label="Yazı" />
      <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
        <Toggle bind:checked={$flaky} label="Sunucu hata versin" />
        <Toggle bind:checked={$online} label="İnternet bağlı" />
      </div>
    </div>
  </Card>
}
