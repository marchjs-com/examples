// AuditReport: a real-life DependencyTree. A dependency audit of a web app: outdated and vulnerable packages, a
// repeated one and a cycle, and an advice panel for the chosen package.
//
// What it shows and why:
// - The summary line counts unique packages, repeats, cycles and each status, so the headline ("2 vulnerable") is
//   visible before anyone opens a branch.
// - A cycle (event-bus → event-store → event-bus) is flagged where it closes and stops there, so the tree never loops.
// - onSelect gives the chosen package with its path from the root ("why is this here?"). We turn it into advice with
//   an Alert: update, replace or install. The breadcrumbs under the tree jump back to any step of that path.
// - statuses: we add our own "pinned" status with its label and dot tone, next to the built-in ones.
// Adapt it: build `data` from your lockfile or your build graph; the statuses can be anything your audit knows.
import { DependencyTree, type Dependency, type DependencyPick } from "march/workspace"
import { Alert } from "march/ui"

const tslib: Dependency = { name: "tslib", version: "2.6.2" }
const bus: Dependency = { name: "event-bus", version: "1.2.0", dependencies: [] }
;(bus.dependencies as Dependency[]).push({ name: "event-store", version: "1.2.0", dependencies: [bus] })

const APP: Dependency = { name: "magaza-web", version: "2.4.0", dependencies: [
  { name: "router", version: "4.2.0", status: "outdated", note: "5.0.0 çıktı", dependencies: [tslib] },
  { name: "charts", version: "3.1.0", status: "vulnerable", note: "CVE-2026-1042", dependencies: [tslib, { name: "color-scale", version: "1.0.4", status: "vulnerable" }] },
  { name: "payments-sdk", version: "8.0.1", status: "pinned", dependencies: [{ name: "fetch-retry", version: "5.0.6" }] },
  bus,
  { name: "image-tools", version: "0.9.0", status: "missing" },
] }

// What to do about a package, from its status.
function advice(p: DependencyPick): { tone: "info" | "warn" | "danger" | "success"; text: string } {
  const d = p.dependency
  if (p.cycle) return { tone: "warn", text: `${d.name} kendine dolaylı olarak bağlı: döngüyü kırmak için ortak kodu ayrı bir pakete taşıyın.` }
  switch (d.status) {
    case "vulnerable": return { tone: "danger", text: `${d.name} ${d.version} güvenlik açığı taşıyor (${d.note ?? "ayrıntı yok"}). Hemen güncelleyin.` }
    case "outdated": return { tone: "warn", text: `${d.name} eski: ${d.note ?? "yeni sürüm var"}.` }
    case "missing": return { tone: "danger", text: `${d.name} kurulmamış: npm ci yeniden çalıştırılmalı.` }
    case "pinned": return { tone: "info", text: `${d.name} bilerek sabitlendi; sözleşme değişmeden güncellemeyin.` }
    default: return { tone: "success", text: `${d.name} güncel. Yol: ${p.path.join(" › ")}` }
  }
}

export function AuditReport() {
  let $pick: DependencyPick | null = null
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <DependencyTree data={APP} depth={2} statuses={{ pinned: { label: "sabit", tone: "info" } }} onSelect={(p) => { $pick = p }} />
    {() => {
      if (!$pick) return <Alert tone="info">Öneri görmek için bir pakete tıklayın.</Alert>
      const a = advice($pick)
      return <Alert tone={a.tone}>{a.text}</Alert>
    }}
  </div>
}
