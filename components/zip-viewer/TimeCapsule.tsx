// TimeCapsule: the smallest fun ZipViewer — a time capsule packed in 2016, opened today. Press the button and the
// archive's folders and files appear; open one to read the letter, the song list or the predictions.
//
// What it shows:
// - `src` takes the archive's bytes (a Uint8Array, an ArrayBuffer or a Blob / File). Here we write a tiny zip in code,
//   so the example needs no file at all. The viewer reads the zip's directory in the browser; nothing is unpacked
//   until you open one file.
// - Folders that only a path implies ("2016/mektup.txt" → a "2016" folder) become real folders with a path back up.
// - Opening a file shows it in a FilePreview (text, JSON tree, CSV table…); "Back to the archive" returns.
// - `src` may be a function: until the capsule is opened it is null and the viewer draws nothing.
// When to use it: show what an uploaded or downloadable .zip holds before anyone unpacks it.
import { ZipViewer } from "march/files"
import { Button } from "march/ui"

// Writes a small zip whose entries are "stored" (method 0: the bytes as they are, no compression). Each entry is a
// local header + its bytes; the central directory lists them; the end record points at the directory. The CRC is
// left 0 here (the viewer does not check it; a real zip tool would write it).
function storedZip(files: [string, string][]): Uint8Array {
  const enc = new TextEncoder(), parts: Uint8Array[] = [], central: Uint8Array[] = []
  const le = (n: number, w: number) => { const a = new Uint8Array(w); for (let i = 0; i < w; i++) a[i] = (n >>> (8 * i)) & 255; return a }
  const date = ((2016 - 1980) << 9) | (6 << 5) | 21, time = (14 << 11) | (5 << 5) // 21 June 2016, 14:05 (DOS format)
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

const CAPSULE = storedZip([
  ["oku-beni.md", "# Zaman kapsülü\n\n2026'da açılacak. Sakın erken açma!\n"],
  ["2016/mektup.txt", "Sevgili gelecekteki ben,\nHâlâ her sabah çay içiyor musun? Bisikleti tamir ettin mi?\n"],
  ["2016/sarki-listesi.csv", "şarkı,sanatçı\nYaz Gülü,Bir Grup\nGece Treni,Başka Grup\n"],
  ["2016/tahminler.json", JSON.stringify({ uçanArabalar: false, robotKedi: "belki", enSevdiğimRenk: "turuncu" }, null, 2)],
])

export function TimeCapsule() {
  let $open = false
  return <div sx={{ flex: "col", gap: 3 }}>
    {() => ($open ? null : <Button variant="primary" icon="lucide:gift" on:click={() => { $open = true }}>Kapsülü aç</Button>)}
    <ZipViewer src={() => ($open ? CAPSULE : null)} name="zaman-kapsulu-2016.zip" />
  </div>
}
