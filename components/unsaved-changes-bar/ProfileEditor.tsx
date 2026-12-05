// ProfileEditor: a real profile form with an unsaved-changes bar — the count of changed fields, an async save that can
// fail, and a guarded "leave the page".
//
// What it shows:
// - The count comes from march/settings' diffSettings(saved, draft): one entry per changed field, so editing three
//   fields shows "3 unsaved changes" and putting one back lowers it.
// - onSave returns a promise: the Save button is busy while it runs; a rejected promise shows its reason in the bar
//   (here the first try fails on purpose) and Save tries again; after a success "All changes saved" stays a moment.
// - The bar registers with the dirty-state manager (march/managers/dirty) while something is unsaved. A router link
//   would ask before leaving; here the "Leave the page" button asks the manager the same way. Answer "Stay" and the
//   bar shakes to show where to save (attention: "shake", reduced motion: an outline instead).
// - `name` is how this form is listed in that question ("Unsaved changes: Profile").
// When to use it: forms and settings screens that save on purpose rather than on every change.
import { Button, TextInput, Textarea, Toggle } from "march/ui"
import { UnsavedChangesBar, diffSettings } from "march/settings"
import { dirtyState } from "march/managers/dirty"

type Profile = { name: string; city: string; bio: string; publicProfile: boolean }
const START: Profile = { name: "Elif Kaya", city: "İzmir", bio: "Fotoğraf ve deniz.", publicProfile: true }

export function ProfileEditor() {
  // What the server has and what the form shows.
  let $saved: Profile = { ...START }
  let $draft: Profile = { ...START }
  let $note = ""
  let tries = 0
  // A pretend request: 700 ms, the first one fails.
  const save = () => new Promise<void>((ok, fail) => setTimeout(() => {
    tries++
    if (tries === 1) { fail(new Error("Sunucuya ulaşılamadı")); return }
    $saved = { ...$draft }
    ok()
  }, 700))
  const set = (patch: Partial<Profile>) => { $draft = { ...$draft, ...patch } }
  return <div sx={{ flex: "col", gap: 2, p: 3 }} style={{ maxWidth: "30rem", minHeight: "20rem", borderRadius: "12px", border: "1px solid var(--m-border)" }}>
    {/* The fields write into the draft; each one is one key of the diff. */}
    <TextInput aria-label="Ad soyad" value={$draft.name} onChange={(x: string) => set({ name: x })} />
    <TextInput aria-label="Şehir" value={$draft.city} onChange={(x: string) => set({ city: x })} />
    <Textarea aria-label="Hakkımda" rows={2} value={$draft.bio} onChange={(x: string) => set({ bio: x })} />
    <Toggle label="Profilim herkese açık" value={$draft.publicProfile} onChange={(x: unknown) => set({ publicProfile: !!x })} />
    {/* The leave question a router link would ask: confirmLeave() is true at once when nothing is unsaved. */}
    <Button size="sm" variant="ghost" on:click={async () => { $note = (await dirtyState().confirmLeave()) ? "Çıkıldı" : "Sayfada kalındı" }}>Sayfadan ayrıl</Button>
    <p sx={{ text: "sm", color: "muted" }}>{() => $note}</p>
    {/* The bar: floating (the default) pins it to the bottom of the scroll area. */}
    <UnsavedChangesBar count={() => diffSettings($saved, $draft).length} name="Profil" onSave={save}
      onDiscard={() => { $draft = { ...$saved } }} onError={() => { $note = "Kaydedilemedi, tekrar deneyin" }} />
  </div>
}
