// HomeworkInbox: a real teacher's screen. Each student handed in their project as a .zip; the teacher picks a student
// and looks inside the archive right there: the folder layout, the sizes, and any file opened in a preview. Nothing is
// downloaded or unpacked on the computer.
//
// What it shows:
// - `src` and `name` are functions of the picked student, so one ZipViewer shows each submission in turn (the
//   listing starts again at the archive's root).
// - The summary line says how many files there are and how big they are unpacked (read out politely).
// - view="list" (the default) gives rows with size and date, the best fit for checking a submission.
// When to use it: review uploads (homework, design handoffs, bug reports with logs) before accepting them.
import { ZipViewer } from "march/files"
import { Badge, Card, Segmented } from "march/ui"

// A tiny zip writer with "stored" entries (method 0, no compression; the CRC is left 0, the viewer does not check it).
function storedZip(files: [string, string][]): Uint8Array {
  const enc = new TextEncoder(), parts: Uint8Array[] = [], central: Uint8Array[] = []
  const le = (n: number, w: number) => { const a = new Uint8Array(w); for (let i = 0; i < w; i++) a[i] = (n >>> (8 * i)) & 255; return a }
  const date = ((2026 - 1980) << 9) | (12 << 5) | 4, time = (21 << 11) | (40 << 5)
  let offset = 0
  for (const [name, text] of files) {
    const nm = enc.encode(name), data = enc.encode(text)
    const local = [le(0x04034b50, 4), le(20, 2), le(0, 2), le(0, 2), le(time, 2), le(date, 2), le(0, 4), le(data.length, 4), le(data.length, 4), le(nm.length, 2), le(0, 2), nm, data]
    central.push(le(0x02014b50, 4), le(20, 2), le(20, 2), le(0, 2), le(0, 2), le(time, 2), le(date, 2), le(0, 4), le(data.length, 4), le(data.length, 4), le(nm.length, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 4), le(offset, 4), nm)
    for (const p of local) { parts.push(p); offset += p.length }
  }
  const size = central.reduce((s, p) => s + p.length, 0)
  const end = [le(0x06054b50, 4), le(0, 2), le(0, 2), le(files.length, 2), le(files.length, 2), le(size, 4), le(offset, 4), le(0, 2)]
  const all = [...parts, ...central, ...end], out = new Uint8Array(all.reduce((s, p) => s + p.length, 0))
  let at = 0
  for (const p of all) { out.set(p, at); at += p.length }
  return out
}

const SUBMISSIONS = [
  { id: "ece", student: "Ece Yılmaz", late: false, zip: storedZip([
    ["README.md", "# Hava durumu uygulaması\n\nÇalıştırmak için index.html dosyasını açın.\n"],
    ["index.html", "<!doctype html>\n<title>Hava</title>\n<script src=\"src/app.js\"></script>\n"],
    ["src/app.js", "const sehir = 'İzmir'\nconsole.log(`${sehir}: 24°C, güneşli`)\n"],
    ["src/stil.css", "body { font-family: sans-serif; background: #e0f2fe }\n"],
  ]) },
  { id: "mert", student: "Mert Demir", late: true, zip: storedZip([
    ["rapor.md", "# Rapor\n\nVeri setini temizledim, ortalama sıcaklık 18,4°C çıktı.\n"],
    ["veri/olcumler.csv", "gün,sıcaklık\nPzt,17\nSal,19\nÇar,18\nPer,20\nCum,18\n"],
    ["veri/ayarlar.json", JSON.stringify({ birim: "C", yuvarla: 1 }, null, 2)],
  ]) },
]

export function HomeworkInbox() {
  let $who = "ece"
  const current = () => SUBMISSIONS.find((x) => x.id === $who)!
  return <Card title="Proje teslimleri · 10-B" subtitle="Web programlama, 1. dönem ödevi"
    actions={[<Segmented size="sm" aria-label="Öğrenci" bind:value={$who} options={SUBMISSIONS.map((x) => ({ value: x.id, label: x.student }))} />]}>
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The submission's status next to the archive: plain data from our list. */}
      {() => (current().late ? <Badge tone="warn">Geç teslim</Badge> : <Badge tone="success">Zamanında</Badge>)}
      <ZipViewer src={() => current().zip} name={() => `${current().id}-proje.zip`} />
    </div>
  </Card>
}
