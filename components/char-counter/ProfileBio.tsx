// ProfileBio: a real-life CharCounter — the profile form of a social app: a display name and a bio with limits.
//
// What it shows:
// - Wrap mode: put the field inside CharCounter and it reads the field's typing itself and links the field to the
//   counter (aria-describedby), so a screen reader hears "Karakter: 12 / 30" on focus.
// - variant="ring": a small ring that fills, turns warning near the limit and danger over it; near the limit it shows
//   what is left, over it "-12".
// - Graphemes are counted: an emoji with a skin tone (👋🏽) or a family (👨‍👩‍👧) counts once, like a reader sees it.
// - onLevelChange tells us when the bio goes over, so the Save button can switch off.
// When to use it: any field with a limit the server enforces; say the limit before people hit it.
import { CharCounter } from "march/entry"
import { Button, Card, Field, TextInput, Textarea } from "march/ui"

export function ProfileBio() {
  let $over = false
  return <Card title="Profil">
    <div sx={{ flex: "col", gap: 3 }}>
      <Field label="Görünen ad">
        <CharCounter max={30}><TextInput value="Deniz 🌊" /></CharCounter>
      </Field>
      <Field label="Hakkımda">
        <CharCounter max={160} variant="ring" onLevelChange={(level: string) => { $over = level === "over" }}>
          <Textarea value="Kahve, kitap ve uzun yürüyüşler 👋🏽 Hafta sonları dağdayım." rows={3} />
        </CharCounter>
      </Field>
      <Button disabled={() => $over}>Kaydet</Button>
    </div>
  </Card>
}
