// PlantPal: the smallest fun InstallPrompt — a plant-care app asks to be installed, and the little plant cheers up
// once it is on your home screen.
//
// What it shows:
// - demo="available": the card shows as if this page could be installed, so you can try it here; Install then
//   resolves "accepted" after a moment. In a real app leave `demo` out: the card appears by itself only when the
//   browser says the site can be installed (it fires beforeinstallprompt), and stays away otherwise.
// - appName, description, icon (an image address; here an SVG drawing turned into a blob: address) and benefits fill the card.
// - onInstall(outcome): "accepted", "dismissed" or "unavailable"; here "accepted" makes the plant happy.
// - snooze={0}: "Not now" keeps the card away only for this visit (the default remembers it for 14 days).
// When to use it: an app people come back to every day, offered once they have seen what it does.
import { InstallPrompt } from "march/device"
import { Button } from "march/ui"

// The app's icon: a pot with two leaves, as a blob: address (no image file needed; March does not load SVG data: URLs into images).
const ICON = URL.createObjectURL(new Blob([
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#d9f2d0"/>` +
  `<path d="M24 30 C14 28 12 18 16 12 C22 16 25 22 24 30z" fill="#3a9d4f"/><path d="M24 30 C32 26 36 18 33 12 C27 15 24 22 24 30z" fill="#5cc26f"/>` +
  `<path d="M14 30 h20 l-3 12 h-14z" fill="#c8693a"/></svg>`], { type: "image/svg+xml" }))

export function PlantPal() {
  let $happy = false
  // Bumping the round draws a fresh card (the card keeps its own "dismissed" and "installed" state).
  let $round = 0
  return <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "center" }}>
    <span role="img" aria-label={() => ($happy ? "Mutlu bitki" : "Bitki")} style={{ fontSize: "3.5rem" }}>{() => ($happy ? "🌻" : "🌱")}</span>
    {() => {
      // Reading $round here makes this function draw a new card whenever the round changes.
      const round = $round
      return <InstallPrompt demo="available" appName="Pamuk" icon={ICON} snooze={0} class={`plant-round-${round}`}
        description="Bitkin susadığında sana haber verir"
        benefits={["Sulama günü bildirimi", "Ana ekranda tek dokunuşla", "İnternet yokken de çalışır"]}
        onInstall={(outcome: string) => { $happy = outcome === "accepted" }} />
    }}
    <Button size="sm" variant="ghost" on:click={() => { $happy = false; $round = $round + 1 }}>Baştan başla</Button>
  </div>
}
