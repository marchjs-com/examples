// ConfigConsole: the real-life SourceEditor example: an app's settings edited as JSON.
//
// What it shows: the text is parsed on every edit; a parse error becomes an underlined "error" mark at the place the
// parser names, and the foot line says what is wrong (or how many settings there are). The Format button and
// Shift+Alt+F pretty-print the JSON; Ctrl+S saves it (here: a toast) and is refused while the JSON is broken.
// When to use this pattern: settings, feature flags, API payloads: any configuration people edit by hand and you check.
// Accessibility: the foot line is a polite live region, so a screen reader hears the status change; the error mark is
// also an engine problem (F8 jumps to it, hovering it shows the message).
import { SourceEditor, Card, toast } from "march/ui"
import type { CodeMark, CodeEdit } from "march/ui"

const START = `{
  "theme": "night",
  "pageSize": 25,
  "features": { "export": true, "beta": false }
}
`

// Parses the text; on failure works out the offset the error message points at (V8 says "at position N", others
// "line L column C"), so the mark lands where the problem is.
function check(text: string): { ok: true; value: Record<string, unknown> } | { ok: false; message: string; at: number } {
  try { return { ok: true, value: JSON.parse(text) } } catch (e) {
    const msg = String((e as Error).message)
    const pos = /position (\d+)/.exec(msg)
    const lc = /line (\d+) column (\d+)/.exec(msg)
    let at = text.length
    if (pos) at = Number(pos[1])
    else if (lc) at = text.split("\n").slice(0, Number(lc[1]) - 1).join("\n").length + Number(lc[2])
    return { ok: false, message: msg.replace(/^JSON\.parse: /, ""), at: Math.min(at, Math.max(0, text.length - 1)) }
  }
}

export function ConfigConsole() {
  let $json = START
  const $result = check($json)
  // marks: one "error" mark one character wide where the parser stopped; title is the message shown on hover
  const $marks: CodeMark[] = $result.ok ? [] : [{ from: $result.at, to: $result.at + 1, kind: "error", title: $result.message }]
  // format: the edits that turn the text into its formatted form (here one edit replacing everything)
  const format = (value: string): CodeEdit[] | null => {
    const r = check(value)
    return r.ok ? [{ from: 0, to: value.length, text: JSON.stringify(r.value, null, 2) + "\n" }] : null
  }
  return <Card>
    {/* message + status draw the foot line (a dot, the text); format adds the Format button there.
        onSave is Ctrl+S (⌘S). */}
    <SourceEditor bind:value={$json} language="json" height="14rem" label="Ayarlar (JSON)"
      marks={$marks} format={format}
      status={$result.ok ? "ok" : "error"}
      message={$result.ok ? `${Object.keys($result.value).length} ayar, geçerli JSON` : `Hata: ${$result.message}`}
      onSave={(text: string) => { if (check(text).ok) toast("Ayarlar kaydedildi", { kind: "success" }); else toast("Önce JSON'u düzeltin", { kind: "warning" }) }} />
  </Card>
}
