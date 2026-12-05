// MagicWand: the smallest fun CursorTrail — a night sky where the pointer leaves a trail of stars, like a magic wand.
//
// What it shows:
// - CursorTrail wraps an area (its children); the trail plays only while the pointer moves over that area.
// - kind="emoji" with our own `emoji` list: the pieces take them in turn, getting smaller toward the tail.
// - size: the head's size in px; follow: how tightly each piece chases the one before it (0.2 is loose and floaty).
// - The trail is decoration: aria-hidden, it never takes the pointer, it does not show for touch (no cursor) and it
//   is off under reduced motion. Nothing on the page depends on it.
// When to use it: hero sections, celebration and game pages — never on screens people work in.
import { CursorTrail } from "march/animation"

export function MagicWand() {
  return <CursorTrail kind="emoji" emoji={["✨", "⭐", "🌟", "💫"]} count={10} size={22} follow={0.22}>
    {/* The area: any content. The trail's layer sits above it; clicks and text selection still reach it. */}
    <div sx={{ p: 6, radius: 3, flex: "col", gap: 2 }}
      style={{ minHeight: "14rem", alignItems: "center", justifyContent: "center", textAlign: "center", color: "#fff",
        background: "radial-gradient(circle at 30% 20%, #3b3f8f, #12142b 70%)" }}>
      <span role="img" aria-label="Sihirli değnek" style={{ fontSize: "3rem" }}>🪄</span>
      <p sx={{ text: "lg" }} style={{ fontWeight: 600 }}>İmleci gökyüzünde gezdir</p>
      <p sx={{ text: "sm" }} style={{ opacity: 0.75 }}>Her hareket bir yıldız tozu bırakır.</p>
    </div>
  </CursorTrail>
}
