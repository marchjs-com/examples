// OfflineButtonLab: the full-featured OfflineButton example; it uses every prop at least once.
//
// Props shown here: src, title, poster, bytes, group, variant, size, color, percent, menu, menuItems, holdMs, labels,
// icons, motion, manager, disabled, onSave, onPhase, onRemove and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// OfflineButtonLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// The files come from a pretend network (tones.ts) that is fast here (400 KB/s), so the Lab's downloads finish in
// about a second and the test does not wait long. Each time the Lab is shown it puts the song at a new URL and removes
// what earlier runs saved (group "Lab"), so it always starts from "not saved".
import { OfflineButton } from "march/library"
import { offline } from "march/managers/offline"
import { star, refresh } from "march/icons"
import { melody, addFile, slowNetwork } from "./tones.ts"

slowNetwork(400_000)
const TUNE = melody([330, 392, 440, 523, 440, 392], 3)
const SPARE = addFile("media/lab-yedek.wav", melody([262, 294, 330], 2))

export function OfflineButtonLab() {
  // A fresh URL for this run, and the saved files of earlier runs removed (they were saved with group "Lab").
  const SONG = addFile(`media/lab-sarki-${Date.now()}.wav`, TUNE)
  for (const it of offline().items()) if (it.group === "Lab") void offline().remove(it.url)
  // What the callbacks reported: the last phase, how many downloads started, the last removed URL.
  let $phase = "idle"
  let $saves = 0
  let $removed = "—"
  let $shared = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "center" }}>
      {/* The main button, every option at once:
            - src: the URL to save; title / poster / group / bytes: kept with the saved item (bytes is checked against
              the storage quota before the download starts).
            - variant="button": icon and text; size; color: the ring's color token; percent: the percent as the text.
            - menu / holdMs / menuItems: the long-press (or right click) menu, its hold time, and your own entries
              at its end (here a "Paylaş" entry).
            - labels: every text (the accessible name is built from them); icons: your own icons per state.
            - motion: { draw: false } keeps the icon swap and the closing ring but draws the check at once.
            - manager: the OfflineManager to use (the shared one here; an app may keep its own).
            - onSave / onPhase / onRemove: a download started, the phase changed, the file was removed from the menu.
            - class: a class on the wrapper. */}
      <OfflineButton
        class="lab-main"
        src={SONG}
        title="Laboratuvar şarkısı"
        poster="media/lab-kapak.jpg"
        group="Lab"
        bytes={140_000}
        variant="button"
        size="md"
        color="success"
        percent
        menu
        holdMs={400}
        menuItems={[{ label: "Paylaş", onSelect: () => { $shared++ } }]}
        labels={{ download: "Cebime al", downloading: "Alınıyor", paused: "Bekliyor", done: "Cebimde", pause: "Beklet", resume: "Devam", remove: "Sil" }}
        icons={{ done: star, retry: refresh }}
        motion={{ draw: false }}
        manager={offline()}
        onSave={() => { $saves++ }}
        onPhase={(p) => { $phase = p }}
        onRemove={(url) => { $removed = url.split("/").pop() ?? url }}
      />
      {/* variant="chip" size="sm": a small pill; motion={false}: no animation at all. */}
      <OfflineButton class="lab-chip" src={SPARE} title="Yedek" variant="chip" size="sm" motion={false} />
      {/* disabled: cannot be pressed (for example while the app is offline and the file is not saved yet). */}
      <OfflineButton class="lab-off" src={SPARE} title="Kapalı" disabled menu={false} />
    </div>
    <p class="lab-log">{`aşama: ${$phase} · başlatılan: ${$saves} · silinen: ${$removed} · paylaşılan: ${$shared}`}</p>
  </div>
}
