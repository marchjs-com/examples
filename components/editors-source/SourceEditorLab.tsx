// SourceEditorLab: the full-featured SourceEditor example; it uses every prop at least once.
//
// Props shown here: value / bind:value, language, height, options (engine options), theme, motion, label, eager,
// onReady, onSave, onFontSizeChange, the language callbacks (complete, describe, signature, hover, definition, rename,
// format, fixes, references, inlays), suggest, listOn, marks, flash, goTo, keys, multiline, the foot line (message,
// status, onMessage, hint, copy, copyLabel, shortcuts, moreShortcuts, shortcutsLabel, formatButton, formatLabel,
// sources, source, onSourceChange), the debugger's gutter (lineMarks, activeLine, onGutter), readonly and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SourceEditorLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { SourceEditor, Card, Button, Segmented, Badge } from "march/ui"
import type { CodeCompleteContext, CodeMark, CodeLineMark, SourceEditorEngine } from "march/ui"

const START = `import { signal } from "march"

const total = add(1, 2)
function add(a: number, b: number) {
  return a + b
}
console.log(total)
`
// The suggestion rows. insert / back: what is written and how far the caret steps back (into the quotes); head: a line
// written at the top when the row is picked (its import); again: the list opens again after the pick; source: what the
// source chips filter by; doc: the definition shown beside the list; priority: rows with more come first.
const ROWS = [
  { label: "add", hint: "işlev", source: "file", priority: 1, doc: { kind: "function", signature: "add(a: number, b: number): number", doc: "İki sayıyı toplar." } },
  { label: "total", hint: "sabit", source: "file" },
  { label: "Button", hint: "bileşen", source: "march", insert: "Button variant=\"\"", back: 1, again: true, head: "import { Button } from \"march/ui\"" },
  { label: "console", hint: "nesne", source: "js" },
]
// complete(ctx): the rows for the word before the caret; `from` is where the text a picked row replaces starts.
const complete = (ctx: CodeCompleteContext) => {
  const w = /\w*$/.exec(ctx.before)?.[0] ?? ""
  return { from: ctx.caret - w.length, items: ROWS.filter((r) => r.label.toLowerCase().startsWith(w.toLowerCase())) }
}
// The word at a place, and every place a word is written: used by hover, definition, rename and references.
const wordAt = (v: string, at: number) => {
  let a = at, b = at
  while (a > 0 && /\w/.test(v[a - 1]!)) a--
  while (b < v.length && /\w/.test(v[b]!)) b++
  return { from: a, to: b, word: v.slice(a, b) }
}
const places = (v: string, w: string) => (w ? [...v.matchAll(new RegExp(`\\b${w}\\b`, "g"))].map((m) => ({ from: m.index!, to: m.index! + w.length })) : [])

export function SourceEditorLab() {
  let $code = START
  let $language = "typescript"
  let $saved = 0
  let $size: number | undefined = undefined
  let $source = "file"
  let $note = ""
  let $marks: CodeMark[] = [{ from: START.indexOf("console"), to: START.indexOf("console") + 7, kind: "warning", title: "console.log stays in production" }]
  let $goTo: { from: number; to?: number } | null = null
  let $breakpoints: CodeLineMark[] = [{ line: 5 }, { line: 7, kind: "log", title: "total = {total}" }]
  let $active: number | null = null
  let $engine = false
  return <Card class="lab-source">
    <div sx={{ flex: ["row", "wrap"], gap: 2, mb: 2 }}>
      {/* language is live: the engine changes its grammar without a rebuild */}
      <Segmented bind:value={$language} aria-label="Dil" options={[{ value: "typescript", label: "TS" }, { value: "css", label: "CSS" }, { value: "json", label: "JSON" }]} />
      {/* goTo: a new object each time puts the caret (or a selection) there, focused and in view */}
      <Button size="sm" onClick={() => { $goTo = { from: $code.indexOf("add("), to: $code.indexOf("add(") + 3 } }}>add'e git</Button>
      {/* marks: "flash" lights a range up once; "error" / "warning" are problems with their title */}
      <Button size="sm" onClick={() => { $marks = [...$marks, { from: 0, to: 6, kind: "flash" }] }}>İlk satırı parlat</Button>
      {/* activeLine: the line a debugger stopped on (1-based) */}
      <Button size="sm" onClick={() => { $active = $active === 5 ? null : 5 }}>{$active === 5 ? "Durdur: kapalı" : "Durdur: 5. satır"}</Button>
      <Badge>{$engine ? "Motor hazır" : "Motor yükleniyor"}</Badge>
      <Badge>{`Kaydedildi: ${$saved}`}</Badge>
    </div>
    {/* eager: load the engine at once (default: when the editor first comes into view); onReady hands over the engine.
        options: any engine option, live. theme: own colours over the March theme's; motion="subtle" softens the
        engine's animations. The language callbacks below answer the editor's questions. keys uses the editor's key
        names (here every key stays on). The foot line: message with its dot (status), pressable (onMessage), then the
        hint, Format, shortcuts and copy buttons; the source chips filter the suggestion rows by their `source`.
        The gutter: breakpoints (a "log" one shows its title); a click or F9 calls onGutter. */}
    <SourceEditor
      class="lab-editor" label="Lab kodu" bind:value={$code} language={$language} height="18rem"
      eager onReady={(ed: SourceEditorEngine) => { $engine = !!ed }}
      options={{ lineNumbers: "relative", rulers: [100], fontSize: $size ?? 14 }}
      theme={{ "--ce-keyword": "#c026d3" }} motion="subtle"
      complete={complete} describe={(row) => row.doc ?? null} suggest="list" listOn="."
      signature={(ctx) => ({ items: [{ prefix: "add(", params: [{ label: "a: number", doc: "ilk sayı" }, { label: "b: number" }], separator: ", ", suffix: "): number" }], active: 0, arg: (ctx.value.slice(0, ctx.caret).match(/,/g) ?? []).length, start: 0 })}
      hover={(ctx) => (wordAt(ctx.value, ctx.at).word === "add" ? ROWS[0]!.doc! : null)}
      definition={(ctx) => { const w = wordAt(ctx.value, ctx.at).word; const i = ctx.value.indexOf(`function ${w}`); return i < 0 ? null : { from: i + 9, to: i + 9 + w.length } }}
      rename={(ctx) => { const r = wordAt(ctx.value, ctx.at); return r.word ? { from: r.from, to: r.to, locations: places(ctx.value, r.word) } : { error: "Burada ad yok" } }}
      references={(ctx) => places(ctx.value, wordAt(ctx.value, ctx.at).word)}
      format={(v) => [{ from: 0, to: v.length, text: v.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n") }]}
      fixes={() => [{ title: "console.log satırını sil", edits: [{ from: $code.indexOf("console"), to: $code.indexOf("\n", $code.indexOf("console")) + 1, text: "" }] }]}
      inlays={[{ at: START.indexOf("add(1") + 4, text: "a:" }]}
      marks={$marks} flash="glow" goTo={$goTo}
      keys={{ release: true }} multiline
      onFontSizeChange={(px) => { $size = px }}
      onSave={() => { $saved = $saved + 1 }}
      message={$note || `${$code.split("\n").length} satır`} status={$marks.some((m) => m.kind === "error") ? "error" : "ok"}
      onMessage={() => { $note = "mesaja basıldı" }}
      hint={<span class="lab-hint">F12 · F2</span>}
      copy copyLabel="Kodu kopyala" shortcuts shortcutsLabel="Kısayollar" moreShortcuts={[{ keys: "F5", label: "Çalıştır", group: "Uygulama" }]}
      formatButton formatLabel="Toparla"
      sources={[{ value: "file", label: "Dosya" }, { value: "march", label: "March" }, { value: "all", label: "Hepsi" }]}
      source={$source} onSourceChange={(v) => { $source = v }}
      lineMarks={$breakpoints} activeLine={$active}
      onGutter={(line) => { $breakpoints = $breakpoints.some((b) => b.line === line) ? $breakpoints.filter((b) => b.line !== line) : [...$breakpoints, { line }] }} />
    {/* A one-line, read-only copy: multiline={false} drops Enter, the gutter and the panels; no message, no foot bar. */}
    <div sx={{ mt: 2 }}>
      <SourceEditor value="npm create march@latest" language="shell" multiline={false} readonly label="Tek satır" />
    </div>
  </Card>
}
