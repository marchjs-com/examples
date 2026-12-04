// MentionInputLab: the full-featured MentionInput example; it uses every prop at least once.
//
// Props shown here: bind:value / onChange; triggers (char, items, search, renderOption, color, minChars, labelOf);
// rows, autosize, debounce, limit, suffix, highlight, motion, labels; the events onMention, onTextChange, onFocus,
// onBlur; and state and identity: disabled, readonly, required, invalid, describedby, id, name, class, aria-label,
// placeholder.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// MentionInputLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Field, Card, Avatar } from "march/ui"
import { MentionInput, mentionMarkup, type MentionValue, type Mention } from "march/entry"

// Sample data for the suggestion lists. Each item needs an `id` and a `label` (the text the token will show);
// `hint` is extra text our own row can draw, and `disabled: true` makes an item visible but not pickable.
const people = ["Ayşe Yılmaz", "Ali Kaya", "Bora Can", "Deniz Ak", "Elif Şahin", "Emre Öz", "Zeynep Aydın", "Can Er", "Ece Tan", "Ufuk Su"]
  .map((label, i) => ({ id: i + 1, label, hint: `@${label.split(" ")[0]!.toLocaleLowerCase("tr")}`, disabled: label === "Ufuk Su" }))
const topics = ["haber", "tasarım", "yazılım", "etkinlik", "duyuru"].map((label) => ({ id: label, label }))
const emojis = [{ id: "smile", label: "gülümse" }, { id: "party", label: "kutla" }, { id: "fire", label: "ateş" }]
// A fake server search used by the "@" trigger: it answers after 120 ms with the people whose name contains the query.
// `toLocaleLowerCase("tr")` keeps Turkish letters (İ, ı) matching correctly. It returns a promise, so the list shows a
// "searching" line first.
const findPeople = (q: string) => new Promise<typeof people>((r) => setTimeout(() => r(people.filter((p) => p.label.toLocaleLowerCase("tr").includes(q.toLocaleLowerCase("tr")))), 120))

// Unions live outside JSX: the March compiler reads `|` in a JSX expression as a pipe.
type Item = { id: string | number; label: string }

// A small helper that puts a caption above a group of controls.
const Section = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function MentionInputLab() {
  // The value is { text, mentions }: the plain text plus one entry per token with its trigger, id, label and the
  // start / end position in the text. The starting value already contains one "@Bora Can" token (characters 8 to 17).
  let $post: MentionValue = { text: "Merhaba @Bora Can ", mentions: [{ trigger: "@", id: 3, label: "Bora Can", start: 8, end: 17 }] }
  // What the callbacks report, shown on the page: the last mention, the plain text, how often the value changed.
  let $last = "—"
  let $plain = ""
  let $changes = 0
  // A second, quiet value for the field without highlight; and the focus state of the third group.
  let $quiet: MentionValue = { text: "", mentions: [] }
  let $focus = "dışarıda"
  return <div sx={{ flex: "col", gap: 3 }}>
    <Section title="Üç tetikleyici: @ eşzamansız + kendi satırı, # sabit + renk, : en az bir harf + labelOf; limit, debounce, olaylar">
      {/* The main field, prop group by prop group:
          - bind:value: two-way link to the { text, mentions } value above; onChange runs after every change.
          - rows: starting height in lines (the field grows with its text, `autosize` defaults to on).
          - limit: show at most 5 suggestions; debounce: wait 100 ms after typing before the async search runs.
          - placeholder: the hint inside the empty field.
          - triggers: one entry per character that opens a list.
              "@" uses `search` (asynchronous, here a fake server call) and `renderOption` to draw each row with an
              Avatar; "#" uses static `items` and `color` (the token's tint, a theme color token); ":" uses
              `minChars: 1` (the list opens only after one letter) and `labelOf`, which decides the text that goes
              into the document after the trigger (here "smile:" so the token reads ":smile:").
          - labels: replaces the built-in texts: the "searching" line, the "no results" line and the failure message.
          - onMention: gets { trigger, label, start, end, ... } each time a token is added;
            onTextChange: gets the plain text. */}
      <Field label="Gönderi">
        <MentionInput bind:value={$post} rows={3} limit={5} debounce={100} placeholder="@ kişi, # konu, : ifade"
          triggers={[
            { char: "@", search: findPeople, renderOption: (p: { label: string; hint?: unknown }) => <span sx={{ flex: "row", gap: 2 }}><Avatar name={p.label} size="xs" /><span>{p.label}</span></span> },
            { char: "#", items: topics, color: "brand-green" },
            { char: ":", items: emojis, minChars: 1, color: "brand-orange", labelOf: (e: Item) => `${e.id}:` },
          ]}
          labels={{ searching: "Aranıyor…", noResults: "Kimse yok", searchFailed: (m: string) => `Arama olmadı: ${m}` }}
          onMention={(m: Mention) => { $last = `${m.trigger}${m.label} (${m.start}–${m.end})` }}
          onTextChange={(t: string) => { $plain = t }} onChange={() => $changes++} />
      </Field>
      {/* Visible output: the last token, the number of changes, the stored markup written by `mentionMarkup`
          (tokens as @[label](id)) and the plain text. */}
      <span>Son anılan: {$last} · değişiklik: {$changes}</span>
      <span sx={{ text: ["xs", "mono"] }}>{mentionMarkup($post)}</span>
      <span sx={{ text: "xs", color: "muted" }}>Düz metin: {$plain || $post.text}</span>
    </Section>
    <Section title="Vurgusuz, sonrasında boşluk yok, hareket kapalı, büyümez">
      {/* A plain variant: highlight={false} draws no pill layer (the text stays plain, tokens are still tracked),
          suffix="" adds nothing after a picked token, motion={false} skips the fade-in of a new token, and
          autosize={false} keeps the field at rows={2}. aria-label names the field for screen readers. */}
      <MentionInput aria-label="Sade alan" bind:value={$quiet} highlight={false} suffix="" motion={false} autosize={false} rows={2}
        triggers={[{ char: "@", items: people }]} />
      <span>Belirteç sayısı: {$quiet.mentions.length}</span>
    </Section>
    <Card m:theme="night">
      <Section title="Durum ve kimlik (koyu zemin)">
        {/* States: disabled cannot be edited or focused; readonly can be focused and read but not changed. */}
        <MentionInput aria-label="Kapalı not" value={{ text: "kilitli @Ali Kaya", mentions: [{ trigger: "@", id: 2, label: "Ali Kaya", start: 8, end: 17 }] }} disabled />
        <MentionInput aria-label="Salt okunur not" value={{ text: "yalnız okunur", mentions: [] }} readonly />
        {/* Identity and form wiring: id and name for labels and form submission, class for our own styling,
            required and invalid set the matching attributes (invalid also sets aria-invalid), describedby points to
            the hint below it, and onFocus / onBlur report the focus. */}
        <MentionInput aria-label="Zorunlu not" id="lab-note" name="note" class="lab-note" required invalid describedby="lab-note-hint"
          onFocus={() => $focus = "içeride"} onBlur={() => $focus = "dışarıda"} />
        <span id="lab-note-hint" sx={{ text: "xs", color: "danger" }}>Not gerekli · odak: {$focus}</span>
      </Section>
    </Card>
  </div>
}
