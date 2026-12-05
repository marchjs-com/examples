// LaunchHero: a real product launch page. The hero at the top gets a playful trail of dots in the brand colours; the
// form below it does not, because people work there. A switch can put a ribbon trail over the whole page for the
// launch day.
//
// What it shows:
// - kind="dots" with the default colors="brand": the four HADİ colours in turn.
// - Only the hero is wrapped: the trail stays inside the area it decorates.
// - page: one CursorTrail with `page` follows the pointer over the whole page (a layer in the fx band, above
//   everything, never taking the pointer). Rendering it only while the switch is on adds and removes it cleanly.
// - kind="line": a ribbon instead of separate pieces.
// When to use it: the first screen of a campaign or launch page; keep it off forms, tables and editors.
import { CursorTrail } from "march/animation"
import { Button, Card, TextInput, Toggle, Badge } from "march/ui"

export function LaunchHero() {
  let $pageTrail = false
  let $email = ""
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The decorated hero. count and size keep it light; follow 0.35 (the default) feels lively but not jumpy. */}
    <CursorTrail kind="dots" count={14} size={12}>
      <div sx={{ p: 6, radius: 3, flex: "col", gap: 3 }}
        style={{ minHeight: "13rem", justifyContent: "center", background: "linear-gradient(135deg, var(--m-surface-2), var(--m-surface))", border: "1px solid var(--m-border)" }}>
        <Badge tone="info">Yeni · 2026</Badge>
        <p style={{ fontSize: "1.8rem", fontWeight: 700, lineHeight: 1.2 }}>Takvimin artık seni tanıyor.</p>
        <p sx={{ color: "muted" }}>Toplantıları, odaklanma saatlerini ve molaları senin yerine dengeleyen planlayıcı.</p>
        <div sx={{ flex: "row", gap: 2 }}>
          <Button icon="lucide:rocket">Ücretsiz dene</Button>
          <Button variant="ghost" icon="lucide:play">Tanıtımı izle</Button>
        </div>
      </div>
    </CursorTrail>
    {/* The working part: no trail here. */}
    <Card title="Çıkış gününde haber ver">
      <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "end" }}>
        <TextInput aria-label="E-posta" placeholder="ornek@eposta.com" bind:value={$email} />
        <Button variant="secondary" disabled={() => !$email.includes("@")}>Listeye ekle</Button>
      </div>
    </Card>
    <Toggle label="Çıkış günü: tüm sayfada iz" bind:value={$pageTrail} />
    {/* A page-wide ribbon, only while the switch is on (removing it removes its listeners and layer). */}
    {() => ($pageTrail ? <CursorTrail page kind="line" count={20} size={9} /> : null)}
  </div>
}
