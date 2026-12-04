// tones.ts: media made on the spot for the DownloadQueue examples, and a slow pretend network to download them from.
// Nothing here is a real file on a server: each "URL" maps to a short melody synthesized in the page (sine notes
// written as a WAV with march/media-out/wav), and simulatedFetcher from march/managers/offline streams those bytes in
// small chunks at a set speed, answering Range requests like a real server. So the progress ring fills, pause and
// resume work, and nothing is downloaded from anywhere. A real app leaves `fetcher` unset (the browser's fetch).
import { encodeWav } from "march/media-out/wav"
import { configureOffline, simulatedFetcher, offlineUrl } from "march/managers/offline"

/** Synthesizes `seconds` of a gentle melody (sine notes from `notes`, in Hz) and returns it as a WAV Blob. */
export function melody(notes: number[], seconds = 6): Blob {
  const rate = 22_050, n = Math.round(rate * seconds), ch = new Float32Array(n)
  const step = Math.round(n / notes.length)
  for (let i = 0; i < n; i++) {
    const k = Math.min(notes.length - 1, Math.floor(i / step)), t = (i % step) / rate
    // each note fades out over its own length, so the notes do not click into each other
    ch[i] = Math.sin(2 * Math.PI * notes[k]! * t) * 0.3 * Math.exp(-3 * t)
  }
  return new Blob([encodeWav({ channels: [ch], sampleRate: rate })], { type: "audio/wav" })
}

/** The pretend server: absolute URL → Blob. */
const FILES = new Map<string, Blob>()
/** Puts a file on the pretend server at `path` and returns its URL (absolute, the key the OfflineManager saves under). */
export function addFile(path: string, blob: Blob): string {
  const url = offlineUrl(path)
  FILES.set(url, blob)
  return url
}

/** Points the OfflineManager at the pretend server, downloading at `bytesPerSecond`. Call it once, before saving. */
export function slowNetwork(bytesPerSecond = 60_000): void {
  configureOffline({
    // own database and cache names keep these example files apart from anything else saved for offline use
    dbName: "examples-offline", cacheName: "examples-offline",
    fetcher: simulatedFetcher((url) => FILES.get(offlineUrl(url)), { bytesPerSecond }),
  })
}
