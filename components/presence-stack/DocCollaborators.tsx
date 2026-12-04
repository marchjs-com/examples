// DocCollaborators: the real-life PresenceStack example.
//
// What it shows: the header of a shared document. Seven people are here: some editing, one typing, one away. Click an
// avatar to follow that person (their ring thickens and the line below says who you follow); "+3" opens everyone
// grouped by state with Follow buttons. A simulated channel makes Mert start and stop typing.
// When to use this pattern: collaborative editors and boards. In a real app the peers come from a PresenceManager
// (pass `presence={presence()}` instead of `peers`); here a signal stands in for it.
//
// Animation: the typing bubble pops in and out, rings cross-fade on state changes; all on the motion engine.
// Accessibility: avatars are toggle buttons (aria-pressed) once onFollow is given; `announce` reads joins and leaves.
import { PresenceStack } from "march/ui"
import { onCleanup } from "march"

export function DocCollaborators() {
  let $peers = [
    { id: "u1", name: "Ayşe Kaya", state: "online" as const, activity: "editing" },
    { id: "u2", name: "Mert", state: "online" as const, typing: false, activity: "editing" },
    { id: "u3", name: "Ece", state: "online" as const, activity: "viewing" },
    { id: "u4", name: "Can", state: "idle" as const, activity: "sayfa 3" },
    { id: "u5", name: "Deniz", state: "away" as const },
    { id: "u6", name: "Zeynep", state: "online" as const, activity: "viewing" },
    { id: "u7", name: "Kaan", state: "offline" as const },
  ]
  let $follow: string | null = null
  // Mert starts or stops typing every 2.5 seconds (a stand-in for a presence channel).
  const timer = setInterval(() => {
    $peers = $peers.map((p) => (p.id === "u2" ? { ...p, typing: !p.typing } : p))
  }, 2500)
  onCleanup(() => clearInterval(timer))
  const name = () => $peers.find((p) => p.id === $follow)?.name
  return <div sx={{ flex: ["row", "center", "between"], gap: 3, p: 3 }}>
    <div sx={{ flex: "col", gap: 1 }}>
      <strong>Yol haritası 2027</strong>
      <span sx={{ text: "sm", color: "muted" }}>{name() ? `${name()} takip ediliyor` : "Kimseyi takip etmiyorsun"}</span>
    </div>
    {/* following + onFollow: a controlled follow (click again to stop). labels: our own Turkish activity words. */}
    <PresenceStack peers={$peers} max={4} following={$follow} onFollow={(p) => $follow = p?.id ?? null} announce
      labels={{ editing: "düzenliyor", viewing: "bakıyor" }} />
  </div>
}
