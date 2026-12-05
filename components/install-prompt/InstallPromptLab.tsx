// InstallPromptLab: the full-featured InstallPrompt example; it uses every prop at least once.
//
// Props shown here: variant ("card", "band", "button"), appName, description, icon, benefits, snooze, demo
// ("available", "ios" and false, live from a Segmented), onInstall, onDismiss, labels (title, install, later, close,
// installed, iosStep1, iosStep2), motion (false and "none") and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// InstallPromptLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Everything here runs on `demo`, so it works in any browser. Without demo the prompts show only where the page is
// really installable. Note: a "Not now" with snooze > 0 (in any example) is remembered in this browser and hides the
// card and the band (not the button) until it runs out; every prompt below uses snooze={0} for that reason.
import { InstallPrompt } from "march/device"
import { Badge, Segmented } from "march/ui"

// The app's icon as a blob: address made from an SVG drawing (no image file; March does not load SVG data: URLs).
const ICON = URL.createObjectURL(new Blob([
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#4f46e5"/>` +
  `<path d="M14 12h16l6 6v18H14z" fill="#fff"/><path d="M18 24h12M18 29h12M18 34h8" stroke="#4f46e5" stroke-width="2"/></svg>`], { type: "image/svg+xml" }))

export function InstallPromptLab() {
  let $log = "—"
  let $demo = "available"
  return <div class="lab-ip" sx={{ flex: "col", gap: 4 }}>
    <Badge class="lab-log">{() => `Son: ${$log}`}</Badge>
    {/* 1. The card with everything:
        - appName / description / icon / benefits: the card's content (the title is "Install <appName>" unless
          labels.title says otherwise).
        - labels: title, install, later ("Not now"), close (the × button's name) and installed (the status after it).
        - onInstall(outcome) after Install; onDismiss after Not now or ×.
        - snooze={0}: Not now hides it only for this visit. motion={false}: it appears without rising in (reduced
          motion does the same). class: our class on the root. */}
    <InstallPrompt class="lab-ip-card" variant="card" demo="available" appName="LabNot" icon={ICON} snooze={0} motion={false}
      description="Notların çevrimdışı da elinin altında"
      benefits={["İnternet yokken de açılır", "Ana ekranda kendi simgesi", "Kendi penceresinde çalışır"]}
      labels={{ title: "LabNot'u cihazına ekle", install: "Şimdi yükle", later: "Belki sonra", close: "Öneriyi kapat", installed: "Yüklendi! Ana ekrandan açabilirsin." }}
      onInstall={(outcome: string) => { $log = `onInstall: ${outcome}` }}
      onDismiss={() => { $log = "onDismiss: kart" }} />
    {/* 2. The band on iPhone/iPad (demo="ios"): the two Safari steps, with our texts (labels.iosStep1 / iosStep2).
        motion="none" is the same as false. */}
    <InstallPrompt class="lab-ip-band" variant="band" demo="ios" appName="LabNot" snooze={0} motion="none"
      labels={{ iosStep1: "Alttaki Paylaş düğmesine bas", iosStep2: "“Ana Ekrana Ekle”yi seç", later: "Sonra hatırlat" }}
      onDismiss={() => { $log = "onDismiss: şerit" }} />
    {/* 3. The button variant; its demo follows the Segmented live (demo may be a function). With demo={false} it
        follows the real browser, so here it usually draws nothing. */}
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Düğme önizlemesi" bind:value={$demo}
        options={[{ value: "available", label: "Yüklenebilir" }, { value: "ios", label: "iPhone" }, { value: "off", label: "Kapalı" }]} />
      <InstallPrompt class="lab-ip-btn" variant="button" appName="LabNot"
        demo={() => ($demo === "off" ? false : $demo === "ios" ? "ios" : "available")}
        onInstall={(outcome: string) => { $log = `onInstall (düğme): ${outcome}` }} />
    </div>
  </div>
}
