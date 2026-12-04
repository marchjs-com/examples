import { VideoMonitor, type MonitorEdit } from "march/components/video/video-monitor"
import { framesToTimecode } from "march/video/pro/timecode"
import { ListRow, Badge, Empty } from "march/ui"
import { appUrl } from "march/base"

// LoggingStation: an assistant editor logs the selects of an interview before the edit starts.
// Mark a good answer with I and O (or the buttons), then press Insert (",") to log it as a take or Overwrite (".") to
// replace the last take with the new range. Each take shows its SMPTE in / out timecode (march/video/pro/timecode at
// 25 fps) and its length; the editor later drags these into the bins as subclips. The transport keeps only what a
// logger needs (marks, go-to, step and play); the shuttle stays, J-K-L skims fast.
// Use this pattern for review and logging tools: the monitor gives frame-exact ranges, you decide what they become.
export function LoggingStation() {
  let $takes: { id: number; in: number; out: number }[] = []
  let next = 1
  const tc = (t: number) => framesToTimecode(Math.round(t * 25), 25)
  // A MonitorEdit carries the marks (null when one is not set) and the playhead.
  const range = (e: MonitorEdit) => ({ in: e.in ?? e.time, out: e.out ?? Math.min(12, (e.in ?? e.time) + 2) })
  const log = (e: MonitorEdit) => { $takes = [...$takes, { id: next++, ...range(e) }] }
  const replace = (e: MonitorEdit) => { $takes = $takes.length ? [...$takes.slice(0, -1), { id: $takes.at(-1)!.id, ...range(e) }] : [{ id: next++, ...range(e) }] }
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {/* transport: the parts to keep. labels: the edit buttons say what they do here. */}
    <VideoMonitor src={appUrl("media/video.webm")} fps={25} duration={12} width={640} height={360} muted
      transport={["marks", "goto", "step", "play", "edit"]} labels={{ insert: "Çekimi kaydet", overwrite: "Sonuncuyu değiştir" }}
      onInsert={log} onOverwrite={replace} />
    <div role="list" aria-label="Kayıtlı çekimler">
      {() => ($takes.length
        ? $takes.map((t) => <ListRow role="listitem" title={`Çekim ${t.id}`} sub={`${tc(t.in)} → ${tc(t.out)}`}
            trail={<Badge size="xs">{`${(t.out - t.in).toFixed(2)} sn`}</Badge>} />)
        : <Empty size="sm" title="Henüz çekim yok">I ve O ile bir aralık seçip Çekimi kaydet'e basın.</Empty>)}
    </div>
  </div>
}
