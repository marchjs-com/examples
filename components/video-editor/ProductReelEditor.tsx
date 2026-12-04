import { VideoEditor, studio, emptyProject, addTrack, addClip, addMedia, timecode } from "march/studio"
import { vfxEffects, vfxEffectList } from "march/studio/vfx"
import "march/vfx/filters/film-8mm"
import "march/vfx/filters/comic"
import "march/vfx/filters/neon-glow"
import { Badge } from "march/ui"
import { appUrl } from "march/base"
import { onCleanup } from "march"

// ProductReelEditor: a shop's vertical reel editor, ready for the product team.
// The bin already holds the brand's clip and two product photos (press a tile to add it at the playhead, or drag it
// onto a lane). The reel is 9:16 with a lower-third price tag. The Effects panel offers exactly the looks the brand
// allows: only the march/vfx filters imported here appear in vfxEffectList. A badge in the top bar shows the reel's
// length against the 15-second limit; onExport would upload the file (here: no encoder is given, so the Export dialog
// explains what is missing; pass encoder={…} from march/studio/render's WebCodecs encoder in a real app).
// Use this pattern to wrap the editor in your product: a stocked bin, a whitelist of effects, a rule in the top bar.
export function ProductReelEditor() {
  let p = emptyProject({ name: "Yaz koleksiyonu", fps: 30, width: 1080, height: 1920 })
  p = addMedia(p, { id: "brand", src: appUrl("media/video.webm"), kind: "video", duration: 12, name: "Marka klibi", meta: { thumbnail: appUrl("media/cover-3.jpg") } })
  p = addMedia(p, { id: "shot1", src: appUrl("media/cover-1.jpg"), kind: "image", name: "Ürün 1" })
  p = addMedia(p, { id: "shot2", src: appUrl("media/cover-4.jpg"), kind: "image", name: "Ürün 2" })
  p = addTrack(p, { id: "tx", kind: "text" })
  p = addTrack(p, { id: "v", kind: "video" })
  p = addTrack(p, { id: "a", kind: "audio" })
  p = addClip(p, { track: "v", start: 0, in: 0, out: 6, sourceDuration: 12, source: { media: "brand" }, name: "Açılış", style: { fit: "cover" } })
  p = addClip(p, { track: "tx", start: 1, in: 0, out: 4, text: "Keten gömlek · 799 ₺", style: { size: 64, anchor: "bottom", align: "start", background: "#111827" } })
  // studio: our own session, so the top bar badge can read its length
  const s = studio(p)
  const fx = vfxEffects({ quality: 0.75 })
  onCleanup(() => fx.dispose())
  return <div sx={{ p: 3 }}>
    {/* imageDuration: a placed photo lasts 2 s. topEnd: a slot in the top bar (given the api). onExport: the finished file. */}
    <VideoEditor studio={s} effects={{ list: vfxEffectList, render: fx }} imageDuration={2} labels={{ export: "Yayınla" }}
      topEnd={<Badge size="xs" tone={() => (s.duration() > 15 ? "danger" : "success")}>{() => `${timecode(s.duration(), 30).slice(3, 8)} / 00:15`}</Badge>}
      onExport={(file) => console.info("upload", file.size, "bytes")} />
  </div>
}
