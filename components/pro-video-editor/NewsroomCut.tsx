import { ProVideoEditor, type ProEditorApi } from "march/components/video/pro-video-editor"
import { studio, emptyProject, addTrack, addClip, addMedia, addMarker, timecode } from "march/studio/core"
import { vfxEffects, vfxEffectList } from "march/studio/vfx"
import "march/vfx/filters/film-8mm"
import { Badge, Button } from "march/ui"
import { appUrl } from "march/base"
import { onCleanup } from "march"

// NewsroomCut: the evening news package, edited against the clock in a newsroom.
// The bins come organised by the archive team (project.ext.bins: "Röportaj", "Ara görüntü", a smart collection of
// A-camera shots), the package has a hard 15-second slot (a badge in the top bar turns red past it), and the producer
// wants one-click buttons: "Söz ekle" drops the interview bite in at the playhead (a three-point insert of 8–10 s of
// the source), "Söz yaz" overwrites instead. The Effects panel offers the one look the channel allows (film-8mm for
// archive footage). Every edit is one studio operation: onChange could send it to a co-editor's editor.
// Use this pattern to put the pro editor into a product: stocked bins, house rules in the top bar, your own buttons
// that call the pro api (insert / overwrite / loadSource).
export function NewsroomCut() {
  let p = emptyProject({ name: "Akşam bülteni · Liman", fps: 25, width: 1280, height: 720 })
  p = addMedia(p, { id: "bite", src: appUrl("media/video.webm"), kind: "video", duration: 12, name: "Röportaj: liman müdürü", meta: { camera: "A", scene: "1" } })
  p = addMedia(p, { id: "sea", src: appUrl("media/hadi-waves.webm"), kind: "video", duration: 8, name: "Ara: dalgalar", meta: { camera: "B", scene: "2" } })
  p = addMedia(p, { id: "music", src: appUrl("media/melody.wav"), kind: "audio", duration: 21, name: "Jenerik müziği" })
  p = addTrack(p, { id: "v1", kind: "video", name: "V1" })
  p = addTrack(p, { id: "a1", kind: "audio", name: "A1" })
  p = addTrack(p, { id: "a2", kind: "audio", name: "Müzik" })
  p = addClip(p, { track: "v1", start: 0, in: 1, out: 5, sourceDuration: 8, source: { media: "sea" }, name: "Açılış: liman" })
  p = addClip(p, { track: "a2", start: 0, in: 0, out: 6, sourceDuration: 21, source: { media: "music" }, name: "Jenerik", fadeOut: { length: 1.5 } })
  p = addMarker(p, { time: 4, label: "Söz girer", kind: "cue" })
  // The bins are plain JSON under project.ext.bins (march/video/pro/bins): folders, items, smart collections.
  p = { ...p, ext: { bins: {
    bins: [
      { id: "root", name: "Bülten", items: [] },
      { id: "interviews", name: "Röportaj", parent: "root", color: "cat-2", items: ["bite"] },
      { id: "broll", name: "Ara görüntü", parent: "root", color: "cat-5", items: ["sea", "music"] },
    ],
    items: [
      { id: "bite", kind: "media", ref: "bite", name: "Röportaj: liman müdürü", label: "cat-2", rating: 5, meta: { camera: "A" } },
      { id: "sea", kind: "media", ref: "sea", name: "Ara: dalgalar", meta: { camera: "B" } },
      { id: "music", kind: "media", ref: "music", name: "Jenerik müziği" },
    ],
    smart: [{ id: "a-cam", name: "A kamerası", match: "all", rules: [{ field: "meta.camera", op: "is", value: "A" }] }],
  } } }
  const s = studio(p)
  s.setPlayhead(4)
  const fx = vfxEffects({ quality: 0.75 })
  onCleanup(() => fx.dispose())
  // The pro api arrives in onReady; the top bar buttons use it.
  let api: ProEditorApi | null = null
  const bite = (how: "insert" | "overwrite") => {
    if (!api) return
    api.loadSource("bite")
    api[how]({ sourceIn: 8, sourceOut: 10 })
  }
  return <div sx={{ p: 3 }}>
    {/* topStart / topEnd: slots in VideoEditor's top bar. The badge reads the studio's duration live. labels: the
        pro panels' tab names and the buttons, in the newsroom's words. panel="bins": the archive opens first. */}
    <ProVideoEditor studio={s} effects={{ list: vfxEffectList, render: fx }} panel="bins"
      topStart={<Badge size="xs" tone={() => (s.duration() > 15 ? "danger" : "success")}>{() => `${timecode(s.duration(), 25).slice(3, 8)} / 00:15`}</Badge>}
      topEnd={<span sx={{ flex: "row", gap: 1 }}>
        <Button size="sm" variant="secondary" class="my-insert" on:click={() => bite("insert")}>Söz ekle</Button>
        <Button size="sm" variant="ghost" class="my-overwrite" on:click={() => bite("overwrite")}>Söz yaz</Button>
      </span>}
      labels={{ bins: "Arşiv", source: "Kaynak", export: "Yayına gönder" }}
      onReady={(a) => { api = a }} onChange={(op) => console.info("edit", op.op)} />
  </div>
}
