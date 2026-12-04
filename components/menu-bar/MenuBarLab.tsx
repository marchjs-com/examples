import { MenuBar, Segmented, Toggle, Badge, type MenuBarMenu } from "march/ui"

// MenuBarLab: every MenuBar prop in one place, so you can see what each one changes and copy the line you need.
// MenuBar is an application menu bar: menus along the top, each opening a panel of Menu entries, with submenus as deep
// as you need, one Tab stop, arrow keys across menus and into submenus, Alt + first letter, and hover switching while a
// menu is open.
//
// Props shown below:
//   menus        the menus: { label, items, id?, hidden? }; items are Menu entries or submenus { label, items }
//   args         arguments passed to every onSelect and action (here: which document the command acts on)
//   label        the bar's accessible name
//   mnemonics    Alt + the first letter of a menu opens it (default true)
//   hoverDelay   milliseconds before a hovered submenu opens (default 120)
//   motion       how the panels appear: "scale" (default), "fade", "rise" or "none"
//   size         the bar's buttons: "sm" (default) or "md"
//   class        classes on the root (.m-menubar)

export function MenuBarLab() {
  // The settings.
  let $motion = "scale" as "scale" | "fade" | "rise" | "none"
  let $size = "sm" as "sm" | "md"
  let $mnemonics = true
  let $slowHover = false
  let $showHelp = true
  // The state the menus act on and show.
  let $last = "—"
  let $grid = false
  let $zoom = 100
  // The "document" passed through args: every onSelect receives it as its first argument.
  const doc = { name: "rapor.md" }
  // The menus as data. Labels, `checked`, `disabled` and `hidden` may be accessors, so the menus follow the state.
  const menus = (): MenuBarMenu[] => [
    { id: "file", label: "Dosya", items: [
      { label: "Yeni", shortcut: "mod+n", onSelect: (d: typeof doc) => { $last = `Yeni (${d.name})` } },
      { label: "Aç…", shortcut: "mod+o", onSelect: () => { $last = "Aç" } },
      "-",
      // A submenu two levels deep: Export › Image › PNG / JPEG.
      { label: "Dışa aktar", items: [
        { label: "PDF", onSelect: () => { $last = "PDF" } },
        { label: "Görsel", items: [
          { label: "PNG", onSelect: () => { $last = "PNG" } },
          { label: "JPEG", onSelect: () => { $last = "JPEG" } },
        ] },
      ] },
      "-",
      // A danger entry: drawn in the danger colour, for a command that loses work.
      { label: "Kapat", danger: true, shortcut: "mod+w", onSelect: (d: typeof doc) => { $last = `Kapat (${d.name})` } },
    ] },
    { id: "view", label: "Görünüm", items: [
      // A check entry and a pair of entries that change and disable each other.
      { label: "Izgara", checked: () => $grid, onSelect: () => { $grid = !$grid; $last = "Izgara" } },
      { label: "Yakınlaştır", shortcut: "mod+=", disabled: () => $zoom >= 400, onSelect: () => { $zoom *= 2; $last = "Yakınlaştır" } },
      { label: "Uzaklaştır", shortcut: "mod+-", disabled: () => $zoom <= 25, onSelect: () => { $zoom /= 2; $last = "Uzaklaştır" } },
    ] },
    // A menu that can be hidden (the Toggle below).
    { id: "help", label: "Yardım", hidden: () => !$showHelp, items: [
      { label: "Hakkında", onSelect: () => { $last = "Hakkında" } },
    ] },
  ]
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Segmented aria-label="Hareket" bind:value={$motion} options={[{ value: "scale", label: "Ölçek" }, { value: "fade", label: "Solma" }, { value: "rise", label: "Yükselme" }, { value: "none", label: "Yok" }]} />
      <Segmented aria-label="Boyut" bind:value={$size} options={[{ value: "sm", label: "Küçük" }, { value: "md", label: "Orta" }]} />
      <Toggle label="Alt + harf" bind:value={$mnemonics} />
      <Toggle label="Yavaş alt menü" bind:value={$slowHover} />
      <Toggle label="Yardım menüsü" bind:value={$showHelp} />
    </div>
    <MenuBar
      class="lab-bar"
      label="Belge menüsü"
      menus={menus}
      args={[doc]}
      mnemonics={$mnemonics}
      hoverDelay={$slowHover ? 600 : 120}
      motion={$motion}
      size={$size}
    />
    {/* What the last command was, and the state the View menu changes. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Badge class="lab-last">{`son komut: ${$last}`}</Badge>
      <Badge>{`ızgara: ${$grid ? "açık" : "kapalı"}`}</Badge>
      <Badge>{`yakınlık: %${$zoom}`}</Badge>
    </div>
  </div>
}
