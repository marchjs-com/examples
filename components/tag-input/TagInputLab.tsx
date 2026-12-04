// TagInputLab: the full-featured TagInput example; it uses every prop at least once.
//
// Props shown here: bind:value / value + onChange; suggestions and our own row (renderOption); asynchronous search
// (search, debounce, minChars); delimiters, transform, validate; max + counter; duplicates and caseSensitive; color and
// colorOf; reorder; addOnBlur; size; renderTag, removeIcon; motion; labels; the events onAdd, onRemove, onInvalid,
// onFocus, onBlur; and state and identity: disabled, readonly, required, invalid, describedby, id, name, class,
// aria-label, placeholder.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// TagInputLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Field, Card } from "march/ui"
import { TagInput } from "march/entry"
import { trash } from "march/icons"

// Static suggestions: { value, label, hint }. `value` is what becomes the tag, `label` is shown in the list and `hint`
// is extra text that our own row (renderOption) draws on the right.
const skills = [{ value: "ts", label: "TypeScript", hint: "dil" }, { value: "css", label: "CSS", hint: "stil" }, { value: "rust", label: "Rust", hint: "dil" }, { value: "sql", label: "SQL", hint: "veri" }]
// Data for the asynchronous search: a fake server that answers after 120 ms with the cities that start with the query.
// `toLocaleLowerCase("tr")` keeps Turkish capitals (İ, I) matching correctly.
const cities = ["İstanbul", "İzmir", "Ankara", "Antalya", "Bursa", "Eskişehir", "Trabzon"]
const findCities = (q: string) => new Promise<string[]>((r) => setTimeout(() => r(cities.filter((c) => c.toLocaleLowerCase("tr").startsWith(q.toLocaleLowerCase("tr")))), 120))
// A map from a tag to a theme color token, used by `colorOf` below.
const palette: Record<string, "brand-orange" | "brand-blue" | "brand-green"> = { acil: "brand-orange", hata: "brand-blue", öneri: "brand-green" }

// A small helper that puts a caption above a group of controls.
const Section = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function TagInputLab() {
  // One signal per field below, plus a log of the last event and counters/focus state shown on the page.
  let $skills = ["ts"]
  let $log = "—"
  let $cities: string[] = []
  let $labels = ["acil", "hata"]
  let $codes = ["a1", "b2"]
  let $repeat = ["la", "la"]
  let $focus = "dışarıda"
  let $count = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <Section title="Öneriler, kendi satırı, kendi etiket içi, en çok 4 + sayaç, olaylar">
      {/* Skills with suggestions:
          - bind:value: two-way link to the list of tags; onChange runs after every change.
          - suggestions: the static list shown while typing; a chosen suggestion leaves the list.
          - max / counter: at most 4 tags, and a "3 / 4" counter; when full, the field becomes read-only.
          - color / size: every tag gets the "primary" color and the small size.
          - renderOption: draws a suggestion row ourselves (label left, hint right).
          - renderTag: draws the inside of a tag (here "1. ts"); the remove button stays.
          - onAdd / onRemove: report which tag came or went; onInvalid(tag, why, message) reports a refused tag, where
            `why` is "invalid", "duplicate" or "limit". */}
      <Field label="Beceriler">
        <TagInput bind:value={$skills} suggestions={skills} max={4} counter color="primary" size="sm"
          renderOption={(o: { label: string; hint?: unknown }) => <span sx={{ flex: ["row", "between"], gap: 2 }}><span>{o.label}</span><span sx={{ text: "xs", color: "muted" }}>{o.hint}</span></span>}
          renderTag={(t: string, i: number) => `${i + 1}. ${t}`}
          onAdd={(t: string) => { $log = `eklendi: ${t}` }} onRemove={(t: string) => { $log = `kaldırıldı: ${t}` }}
          onInvalid={(t: string, why: string, m: string) => { $log = `${why}: ${m}` }} onChange={() => $count++} />
      </Field>
      <span>Değer: {$skills.join(", ")} · {$log} · değişiklik: {$count}</span>
    </Section>
    <Section title="Eşzamansız arama, kendi metinler, alandan çıkınca eklemez, hareket kapalı">
      {/* Cities from a (fake) server:
          - search: a function that returns the options, or a promise of them; debounce waits 100 ms after typing and
            minChars={1} starts searching after one letter.
          - addOnBlur={false}: text left in the field is NOT turned into a tag when the focus leaves.
          - motion={false}: tags appear and leave without animation.
          - labels: every text the control writes (list states, announcements, button names, error messages); the
            ones that depend on a tag or a number are functions.
          - aria-label: the accessible name, since there is no visible label here. */}
      <TagInput aria-label="Şehirler" bind:value={$cities} search={findCities} debounce={100} minChars={1} addOnBlur={false} motion={false}
        labels={{ searching: "Aranıyor…", typeToSearch: "Bir harf yaz", enterToAdd: (t: string) => `Enter: "${t}" ekle`, added: (t: string) => `${t} eklendi`, removed: (t: string) => `${t} çıktı`, remove: (t: string) => `${t} etiketini sil`, tag: (t: string, i: number, n: number) => `${t} (${i}/${n})`, duplicate: (t: string) => `${t} zaten var`, limit: (n: number) => `En çok ${n}` }} />
      <span>Şehirler: {$cities.join(", ") || "—"}</span>
    </Section>
    <Section title="Renk etikete göre (colorOf), ayırıcı boşluk, dönüştürme, denetim, kaldırma ikonu, sıralama">
      {/* Labels with rules:
          - colorOf: a function from a tag to a color token (wins over `color`).
          - delimiters: a space or a comma finishes a tag (Enter always does).
          - transform: runs before the tag is added; here it trims and lowercases with the Turkish rules.
          - validate: returns true to accept, or a message to refuse; refused text stays in the field with the message.
          - removeIcon: replaces the "x" on each tag with an icon.
          - reorder: tags can be dragged, or moved with Alt / Ctrl + arrows. */}
      <TagInput aria-label="Etiketler" bind:value={$labels} colorOf={(t: string) => palette[t]} delimiters={[" ", ","]} reorder
        transform={(t: string) => t.trim().toLocaleLowerCase("tr")} validate={(t: string) => t.length >= 3 || "En az üç harf"} removeIcon={trash} />
      <span>Etiketler: {$labels.join(" · ")}</span>
    </Section>
    <Section title="Büyük / küçük harf ayrı, aynı etiket serbest, renk otomatik, hareket: yüksel">
      {/* Two small variants:
          - caseSensitive: "a1" and "A1" are different tags. color="auto": each tag gets a stable color of its own.
          - motion: { enter, exit, duration }: a tag rises in and scales out, over 260 ms (presets: fade, scale, rise,
            slide, pop, flip).
          - duplicates: the same tag may appear twice (normally it is refused). reorder={false} turns dragging off
            and removeIcon={false} removes the button (Backspace still removes the last tag). */}
      <TagInput aria-label="Kodlar" bind:value={$codes} caseSensitive color="auto" motion={{ enter: "rise", exit: "scale", duration: 260 }} />
      <TagInput aria-label="Nakarat" bind:value={$repeat} duplicates reorder={false} removeIcon={false} />
      <span>Kodlar: {$codes.join(" ")} · nakarat: {$repeat.join(" ")}</span>
    </Section>
    <Card m:theme="night">
      <Section title="Durum ve kimlik (koyu zemin)">
        {/* disabled cannot be used at all; readonly shows the tags but cannot change them. */}
        <TagInput aria-label="Kapalı etiketler" value={["kilitli"]} disabled />
        <TagInput aria-label="Salt okunur etiketler" value={["arşiv"]} readonly />
        {/* Form wiring: id and name (a hidden input carries the tags joined by commas), class for our own styling,
            required and invalid (sets aria-invalid), describedby (points to the hint below) and placeholder. onFocus and
            onBlur report whether the focus is inside the control. */}
        <TagInput aria-label="Zorunlu etiketler" id="lab-tags" name="tags" class="lab-tags" required invalid describedby="lab-tags-hint"
          placeholder="En az bir etiket" onFocus={() => $focus = "içeride"} onBlur={() => $focus = "dışarıda"} />
        <span id="lab-tags-hint" sx={{ text: "xs", color: "danger" }}>En az bir etiket gerekli · odak: {$focus}</span>
      </Section>
    </Card>
    {/* A reminder of the keyboard: Left moves into the tags, Alt or Ctrl + arrows move a tag, Backspace removes. */}
    <span sx={{ text: "xs", color: "muted" }}>Bir etikete ← ile geç · Alt / Ctrl + ← / → taşır · Backspace siler · sürükleyerek de sıralanır</span>
  </div>
}
