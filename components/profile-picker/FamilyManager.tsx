import { ProfilePicker, type ViewerProfile } from "march/video"

// FamilyManager: the same screen in manage mode: every avatar gets an edit badge, "Add profile" adds one, and Done
// leaves manage mode (bind:manage keeps our state in step).
// Use this pattern for the account's profile settings.
export function FamilyManager() {
  let $profiles: ViewerProfile[] = [{ id: "1", name: "Deniz", color: "brand-green" }, { id: "2", name: "Ece", color: "brand-purple" }]
  let $manage = true
  let $edit = ""
  return <div sx={{ flex: "col", gap: 2, p: 4 }}>
    {/* bind:manage: two-way; onEdit: an avatar pressed in manage mode; onAdd: shows the Add tile. size="md": smaller. */}
    <ProfilePicker profiles={() => $profiles} bind:manage={$manage} size="md" onEdit={(p) => { $edit = `Düzenleniyor: ${p.name}` }}
      onAdd={() => { $profiles = [...$profiles, { id: String($profiles.length + 1), name: `Profil ${$profiles.length + 1}`, color: "brand-blue" }] }} />
    <span sx={{ text: "center" }}>{() => ($manage ? $edit || "Yönetim kipi" : "Seçim kipi")}</span>
  </div>
}
