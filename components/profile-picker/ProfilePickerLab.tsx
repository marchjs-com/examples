import { ProfilePicker, type ViewerProfile } from "march/video"

// ProfilePickerLab: every ProfilePicker prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: profiles, onPick, onAdd, manage / bind:manage, manageButton, onEdit, verifyPin, pinLength,
// heading, kidsTag, kidsRing, lockMark, size, motion, labels and class.
const PROFILES: ViewerProfile[] = [{ id: "a", name: "Ada", color: "brand-orange" }, { id: "k", name: "Minik", kids: true, color: "brand-pink" }, { id: "l", name: "Gizli", locked: true }]

export function ProfilePickerLab() {
  let $log = "—"
  return <div sx={{ flex: "col", gap: 4, p: 3 }}>
    {/* heading: our own text; labels: every text; pinLength: digits of the PIN */}
    <span class="lab-main"><ProfilePicker profiles={PROFILES} heading="Kimsin?" pinLength={4} verifyPin={() => false} onPick={(p) => { $log = `seçildi: ${p.name}` }}
      onAdd={() => { $log = "ekle" }} labels={{ add: "Yeni profil", manage: "Düzenle", kids: "Küçük" }} /></span>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
    {/* every part off: no heading, no manage button, no kids tag / ring, no lock mark; motion off */}
    <span class="lab-bare"><ProfilePicker profiles={PROFILES} heading={false} manageButton={false} kidsTag={false} kidsRing={false} lockMark={false} motion={false} class="my-profiles" /></span>
  </div>
}
