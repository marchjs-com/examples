import { CaptionSettings, captionPrefs } from "march/player"
import { Card } from "march/ui"

// CaptionSettingsLab: every CaptionSettings prop in one place, so you can see what each one changes and copy the line
// you need. CaptionSettings is a preferences panel where a viewer styles their own captions (color, size, edge, font,
// background, opacity, position) with a live preview. Use it next to any player that shows captions, so people who
// need larger or higher-contrast text can set it once.
//
// Props shown below: storageKey (shared name, or false for no saving), value, onChange, controls, preview (true, a
// text, or false), colors, backgrounds, fonts, reset (true, a text, or false), labels, class.
export function CaptionSettingsLab() {
  // captionPrefs(false) makes a preferences signal that is NOT saved anywhere; passing it as `value` lets the page
  // read and drive the settings itself.
  const own = captionPrefs(false)
  // The color last chosen in the first panel, reported by onChange ("—" until something is chosen).
  let $last = "—"
  return <div sx={{ cols: 2, gap: 3 }}>
    <Card title="Hepsi, kendi metinlerle">
      {/* 1. The full panel with custom choices.
          - storageKey: the name the preferences are saved under; every CaptionOverlay or panel using the same key
            shares them, and they survive a reload.
          - controls: which controls to show and in what order.
          - colors / backgrounds / fonts: replace the default choices ("sans" and "serif" are built-in names, the
            third font is a { value, label } pair).
          - preview: a text for the live preview ("Merhaba, kahve hazır." = "Hello, the coffee is ready."); true would
            use a default sentence, false removes the preview.
          - reset: the reset button's text ("Varsayılana dön" = "back to default").
          - labels: replace any text of the panel ("Yazı rengi" = "text color", "Altyazım" = "my captions", which also
            becomes the panel's accessible name).
          - onChange: receives the whole preferences object on every change. */}
      <CaptionSettings class="lab-all" storageKey="lab-capset" controls={["color", "size", "edge", "font", "background", "opacity", "position"]}
        colors={["#ffffff", "#fff35c", "#7dff9a"]} backgrounds={["#000000", "#0b2e6b"]} fonts={["sans", "serif", { value: "Georgia, serif", label: "Georgia" }]}
        preview="Merhaba, kahve hazır." reset="Varsayılana dön" labels={{ color: "Yazı rengi", title: "Altyazım" }}
        onChange={(p: { color: string }) => { $last = p.color }} />
      {/* The color last chosen above ("Son renk" = "last color"). */}
      <p class="lab-last">Son renk: {$last}</p>
    </Card>
    <Card title="Kendi sinyalim, kaydedilmez">
      {/* 2. Your own signal: value={own} makes the panel read and write that signal instead of storage. A single
          control, no preview and no reset button. */}
      <CaptionSettings class="lab-own" value={own} controls={["size"]} preview={false} reset={false} />
      {/* The page reads the same signal directly ("Boyut" = "size"): proof that value is a live two-way link. */}
      <p class="lab-size">Boyut: {() => own().size}</p>
      {/* 3. storageKey={false}: a panel with its own private, unsaved preferences; here only the position control,
          with the default preview. */}
      <CaptionSettings class="lab-local" storageKey={false} controls={["position"]} preview />
    </Card>
  </div>
}
