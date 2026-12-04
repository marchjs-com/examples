import { Toggle } from "march/ui"
import { ShareOutputs } from "march/library"
import { mediaLibrary } from "march/media-lib"
import { defineShareTemplate, mediaRecorderEncoder, type FitMode, type ShareOutput } from "march/media-lib/share"

// ShareOutputsLab: every ShareOutputs prop in one place, the full-featured reference example.
// Props shown here: source (a canvas), library (choose from / save to it), templates (built-in ids plus your own),
// bind:selected, bind:focus, bind:mode, bind:safeArea, background (the bar colour of "contain"), trim (a video's
// start and end), encoder (what records video outputs), shareText, onDone, onSave, labels (every text) and motion
// (settings, or false), plus class.
// Use it to look up a prop, to see which values the two-way bindings carry, and as the fixture
// ShareOutputsLab.test.tsx checks. The status line above the component prints every bound value live.

// A size of your own: id, label, group, pixel size and a file-size ceiling (maxBytes, 3 MB) the renderer tries to meet.
const SQUARE_HD = defineShareTemplate({ id: "square-hd", label: "Kare HD", group: "post", width: 2048, height: 2048, maxBytes: 3 * 1024 * 1024 })
// Every text of the component, replaced. Keys: root = the region name, source / empty / choose = the source frame and
// its "choose from library" button, focus / focusHint = the focal point's name and hint, mode / cover / contain /
// blurFill = the fit switch, safeArea, templates, story / post / covers / video / custom = the group titles,
// create = the main button ({0} becomes the number of ticked sizes), cancel, working, results, download, share,
// shareAll, save, saved, part = the name of a story part ({0} is its number), error.
const LABELS = {
  root: "Paylaşım tezgâhı", source: "Afiş", empty: "Önce bir afiş seç", choose: "Kitaplıktan al", focus: "odak", focusHint: "Noktayı yüzün üstüne getir",
  mode: "Yerleşim", cover: "Doldur", contain: "Sığdır", blurFill: "Bulanık", safeArea: "Güvenli alan", templates: "Boyutlar",
  story: "Hikâye", post: "Gönderi", covers: "Kapak", video: "Video", custom: "Gönder", create: "{0} dosya oluştur", cancel: "Dur",
  working: "Hazırlanıyor", results: "Hazır dosyalar", download: "İndir", share: "Paylaş", shareAll: "Hepsini paylaş",
  save: "Kitaplığa koy", saved: "Kitaplıkta", part: "Parça {0}", error: "Olmadı",
}

// The source picture: a smiling face painted on a green canvas. The face sits on the left third, which is why the
// focal point below starts at x = 0.3.
function face() {
  const cv = document.createElement("canvas")
  cv.width = 1400; cv.height = 900
  const g = cv.getContext("2d")!
  g.fillStyle = "#78be3a"
  g.fillRect(0, 0, 1400, 900)
  g.fillStyle = "#ffd27a"
  g.beginPath(); g.arc(420, 400, 230, 0, Math.PI * 2); g.fill()
  g.fillStyle = "#13233a"
  g.beginPath(); g.arc(350, 350, 26, 0, Math.PI * 2); g.arc(490, 350, 26, 0, Math.PI * 2); g.fill()
  return cv
}

export function ShareOutputsLab() {
  // The four two-way values. $selected: the ticked template ids. $focus: the focal point (0 to 1 on each axis).
  // $mode: the fit mode (cover, contain or blur-fill). $safe: whether the safe-area edges show.
  let $selected: readonly string[] = ["story", "post-square", "square-hd"]
  let $focus = { x: 0.3, y: 0.44 }
  let $mode: FitMode = "cover"
  let $safe = false
  // $still: the "Still" toggle turns every motion off. $log: the last thing onDone / onSave reported.
  let $still = false
  let $log = "henüz yok"
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The status line: the toggle for motion and a live printout of every bound value, so you can watch the
        bindings change while you click tiles, drag the focal point or switch the mode. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Toggle label="Hareketsiz" bind:value={$still} />
      <span sx={{ text: "sm" }}>seçili: {$selected.length} · kip: {$mode} · odak: {Math.round($focus.x * 100)}/{Math.round($focus.y * 100)} · güvenli: {$safe ? "açık" : "kapalı"} · son: {$log}</span>
    </div>
    {/* The component, one prop at a time:
        - source: the canvas above. library: the app's shared media library; it adds "choose from library" and
          "save to library" buttons.
        - templates: built-in ids (story, post-square, pin, cover-wide, short-video, email) and the SQUARE_HD of your own.
        - bind:selected / bind:focus / bind:mode / bind:safeArea: the four two-way values.
        - background: the colour of the bars when the mode is "contain". trim: for a video source, only seconds 0 to 30
          are used. encoder: the function that records video outputs (the browser's MediaRecorder here; the codec
          module can plug in a better one).
        - shareText: the title and text handed to the system share sheet.
        - onDone (after "create"): reports how many files; onSave (after "save to library"): reports it.
        - labels: the texts defined above.
        - motion: false when "Still" is on, otherwise settings: glide = the spring (stiffness, damping) the crops use
          when the focal point moves, results = how a finished file enters ("pop"). */}
    <ShareOutputs
      source={face()}
      library={mediaLibrary()}
      templates={["story", "post-square", "pin", "cover-wide", "short-video", "email", SQUARE_HD]}
      bind:selected={$selected}
      bind:focus={$focus}
      bind:mode={$mode}
      bind:safeArea={$safe}
      background="#13233a"
      trim={[0, 30]}
      encoder={mediaRecorderEncoder}
      shareText={{ title: "Gülen yüz", text: "Her boyutta" }}
      onDone={(outs: ShareOutput[]) => $log = `${outs.length} dosya`}
      onSave={() => $log = "kitaplığa kaydedildi"}
      labels={LABELS}
      motion={$still ? false : { glide:{ stiffness: 260, damping: 22 }, results: "pop" }}
      class="lab-share"
    />
  </div>
}
