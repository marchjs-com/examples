// sticker.ts: a picture made on the spot for the SizeTarget examples, so no file has to be downloaded or licensed.
// It paints a large, detailed sticker on a canvas (gradients, rings and a word) and returns it as a PNG File. A PNG
// full of fine detail is big (a few MB), which gives SizeTarget something real to shrink.

/** Paints a `size` × `size` sticker with the word `text` and resolves with it as a PNG File named `name`. */
export function paintSticker(text: string, hue: number, size = 1600, name = "sticker.png"): Promise<File> {
  const c = document.createElement("canvas")
  c.width = size; c.height = size
  const g = c.getContext("2d")!
  // A diagonal gradient in two hues as the background.
  const bg = g.createLinearGradient(0, 0, size, size)
  bg.addColorStop(0, `hsl(${hue} 85% 60%)`); bg.addColorStop(1, `hsl(${(hue + 120) % 360} 80% 35%)`)
  g.fillStyle = bg; g.fillRect(0, 0, size, size)
  // Many thin rings: fine detail that a lossless PNG stores at full cost and a JPEG / WebP compresses well.
  for (let i = 0; i < 220; i++) {
    g.strokeStyle = `hsl(${(hue + i * 7) % 360} 90% ${50 + (i % 5) * 8}% / .35)`
    g.lineWidth = 1 + (i % 3)
    g.beginPath(); g.arc((i * 97) % size, (i * 61) % size, 20 + (i % 40) * 6, 0, Math.PI * 2); g.stroke()
  }
  // The word in the middle, white with a soft shadow.
  g.font = `900 ${Math.round(size / 6)}px system-ui, sans-serif`
  g.textAlign = "center"; g.textBaseline = "middle"
  g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = size / 40
  g.fillStyle = "white"; g.fillText(text, size / 2, size / 2)
  return new Promise((done) => c.toBlob((b) => done(new File([b!], name, { type: "image/png" })), "image/png"))
}
