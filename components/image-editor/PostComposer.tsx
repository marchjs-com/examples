import { ImageEditor, formatFileSize } from "march/photo"
import { Button, Card, Picture, Segmented, Textarea } from "march/ui"
import { samplePhoto, type SampleId } from "march/image/samples"

// PostComposer: choose a sample photo, crop it to 4:5, edit it with a filter and light, press the editor's Done button
// and a preview card with the caption appears. The card shows the file's real size, so you see what will be uploaded
// before you upload it. "Yeniden düzenle" (edit again) goes back to the editor.
// Use this pattern for a post or story flow: the editor produces the final file, and your page decides what to do with it.
const SAMPLES: { value: SampleId; label: string }[] = [
  { value: "food", label: "Kahvaltı" }, { value: "landscape", label: "Gün batımı" },
  { value: "city", label: "Şehir" }, { value: "portrait", label: "Portre" },
]
// A small cache: each sample photo is built once and reused when you switch back to it, so the editor gets the same
// object again instead of a fresh copy.
const photos = new Map<SampleId, ReturnType<typeof samplePhoto>>()
const photo = (id: SampleId) => { let c = photos.get(id); if (!c) { c = samplePhoto(id, 1080); photos.set(id, c) } return c }

export function PostComposer() {
  // Reactive state: the chosen sample, the caption, and the finished post (the image's object URL and its readable
  // size) or null while the user is still editing.
  let $sample: SampleId = "food"
  let $caption = "Pazar kahvaltısı"
  let $post: { url: string; size: string } | null = null
  // Done: turn the Blob into an object URL for the preview and format its size ("84 KB"). The old URL is released first.
  const finish = (blob: Blob) => { if ($post) URL.revokeObjectURL($post.url); $post = { url: URL.createObjectURL(blob), size: formatFileSize(blob.size) } }
  // Edit again: release the URL and clear the post, so the editor comes back.
  const again = () => { if ($post) URL.revokeObjectURL($post.url); $post = null }
  return <div sx={{ flex: "col", gap: 3, w: "md" }}>
    {/* A function child is re-run when the `$` values it reads change. It shows EITHER the preview card OR the editor. */}
    {() => {
      const post = $post
      if (post) return <Card>
        <div sx={{ flex: "col", gap: 2 }}>
          {/* The edited photo; loading="eager" loads it at once because it is already in memory. */}
          <Picture src={post.url} alt={$caption || "Gönderi fotoğrafı"} loading="eager" />
          <span>{$caption}</span>
          <div sx={{ flex: ["row", "between", "center"], gap: 2 }}>
            <span sx={{ text: "sm", color: "muted" }}>Yüklenecek: {post.size}</span>
            <Button variant="ghost" on:click={again}>Yeniden düzenle</Button>
          </div>
        </div>
      </Card>
      // Reading $sample here (not inside the JSX below) makes this function re-run when the sample changes, which
      // rebuilds the editor for the new photo.
      const id = $sample
      return <div sx={{ flex: "col", gap: 2 }}>
        <Segmented options={SAMPLES} bind:value={$sample} aria-label="Örnek fotoğraf" />
        {/* The editor: aspect={4 / 5} fixes the crop to a portrait post. output sets the exported file: a JPEG at 85 %
            quality, 1080 px wide. onDone gets the Blob when the user presses Done. */}
        <ImageEditor src={photo(id)} aspect={4 / 5} output={{ type: "image/jpeg", quality: 0.85, width: 1080 }}
          alt="Gönderi fotoğrafı" onDone={finish} />
      </div>
    }}
    {/* The caption is outside the function child, so typing in it never rebuilds the editor. */}
    <Textarea bind:value={$caption} rows={2} placeholder="Bir açıklama yaz…" aria-label="Açıklama" />
  </div>
}
