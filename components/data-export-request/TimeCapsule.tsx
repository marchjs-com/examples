// TimeCapsule: the smallest useful DataExportRequest — a journaling app's "take my memories with me" button. Three
// kinds of memories, one format (an HTML archive you can open in any browser), and an archive that is ready at once.
//
// What it shows:
// - `categories` is the only required prop: each one has an id, a label and (optionally) a size in bytes. Every
//   category is picked by default; "Everything" turns mixed when some are left out, and the total size follows.
// - `formats={["html"]}` offers a single format: the choice still shows what it is for, so people know what they get.
// - DataExportRequest is UI only. onRequest is your hook; whatever it resolves becomes the current request. Here it
//   resolves a request that is already "ready", so the panel jumps straight to Download.
// When to use it: any app that holds personal data (KVKK / GDPR give people the right to a copy).
import { DataExportRequest } from "march/account"

const DAY = 864e5

export function TimeCapsule() {
  // What the last hook did, shown under the panel.
  let $note = ""
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "34rem" }}>
    {/* The categories: the sizes are shown next to each name and summed under the list. */}
    <DataExportRequest
      categories={[
        { id: "notes", label: "Günlük notları", size: 3_400_000, hint: "1.204 not, 2019'dan beri" },
        { id: "photos", label: "Fotoğraflar", size: 820_000_000 },
        { id: "voice", label: "Ses kayıtları", size: 96_000_000 },
      ]}
      formats={["html"]}
      // The hook gets { categories, format }. It can return a promise: the button is busy until it settles, and a
      // rejection shows its message under the form. Here the archive is ready at once and stays for 3 days.
      onRequest={(choice) => ({ id: "capsule", status: "ready", format: choice.format, size: 919_400_000, requestedAt: Date.now(), expiresAt: Date.now() + 3 * DAY })}
      // Download is also a hook: start the real download (a signed URL from your server) here.
      onDownload={() => { $note = "Zaman kapsülün indiriliyor…" }} />
    <p sx={{ text: "sm", color: "muted" }}>{() => $note || "Hepsi seçili; birini bırakıp Verilerimi iste'ye bas."}</p>
  </div>
}
