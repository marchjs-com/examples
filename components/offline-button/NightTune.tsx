// NightTune: the creative-simple OfflineButton example. One big button on a dark card saves a lullaby for offline use:
// press it and a ring fills around the cloud while the tune downloads over a slow pretend network (tones.ts); press
// again to pause, once more to resume; when it is saved the ring closes and a check is drawn.
// Props shown here: src (the URL to save, the only required prop), title (names the button and the saved item),
// size="lg".
// How to use it as a reference: an OfflineButton needs only `src`; everything else (the queue, the storage, the
// progress) is the OfflineManager's job, shared by every button for the same URL.
import { OfflineButton } from "march/library"
import { Card } from "march/ui"
import { melody, addFile, slowNetwork } from "./tones.ts"

// The pretend network is set once, before the first save; the lullaby is synthesized and put "online".
slowNetwork(50_000)
const TUNE = addFile("media/ninni.wav", melody([392, 330, 294, 330, 392, 440, 392, 330], 7))

export function NightTune() {
  return <Card m:theme="night" sx={{ p: 5, flex: "col", gap: 3 }} style={{ alignItems: "center" }}>
    <strong>Gece ninnisi</strong>
    {/* The whole download-for-offline flow in one line. */}
    <OfflineButton src={TUNE} title="Gece ninnisi" size="lg" />
    <span class="m-muted">Uçakta da dinlemek için indirin.</span>
  </Card>
}
