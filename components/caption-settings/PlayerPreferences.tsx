import { CaptionSettings } from "march/player"
import { Card } from "march/ui"

// PlayerPreferences: the "Caption preferences" page of a video site. It shows all controls, offers high-contrast
// colors and a preview; every change is saved (and applies to all videos) and a note below reports it.
// Use this pattern for a settings page: the default storageKey is shared by every caption component on the site, so
// one panel is enough, and onChange lets you confirm the change to the user or sync it to their account.
export function PlayerPreferences() {
  // Reactive state: the confirmation text shown under the panel.
  let $saved = ""
  return <Card title="Altyazı tercihleri" subtitle="Bütün videolarda geçerli">
    {/* No controls prop means all controls. colors replaces the swatches with high-contrast choices (white, yellow,
        cyan, black). preview is the sample sentence ("Merhaba! Altyazınız böyle görünecek." = "Hello! Your captions
        will look like this."), reset is the reset button's text ("Varsayılan görünüm" = "default look"). onChange
        gets the preferences object; size is a ratio, so 1.25 is written as 125 percent in the note. */}
    <CaptionSettings colors={["#ffffff", "#ffff00", "#00ffff", "#000000"]} preview="Merhaba! Altyazınız böyle görünecek."
      reset="Varsayılan görünüm" onChange={(p: { size: number }) => { $saved = `Kaydedildi · boyut %${Math.round(p.size * 100)}` }} />
    {/* The note ("Kaydedildi" = "saved"). aria-live="polite" makes screen readers announce it after each change
        without interrupting what they are saying. */}
    <p class="m-muted" aria-live="polite">{$saved}</p>
  </Card>
}
