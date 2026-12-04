// StickerShrink: the creative-simple SizeTarget example. A big sticker is painted on a canvas (sticker.ts) and handed
// to SizeTarget, which is set to the "chat image" target (1 MB): press Compress and watch the gauge glide under the
// target tick, then drag the before / after slider to see that the picture still looks the same.
// Props shown here: file (a File or Blob to start with), target (the id of one of the built-in presets).
// How to use it as a reference: SizeTarget needs no other setup; give it a file, or leave `file` out and let the person
// drop or choose one.
import { SizeTarget } from "march/library"
import { paintSticker } from "./sticker.ts"

export function StickerShrink() {
  // The sticker is painted once, asynchronously; until then SizeTarget shows its empty drop zone.
  let $file: File | null = null
  void paintSticker("HADİ!", 320).then((f) => { $file = f })
  // target="chat-image": the 1 MB preset of the built-in list (messaging 16 MB, e-mail 25 MB, chat image 1 MB, web
  // image 200 KB, custom). Presets meant for another kind of file are hidden automatically.
  return <SizeTarget file={$file} target="chat-image" />
}
