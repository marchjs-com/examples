import { CompareVideo } from "march/video"

// ColorGrade: before and after a colour grade, one over the other with a divider you drag. The second video follows
// the first (play, pause, rate, seek; drift is corrected), and the one bar under them plays and scrubs both.
// Use this pattern to show an edit, a filter, an upscale or a compression setting.
export function ColorGrade() {
  // before / after: { src, poster?, label? }. Here both are the same file and the "after" gets a CSS filter (a stand-in
  // for a graded export). loop: both loop together.
  return <div class="grade-demo">
    <style>{".grade-demo .m-cv-pane:last-child video { filter: saturate(1.7) contrast(1.15) hue-rotate(-14deg); }"}</style>
    <CompareVideo before={{ src: "/media/video.webm", label: "Ham" }} after={{ src: "/media/video.webm", label: "Renkli" }} loop />
  </div>
}
