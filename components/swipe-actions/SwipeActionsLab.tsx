// SwipeActionsLab: the full-featured SwipeActions example; it uses every prop at least once.
//
// Props shown here: leading and trailing (each action: label, icon, color, destructive, disabled, onSelect, keepOpen),
// full, fullAt, group, open + onOpenChange (controlled), onAction, haptic, motion, menu, labels, disabled, class and
// content (children).
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SwipeActionsLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ListRow, Button, Toggle, Segmented } from "march/ui"
import { SwipeActions } from "march/touch"
import { check, trash, inbox, flag } from "march/icons"

export function SwipeActionsLab() {
  // The controlled open side ("leading", "trailing" or null for closed), the last action the row ran, how a full swipe
  // behaves ("both" sides, "trailing" only or "off"), whether motion is on and whether the whole row is disabled.
  let $open: "leading" | "trailing" | null = null
  let $log = "—"
  let $full = "both"
  let $motion = true
  let $off = false
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The controls. The three buttons write the controlled `open` state (the row follows them); the Segmented picks
        the `full` behaviour; the two Toggles switch `motion` and `disabled`. */}
    <div sx={{ flex: ["row", "center", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $open = "leading"}>Baştakileri aç</Button>
      <Button size="sm" on:click={() => $open = "trailing"}>Sondakileri aç</Button>
      <Button size="sm" variant="ghost" on:click={() => $open = null}>Kapat</Button>
      <Segmented aria-label="Tam kaydırma" size="sm" bind:value={$full}
        options={[{ value: "both", label: "İki yan" }, { value: "trailing", label: "Son" }, { value: "off", label: "Yok" }]} />
      <Toggle label="Hareket" bind:value={$motion} />
      <Toggle label="Kapalı" bind:value={$off} />
    </div>
    {/* Visible output: which side is open and which action ran last (side and index). */}
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `açık: ${$open ?? "yok"} · son: ${$log}`}</span>
    {() => {
      // `full` and `motion` are read once when the row is built, so a change of the controls rebuilds the row
      // (the row itself does not watch them).
      const full = $full, motion = $motion
      // The row, prop group by prop group:
      // - class / group: our class (used by the tests); rows with the same group name keep only one open at a time.
      // - open / onOpenChange: the controlled open side. The component asks to open or close through onOpenChange
      //   (a swipe, a tap outside), and we write the new value back.
      // - onAction: runs after any action ran, with the side and the action's index.
      // - leading: actions revealed by swiping toward the end; each has a label, an icon and a color token.
      // - trailing: actions revealed on the other side. "Sil" is `destructive` (drawn in the danger color, the
      //   outermost action, so a full swipe runs it), "Arşivle" has `keepOpen` (the row stays open after it runs) and
      //   "İşaretle" is `disabled`: shown but not usable.
      // - full / fullAt: which sides run their outermost action on a full swipe (true, false or one side), and the
      //   share of the width (0.5 = half) that counts as full.
      // - haptic: the vibration kind on a full swipe. motion: the snap's duration and easing, or false to snap at once.
      // - menu / labels: the "more actions" button for keyboard and screen-reader users, and its accessible name.
      // - disabled: no swiping and no actions; an accessor, so it follows the toggle.
      return <SwipeActions class="lab-swipe" group="lab"
        open={() => $open} onOpenChange={(s) => $open = s}
        onAction={(side, i) => $log = `${side} ${i}`}
        leading={[{ label: "Okundu", icon: check, color: "brand-blue", onSelect: () => {} }]}
        trailing={[
          { label: "Sil", icon: trash, destructive: true, onSelect: () => {} },
          { label: "Arşivle", icon: inbox, color: "brand-green", keepOpen: true, onSelect: () => {} },
          { label: "İşaretle", icon: flag, color: "brand-purple", disabled: true },
        ]}
        full={full === "off" ? false : full === "both" ? true : "trailing"} fullAt={0.5} haptic="heavy"
        motion={motion ? { duration: 220, easing: "easeOutBack" } : false} menu labels={{ menu: "Satır eylemleri" }}
        disabled={() => $off}>
        <ListRow title="Elif Yılmaz" sub="Cumartesi koşusu için rota" />
      </SwipeActions>
    }}
  </div>
}
