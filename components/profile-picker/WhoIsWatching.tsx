import { ProfilePicker, type ViewerProfile } from "march/video"

// WhoIsWatching: the "Who's watching?" screen. Avatars pop in one after another; arrows move, Enter picks. The kids
// profile wears a colourful ring and a tag; a locked profile asks for its PIN (1234 here), and a wrong code shakes.
// Use this pattern as the first screen of a shared account.
export function WhoIsWatching() {
  const profiles: ViewerProfile[] = [
    { id: "a", name: "Ayşe", avatar: "/media/cover-1.jpg", color: "brand-orange" },
    { id: "m", name: "Mert", color: "brand-blue", locked: true },
    { id: "k", name: "Çocuklar", color: "brand-pink", kids: true, maxRating: "7+" },
  ]
  let $who = ""
  return <div sx={{ flex: "col", gap: 2, p: 4 }}>
    {/* verifyPin: (profile, code) => boolean or a promise of one (ask your server); onPick: the chosen profile */}
    <ProfilePicker profiles={profiles} verifyPin={(_p, code) => code === "1234"} onPick={(p) => { $who = `Merhaba ${p.name}!` }} />
    <span sx={{ text: "center" }}>{() => $who}</span>
  </div>
}
