import { TrRegionPicker, type TrRegion } from "march/location"
import { Button, Card, Field, TextInput } from "march/ui"

// Signing up as a HADİ neighbourhood volunteer: name, then İl → İlçe → Mahalle. The neighbourhood list comes from
// "your service" (a small fake one here, with a short delay); the organizer then knows which mahalle each volunteer
// covers in İzmir, İstanbul or Ankara.
// Use the three-level picker in any Turkish address or region form: deliveries, local events, municipal services.

// Neighbourhoods are far too many to ship with a component, so they are a hook: (il, ilce) => list or Promise.
// A real app asks its own API here; this fake answers after 300 ms from a tiny table.
const MAHALLE: Record<string, string[]> = {
  "İzmir/Konak": ["Alsancak", "Göztepe", "Güzelyalı", "Kahramanlar", "Kemeraltı"],
  "İzmir/Karşıyaka": ["Bostanlı", "Mavişehir", "Bahariye", "Donanmacı"],
  "İstanbul/Kadıköy": ["Caferağa", "Moda", "Fenerbahçe", "Göztepe", "Koşuyolu"],
  "Ankara/Çankaya": ["Kızılay", "Bahçelievler", "Ayrancı", "Kavaklıdere"],
}
const loadNeighbourhoods = (il: string, ilce: string) =>
  new Promise<string[]>((resolve) => setTimeout(() => resolve(MAHALLE[`${il}/${ilce}`] ?? ["Merkez"]), 300))

export function EventSignup() {
  let $name = ""
  let $region: TrRegion = { il: "İzmir", ilce: null, mahalle: null }
  let $sent = false
  // TrRegionPicker props:
  // - bind:value: starts on İzmir, so the district level is open at once.
  // - loadNeighbourhoods: our hook; with it the picker has three levels and the mahalle list loads after a district
  //   is picked (that level is aria-busy and says "Yükleniyor…" meanwhile).
  // - layout="column": the levels stacked, each with its visible label (a Field).
  // - reveal: a level stays hidden until the one before it is picked, so the form grows step by step.
  // - required: the fields are required (the Field shows the mark).
  // - onPick(level, region): after each level is picked; here it resets the "sent" state.
  // Keyboard: type to filter, ↑ / ↓ move, Enter picks, Tab goes to the next level.
  return <Card title="Mahalle gönüllüsü ol" subtitle="HADİ">
    <div sx={{ flex: "col", gap: 3 }}>
      <Field label="Ad soyad" required><TextInput bind:value={$name} /></Field>
      <TrRegionPicker bind:value={$region} loadNeighbourhoods={loadNeighbourhoods} layout="column" reveal required
        onPick={() => { $sent = false }} />
      <Button variant="primary" disabled={!$name || !$region.mahalle} on:click={() => { $sent = true }}>Kaydol</Button>
      {/* The confirmation reads the bound value: plain data, ready for your API. */}
      <span sx={{ color: "success" }} role="status">{$sent ? `Teşekkürler ${$name}! ${$region.il} · ${$region.ilce} · ${$region.mahalle} için seni arayacağız.` : ""}</span>
    </div>
  </Card>
}
