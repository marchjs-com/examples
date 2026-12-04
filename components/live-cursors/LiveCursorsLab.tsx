// LiveCursorsLab: the full-featured LiveCursors example; it uses every prop at least once.
//
// Props shown here: cursors, units, smooth, spring, idleAfter, shape, caretHeight, blink, tags, pointer, selections,
// ripples, chat, palette, colorOf, onLocalMove, onLocalClick, throttle, area, announce, labels, motion, enter, leave,
// ripple, api and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// LiveCursorsLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: own presets for enter ("rise") and leave ("fade"), a custom spring and ripple timing; the buttons drive
// the imperative api (add, chat, click, remove).
import { LiveCursors, Button } from "march/ui"

type Api = { peerCursor(id: string, pos: object | null): void; click(id: string): void; say(id: string, text: string | null): void; ids(): string[] }

export function LiveCursorsLab() {
  let api: Api | null = null
  let $ids = ""
  let $local = ""
  let area!: HTMLElement
  const refresh = () => $ids = api?.ids().join(",") ?? ""
  return <div sx={{ flex: "col", gap: 2 }}>
    <div ref={(el: HTMLElement) => { area = el }} class="lab-area" style={{ position: "relative", height: "180px" }} sx={{ radius: 2, shadow: 1 }}>
      {/* cursors: one static cursor from data (px units). The rest of the props:
          - units="px", smooth, spring { stiffness, damping }, idleAfter (0: never fade).
          - shape / caretHeight / blink: the default look for cursors that do not say (pointer here).
          - tags: our own name tag; pointer: our own pointer drawing (a dot).
          - selections, ripples, chat: the parts, on. palette / colorOf: colours.
          - onLocalMove / onLocalClick / throttle / area: your pointer over `area`, logged below.
          - announce + labels: what screen readers hear. enter / leave / ripple: animations. api: the imperative side.
          - class: on the layer. */}
      <LiveCursors class="lab-cursors" cursors={[{ id: "fixed", name: "Sabit", x: 20, y: 20 }]} units="px" smooth spring={{ stiffness: 260, damping: 30 }}
        idleAfter={0} shape="pointer" caretHeight={22} blink tags={(c: { name?: string }) => <span class="lab-tag">{c.name}</span>}
        pointer={() => <span class="lab-dot">●</span>} selections ripples chat palette={["cat-1", "cat-4"]} colorOf={(c: { id: string }) => (c.id === "fixed" ? "brand-blue" : undefined)}
        onLocalMove={(p: { x: number; y: number } | null) => $local = p ? `${Math.round(p.x)},${Math.round(p.y)}` : "out"} onLocalClick={() => $local = "click"}
        throttle={80} area={() => area} announce labels={{ joined: (n: string) => `${n} geldi`, left: (n: string) => `${n} gitti` }}
        enter="rise" leave="fade" ripple={{ duration: 700 }} api={(a: Api) => { api = a }} />
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" class="lab-add" on:click={() => { api?.peerCursor("x", { name: "Ece", x: 120, y: 90 }); refresh() }}>Ekle</Button>
      <Button size="sm" variant="secondary" on:click={() => api?.say("x", "Merhaba!")}>Sohbet</Button>
      <Button size="sm" variant="secondary" on:click={() => api?.click("x")}>Tıklat</Button>
      <Button size="sm" variant="ghost" class="lab-remove" on:click={() => { api?.peerCursor("x", null); setTimeout(refresh, 400) }}>Çıkar</Button>
    </div>
    <span class="lab-ids" sx={{ text: "sm", color: "muted" }}>{$ids}</span>
    <span class="lab-local" sx={{ text: "sm", color: "muted" }}>{$local}</span>
  </div>
}
