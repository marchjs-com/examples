import { openMediaPicker } from "march/library"
import { Button, Card, Picture } from "march/ui"
import { createMediaLibrary, type MediaAsset } from "march/media-lib"

// ProfilePhoto: the real-life MediaLibrary example, the "change your profile photo" button of a settings page.
// What it shows: the library does not have to sit on the page. `openMediaPicker` opens it in a dialog, waits for the
// person to choose, and gives the chosen assets back as a promise, so the whole flow is one `await`.
// Props / APIs shown here: openMediaPicker(library, { kind, title }) (the dialog; it can also take `multiple`),
// createMediaLibrary (memory store), MediaAsset (the chosen item: name, thumb...), and Picture with a fallback.
// How to use it as a reference: copy the `change` function for any "pick a picture from my library" button.
// Choosing one picture gives a one-item list, an empty list means the dialog was closed without choosing.

// An in-memory library that holds the four sample portraits below.
const lib = createMediaLibrary({ store: "memory", name: "profile-photos" })
// Paints a simple portrait (a head and shoulders silhouette with a letter on it) in one hue and returns it as a blob.
const portrait = (hue: number, letter: string): Promise<Blob> => new Promise((done) => {
  const c = document.createElement("canvas")
  c.width = 480; c.height = 480
  const g = c.getContext("2d")!
  g.fillStyle = `hsl(${hue} 70% 55%)`; g.fillRect(0, 0, 480, 480)
  g.fillStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.arc(240, 190, 90, 0, Math.PI * 2); g.fill()
  g.beginPath(); g.ellipse(240, 470, 170, 150, 0, 0, Math.PI * 2); g.fill()
  g.fillStyle = `hsl(${hue} 60% 30%)`; g.font = "700 64px system-ui"; g.textAlign = "center"; g.fillText(letter, 240, 212)
  c.toBlob((b) => done(b!), "image/png")
})
// Fill the library on load. Two photos go to the folder "/Profil" and two to "/Tatil", so the picker's folder tree
// has something to browse. `folder` is a path in the library, not a real directory.
void (async () => {
  for (const [hue, l, folder] of [[210, "A", "/Profil"], [20, "B", "/Profil"], [150, "C", "/Tatil"], [300, "D", "/Tatil"]] as const)
    await lib.add(await portrait(hue, l), { name: `Fotoğraf ${l}.png`, folder })
})()

export function ProfilePhoto() {
  // The chosen photo, or null before anything is chosen. The view below reads it, so it updates on its own.
  let $photo: MediaAsset | null = null
  const change = async () => {
    // kind: "image" shows only pictures (no videos or sounds) in the dialog; title is the dialog's heading.
    // The default is multiple choice off, so the dialog returns at most one asset; [] when it was closed.
    const [chosen] = await openMediaPicker(lib, { kind: "image", title: "Profil fotoğrafı seç" })
    if (chosen) $photo = chosen
  }
  return <Card title="Profil" subtitle="Herkesin gördüğü fotoğraf">
    <div sx={{ flex: ["row", "center"], gap: 3 }}>
      {/* Picture takes accessors, so src and alt follow `$photo`. fit="cover" crops to the square; `fallback`
          (an emoji here) is shown while there is no source yet. */}
      <Picture src={() => $photo?.thumb} alt={() => $photo?.name ?? "Fotoğraf yok"} width={88} height={88} fit="cover" fallback="🙂" />
      <div sx={{ flex: "col", gap: 1 }}>
        <strong>Elif Yılmaz</strong>
        <small>{() => ($photo ? $photo.name : "Henüz fotoğraf yok")}</small>
        {/* The class name is a hook for the tests and for styling; the click opens the library dialog. */}
        <Button size="sm" class="change-photo" on:click={change}>Fotoğrafı değiştir</Button>
      </div>
    </div>
  </Card>
}
