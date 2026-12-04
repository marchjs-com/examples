// CalcInputLab: the full-featured CalcInput example; it uses every prop at least once.
//
// Props shown here: value / bind:value, onChange, min, max, step, decimals, grouping, locale, trigger ("any" and "="),
// preview (a function, and false), motion (false and an object), onCalc, prefix / suffix, placeholder, disabled,
// readonly, required, invalid, class, aria-label and ref.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// CalcInputLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Field, Card, Button } from "march/ui"
import { CalcInput } from "march/entry"

// A small helper that puts a caption above a group of controls.
const Section = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function CalcInputLab() {
  // One signal per field. The stored value is a number or null (when the field is empty), never NaN.
  let $main: number | null = 7
  let $equals: number | null = null
  let $quiet: number | null = null
  let $plain: number | null = 12.5
  // What the callbacks reported: the last committed calculation and how often the main value changed.
  let $log = "—"
  let $changes = 0
  // The input element of the main field, handed over by the `ref` prop; the button below focuses it.
  let input: HTMLInputElement | undefined
  return <div sx={{ flex: "col", gap: 3 }}>
    <Section title="Ana alan: her şey bir arada (sayı, işlem, sınır, adım, ondalık, binlik, dil)">
      {/* The main field, prop group by prop group:
          - bind:value: two-way link to the stored number. onChange runs every time the stored value changes (while you
            type a plain number, on a committed calculation and on an arrow step).
          - min / max: the result is clamped into 0 to 1000 when it is committed ("999+5" becomes 1000).
          - step: ArrowUp / ArrowDown change the value by 5 (the default is 1).
          - decimals: the stored value is rounded to two decimal places.
          - grouping: the shown value gets thousands separators ("1.000" in Turkish).
          - locale: how numbers are read and shown. "tr" means "12,5" is twelve and a half, whatever the machine's language.
          - trigger="any": an operator after a number ("12*3") starts an expression. This is the default.
          - preview: our own content for the floating result pill, a function of the result and the typed text. The result
            is null while the expression is unfinished ("12*"), so we show an ellipsis then.
          - onCalc: called once when a calculation is committed (Enter or leaving the field), with the result and the text.
          - prefix / suffix: fixed text before and after the typed value, outside the editable text.
          - placeholder: the hint inside the empty field.
          - class: our own class, used by the tests. aria-label: an accessible name (the Field's label already names it).
          - ref: gives us the real <input> element. */}
      <Field label="Tutar">
        <CalcInput bind:value={$main} onChange={() => $changes++} min={0} max={1000} step={5} decimals={2} grouping locale="tr"
          trigger="any" preview={(r: number | null, text: string) => (r === null ? "…" : `${text} → ${r}`)}
          onCalc={(r: number, text: string) => { $log = `${text} = ${r}` }} prefix="₺" suffix="TL" placeholder="12*3+4"
          class="lab-main" aria-label="Tutar alanı" ref={(el: HTMLInputElement) => { input = el }} />
      </Field>
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        {/* Uses the element that `ref` delivered. */}
        <Button size="sm" on:click={() => input?.focus()}>Alana odaklan</Button>
      </div>
      {/* Visible output of the stored values and the callbacks. */}
      <span>Değer: {$main ?? "boş"} · değişiklik: {$changes}</span>
      <span>Son hesap: {$log}</span>
    </Section>
    <Section title="Yalnız = ile başlayınca hesaplar (trigger), kendi ön izleme, İngilizce sayılar">
      {/* trigger="=": only text that starts with "=" is an expression, so "2+2" is just invalid text and "=2+2" is
          calculated. locale="en": the decimal mark is a dot ("1.5"). The preview function is shown in the pill. */}
      <Field label="Yalnız eşittir">
        <CalcInput bind:value={$equals} trigger="=" locale="en" preview={(r: number | null) => (r === null ? "…" : `→ ${r}`)} />
      </Field>
      <span>Değer: {$equals ?? "boş"}</span>
    </Section>
    <Section title="Ön izleme kapalı (yine de duyurulur), hareket kapalı">
      {/* preview={false}: no visible pill, but the result is still announced to screen readers through a live region.
          motion={false}: the pill's pop-in is off (it also respects the system's reduced-motion setting). */}
      <Field label="Sessiz alan">
        <CalcInput bind:value={$quiet} preview={false} motion={false} locale="tr" />
      </Field>
      <span>Değer: {$quiet ?? "boş"}</span>
    </Section>
    <Section title="Hareket: kendi giriş animasyonu; value + onChange ile denetimli alan">
      {/* motion as an object replaces the pill's entrance: `frames` are Web Animations keyframes, `duration` is in ms and
          `easing` names the curve. Here the pill slides in from the left over 400 ms.
          `value` (instead of bind:value) plus onChange makes the field controlled by us: we decide what the new value is. */}
      <Field label="Denetimli alan">
        <CalcInput value={$plain} onChange={(v: number | null) => $plain = v} locale="tr" decimals={1}
          motion={{ frames: [{ opacity: 0, transform: "translateX(-12px)" }, { opacity: 1, transform: "none" }], duration: 400, easing: "out" }} />
      </Field>
      <span>Değer: {$plain ?? "boş"}</span>
    </Section>
    <Card m:theme="night">
      <Section title="Durum ve kimlik (koyu zemin)">
        {/* disabled cannot be used; readonly can be focused and copied but not changed (arrow steps do nothing either);
            required and invalid set the matching attributes (invalid also sets aria-invalid). */}
        <CalcInput aria-label="Kapalı alan" value={42} disabled locale="tr" />
        <CalcInput aria-label="Salt okunur alan" value={3.5} readonly locale="tr" />
        <CalcInput aria-label="Zorunlu alan" required invalid placeholder="Bir sayı yaz" locale="tr" />
      </Section>
    </Card>
    <span sx={{ text: "xs", color: "muted" }}>Yaz: 12*3+4 · =1,5×4 · 200+18% · Enter sonucu tutar, Esc işlemi bırakır · ↑ / ↓ adım atar</span>
  </div>
}
