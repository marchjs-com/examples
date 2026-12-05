// SupportTicket: a real "open a support ticket" form. People describe the problem and attach screenshots, logs or a
// PDF invoice; a link to the broken page can be pasted straight into the zone and becomes a link attachment.
//
// What it shows:
// - accept + maxSize: the zone itself refuses a wrong type or a file that is too big and says why in its live region;
//   onReject tells us too, so we can keep a short warning under the form.
// - paste="page": a screenshot pasted anywhere on the page (Ctrl / ⌘ + V) is attached. A paste into another field
//   (the subject below) stays that field's: the zone never steals text typed into an input.
// - onUrl: an http(s) address alone becomes a link; any other text is ignored because there is no onText.
// - size="sm": the one-row zone, which fits a form better than the tall one.
// - The Browse button keeps dropping from being the only way in (keyboard and screen reader users need it).
// When to use it: attachments in a form, a chat composer, a bug report.
import { DropZone } from "march/files"
import { Button, Card, Field, TextInput, Chip } from "march/ui"

// One attachment: a file we keep, or a link that was pasted.
type Attachment = { id: number; name: string; kind: "file" | "link" }

export function SupportTicket() {
  let $subject = ""
  let $items: Attachment[] = []
  let $warning = ""
  let $sent = ""
  let nextId = 1
  const add = (name: string, kind: Attachment["kind"]) => { $items = [...$items, { id: nextId++, name, kind }] }
  return <Card title="Destek talebi" subtitle="Ortalama yanıt süresi: 2 saat">
    <div sx={{ flex: "col", gap: 3 }}>
      <Field label="Konu"><TextInput bind:value={$subject} placeholder="Ödeme sayfası açılmıyor" /></Field>
      {/* The attachments zone: images, PDFs and logs up to 5 MB; links pasted into it become link attachments. */}
      <DropZone size="sm" accept="image/*,.pdf,.txt,.log" maxSize={5_000_000} paste="page"
        labels={{ title: "Ekran görüntüsü, günlük ya da PDF ekle", hint: "Ekran görüntüsünü sayfada Ctrl + V ile yapıştırabilirsin", browse: "Dosya seç" }}
        onFiles={(files: File[]) => { files.forEach((f) => add(f.name, "file")); $warning = "" }}
        onUrl={(url: string) => add(url, "link")}
        onReject={(files: File[], reason: "type" | "size") => {
          $warning = reason === "type" ? `${files[0]?.name}: bu türde dosya eklenemez` : `${files[0]?.name}: 5 MB'tan büyük`
        }} />
      {/* What is attached so far: a Chip per item, with a remove button (onRemove) that has its own accessible name. */}
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        {() => $items.map((it) => <Chip size="sm" icon={it.kind === "link" ? "lucide:link" : "lucide:paperclip"}
          removeLabel={`${it.name} ekini kaldır`} onRemove={() => { $items = $items.filter((x) => x.id !== it.id) }}>{it.name}</Chip>)}
      </div>
      <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $warning}</p>
      <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
        <Button variant="primary" icon="lucide:send" disabled={!$subject}
          on:click={() => { $sent = `Talep gönderildi: “${$subject}”, ${$items.length} ek`; $items = []; $subject = "" }}>Gönder</Button>
        <span sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $sent}</span>
      </div>
    </div>
  </Card>
}
