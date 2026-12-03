import { ImageEditor, QUICK_ADJUSTMENTS, formatFileSize, type EditorAdjustment, type EditorTool, type ImageEditorState } from "march/photo"
import { Segmented, Toggle } from "march/ui"
import { LOOKS, type Look } from "march/image/looks"
import { saturation } from "march/image/ops/saturation"
import { contrast } from "march/image/ops/contrast"
import { vignette, VIGNETTE } from "march/image/ops/vignette"
import { samplePhoto } from "march/image/samples"

// ImageEditorLab: every ImageEditor prop in one place, so you can see what each one changes and copy the line you need.
// ImageEditor is a complete photo editor built from the photo parts: crop, filter, adjust, then Done. The edit is a list
// of operations (non-destructive), so the original is never touched. Use it for avatars, posts and uploads.
//
// Props shown below: the variant, the steps (tools), the first step (start), the aspect, the shape, your own list of
// looks, the adjustments (three of the built-in ones plus our own vignette), the output file, the size estimate (size),
// the starting edit (initial), events (onDone, onCancel, onChange), motion, the description (alt), your own texts
// (labels) and class. When the first step or the shape changes, the editor is rebuilt.
// (labels.title also exists: when given, the heading is always that text instead of the step's name. It is left out here
// so you can see the step names.)

const PHOTO = samplePhoto("landscape", 1200)
// Your own look, made from two operations: more colour (saturation) and a bit more contrast.
const POP: Look = { id: "pop", label: "Canlı", ops: [saturation(30), contrast(12)] }
// Your own list of looks: four of the built-in ones plus ours.
const MY_LOOKS: Look[] = [...LOOKS.filter((l) => ["warm", "cool", "noir", "film"].includes(l.id)), POP]
// Your own adjustment: id and label name it, def is its neutral value, make builds the operation from the slider value,
// and key says which parameter of the operation the slider writes.
const VIGNETTE_ADJ: EditorAdjustment = { id: "vignette", label: "Vinyet", def: VIGNETTE, make: (v) => vignette(v), key: "amount" }
// The adjustment list: three of the built-in quick adjustments, then ours.
const MY_ADJUSTMENTS: EditorAdjustment[] = [...QUICK_ADJUSTMENTS.filter((a) => ["exposure", "contrast", "warmth"].includes(a.id)), VIGNETTE_ADJ]
// Your own texts, in Turkish: the editor's name, the Done and Cancel buttons, the three step names, the step list's name,
// the size word, the busy text, and renamed adjustments.
const LABELS = {
  editor: "Fotoğraf stüdyosu", done: "Kaydet", cancel: "Vazgeç", crop: "Kes", filter: "Stil", adjust: "Işık",
  tools: "Düzenleme adımları", size: "yaklaşık", working: "Kaydediliyor…", adjustments: { exposure: "Parlaklık", warmth: "Sıcaklık" },
}
const TOOLS: EditorTool[] = ["crop", "filter", "adjust"]

export function ImageEditorLab() {
  // Reactive state. $start and $shape are the two settings that rebuild the editor; $motion switches the slide animation.
  let $start = "crop" as EditorTool
  let $shape = "rect" as "rect" | "circle"
  let $motion = true
  // The event log: how many edits, what the latest state was, what the saved file was and how many times it was cancelled.
  let $changes = 0
  let $state = "—"
  let $saved = "yok"
  let $cancels = 0
  // onChange receives the operation list and the editor state (the picked look and its strength). We count the call and
  // show the look and strength ("görünüm yok" = no look).
  const onChange = (_ops: unknown[], s: ImageEditorState) => { $changes++; $state = `${s.look ?? "görünüm yok"} %${s.strength}` }
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The controls: the first step, the shape and the motion switch. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Segmented options={[{ value: "crop", label: "Kesle başla" }, { value: "filter", label: "Stille başla" }, { value: "adjust", label: "Işıkla başla" }]} bind:value={$start} aria-label="İlk adım" />
      <Segmented options={[{ value: "rect", label: "Dikdörtgen" }, { value: "circle", label: "Daire" }]} bind:value={$shape} aria-label="Biçim" />
      <Toggle label="Hareket" bind:value={$motion} />
    </div>
    {/* A function child: it reads $start and $shape (copied into plain constants here), so it runs again and builds a new
        editor when either one changes. $motion is read inside the props instead, so it only updates the existing editor. */}
    {() => {
      const start = $start, shape = $shape
      /* The editor, one line per prop:
         - src: the photo. variant="quick": the profile / post flow, one step at a time.
         - tools / start: which steps exist and which one opens first.
         - aspect: the crop's width / height (16:9 for a rectangle, free for a circle). shape: "rect" or "circle".
         - looks / adjustments: our own lists instead of the built-in ones.
         - output: the exported file (WebP, quality 0.8, 1080 px wide). size: show the predicted file size.
         - initial: the edit it opens with (a look at 60 % and a little more exposure).
         - onDone: the Blob when the user presses Done; onCancel: Cancel was pressed; onChange: the edit changed.
         - motion: the panels slide. alt describes the photo. labels: your own texts. class: the hook the tests use. */
      return <ImageEditor
        src={PHOTO}
        variant="quick"
        tools={TOOLS}
        start={start}
        aspect={shape === "circle" ? null : 16 / 9}
        shape={shape}
        looks={MY_LOOKS}
        adjustments={MY_ADJUSTMENTS}
        output={{ type: "image/webp", quality: 0.8, width: 1080 }}
        size
        initial={{ look: "warm", strength: 60, adjust: { exposure: 0.3 } }}
        onDone={(blob: Blob) => $saved = `${blob.type} ${formatFileSize(blob.size)}`}
        onCancel={() => $cancels++}
        onChange={onChange}
        motion={$motion}
        alt="Gün batımında göl ve tepeler"
        labels={LABELS}
        class="lab-editor" />
    }}
    {/* The log: "değişiklik" = edits, "durum" = state, "kaydedilen" = saved file, "vazgeçildi" = cancelled. */}
    <span sx={{ text: "sm" }}>değişiklik: {$changes} · durum: {$state} · kaydedilen: {$saved} · vazgeçildi: {$cancels}</span>
  </div>
}
