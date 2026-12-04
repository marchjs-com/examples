import { StageTimer, type StagePhase } from "march/time"
import { Button, Card, Badge } from "march/ui"

// A HADİ Ankara meetup on stage: three speakers, seven minutes each. The moderator starts the timer, sees the phase in
// words beside the digits, and moves on to the next speaker, which starts a fresh timer.
// Use this composition for any agenda of timed slots: lightning talks, pitch nights, a panel with fixed answers.

const SPEAKERS = ["Deniz Aksoy · Mahalle bostanları", "Can Yıldız · Kampüste gönüllülük", "Zeynep Arslan · Gece koşuları"]

export function TalkPanel() {
  // `$i` is the current speaker, `$on` the running state shared with the timer (bind:running), `$phase` the last phase
  // reported by onPhase.
  let $i = 0
  let $on = false
  let $phase: StagePhase = "normal"
  // The phase in words for the moderator's badge: colour alone never carries the meaning.
  const note: Record<StagePhase, string> = { normal: "Akışta", warning: "Toparlama zamanı", danger: "Son dakika", overtime: "Süre doldu" }
  return <Card title="HADİ Ankara · Kızılay buluşması">
    <div sx={{ flex: "col", gap: 3 }}>
      <div sx={{ flex: ["row", "between", "wrap"], gap: 2 }}>
        <span sx={{ text: "bold" }}>{`Konuşmacı ${$i + 1} / ${SPEAKERS.length}`}</span>
        <Badge tone={$phase === "normal" ? "info" : $phase === "warning" ? "warn" : "danger"}>{note[$phase]}</Badge>
      </div>
      {/* A function child that reads $i draws a NEW StageTimer whenever the speaker changes: the simplest way to start
          each speaker from a full seven minutes, with no reset call.
          StageTimer props:
          - duration={7 * 60e3}, warning={2 * 60e3}: seven minutes, the warning colour two minutes before the end
            (danger keeps its default, one minute).
          - title: the speaker and the topic, above the digits.
          - bind:running: the moderator's own state; the timer's buttons and keys write it back.
          - onPhase: every phase change, with the time left; here it feeds the badge.
          Accessibility: the digits are a role="timer" named "Sahne zamanlayıcısı: 6:59"; a phase change is said once
          in a polite live region ("2 dakika kaldı"), never every second. */}
      {() => {
        const title = SPEAKERS[$i]
        return <StageTimer duration={7 * 60e3} warning={2 * 60e3} title={title} bind:running={$on}
          onPhase={(p: StagePhase) => { $phase = p }} />
      }}
      <Button variant="primary" disabled={$i === SPEAKERS.length - 1}
        on:click={() => { $on = false; $phase = "normal"; $i = $i + 1 }}>Sıradaki konuşmacı</Button>
    </div>
  </Card>
}
