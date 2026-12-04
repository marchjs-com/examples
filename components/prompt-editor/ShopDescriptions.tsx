import { PromptEditor, type PromptRunContext, type PromptTemplate, type PromptValue } from "march/app"

// The product-description prompts of a small online shop: the real-life use of PromptEditor.
// - bind:system / bind:user / bind:vars keep the prompt and its values in our signals (here written out as
//   value + setter pairs, which is what bind: does).
// - `variables` describes how each variable is asked: a label, a hint, several lines; the default sets the field's
//   type (a number gives a number field, true / false a switch).
// - `templates` + `active` + onPick / onSave / onRename: the saved prompts. The editor only shows them; the list is
//   ours, so it can live in a database or localStorage.
// - `variants`: one output column per setting the model should try, side by side; `diff` marks the words where a
//   column differs from the first. The model is pretend: it rewrites the filled prompt per variant.

const STYLE: Record<string, (s: string) => string> = {
  precise: (s) => `${s} Kaliteli malzeme, özenli işçilik.`,
  playful: (s) => `Hayal et: ${s} Her gün biraz daha keyifli.`,
}

export function ShopDescriptions() {
  let $system = "Bir el yapımı ürün mağazası için kısa ve samimi açıklamalar yazarsın."
  let $user = "{{product}} için {{words:50}} kelimelik bir açıklama yaz. Ton: {{tone:sıcak}}."
  let $vars: Record<string, PromptValue> = { product: "Zeytinyağlı sabun" }
  let $active: string | null = "desc"
  let $templates: PromptTemplate[] = [
    { id: "desc", name: "Ürün açıklaması", system: $system, user: $user, vars: { product: "Zeytinyağlı sabun" } },
    { id: "mail", name: "Kampanya e-postası", user: "{{campaign}} için {{audience:sadık müşteriler}} kitlesine kısa bir e-posta yaz." },
  ]
  // the pretend model: streams the filled user prompt, rewritten in the variant's style
  const run = async function* ({ user, variant, signal }: PromptRunContext) {
    const text = (STYLE[variant.id] ?? STYLE.precise!)(user)
    for (const w of text.split(/(?<=\s)/)) { if (signal.aborted) return; yield w; await new Promise((r) => setTimeout(r, 40)) }
  }
  return <PromptEditor
    system={$system} setSystem={(v: string) => { $system = v }} user={$user} setUser={(v: string) => { $user = v }}
    vars={$vars} setVars={(v: Record<string, PromptValue>) => { $vars = v }}
    variables={{ product: { label: "Ürün" }, words: { label: "Kelime sayısı" }, tone: { hint: "sıcak, resmî ya da eğlenceli" } }}
    templates={() => $templates} active={$active} setActive={(id: string | null) => { $active = id }}
    onSave={(t) => { const id = t.id ?? `t${$templates.length + 1}`; $templates = [...$templates.filter((x) => x.id !== id), { ...t, id }]; $active = id }}
    onRename={(t, name) => { $templates = $templates.map((x) => (x.id === t.id ? { ...x, name } : x)) }}
    run={run} variants={[{ id: "precise", label: "Kesin", hint: "sıcaklık 0.2" }, { id: "playful", label: "Eğlenceli", hint: "sıcaklık 0.9" }]} diff />
}
