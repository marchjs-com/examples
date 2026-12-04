import { UpdatePrompt } from "march/app"
import { Button } from "march/ui"

// "Fresh bread is out of the oven": the creative, minimal use of UpdatePrompt.
// In a real app you write just <UpdatePrompt /> and it follows march/sw: when the service worker has a new version
// waiting, a card floats into the bottom corner; Reload switches to it, Later hides it for a while. It never reloads
// by itself, only when the person presses Reload.
//
// Here there is no service worker, so we drive it with `state` ("idle", "installing", "ready") and `onUpdate`
// (what Reload does). Our words make it a bakery: `texts` replaces any text, `version` names the new batch.

export function FreshBread() {
  let $state: "idle" | "ready" = "idle"
  let $batch = 1
  return <div sx={{ flex: "col", gap: 3 }}>
    <p sx={{ m: 0 }}>{() => `Raftaki ekmek: ${$batch}. fırın`}</p>
    <Button variant="primary" on:click={() => { $state = "ready" }}>Fırından yeni ekmek çıksın</Button>
    {/* position="inline": the card sits here, not in the page's corner. onUpdate takes the new batch and hides the
        prompt; a returned promise would keep the Reload button busy until it settles. */}
    <UpdatePrompt state={() => $state} position="inline" version={() => String($batch + 1)}
      texts={{ title: "Taze ekmek çıktı", text: "Rafı yenileyelim mi? Bir saniye sürer.", reload: "Yenile", later: "Biraz sonra", version: (v: string) => `${v}. fırın` }}
      onUpdate={() => { $batch = $batch + 1; $state = "idle" }} />
  </div>
}
