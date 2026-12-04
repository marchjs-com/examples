import { Video360 } from "march/components/video/video-360"

// PanoramaTour: a 360° picture you look around in: drag, wheel or pinch to zoom, arrow keys and + / −, Home resets.
// It turns slowly by itself until the first touch; the compass shows where forward is.
// Use this pattern for tours, real-estate rooms, event venues. (The picture here is not a real equirectangular
// panorama: any 2:1 picture works the same way.)
export function PanoramaTour() {
  // image: a still panorama (src for a 360° video). autoRotate: degrees per second until the first touch.
  return <div style={{ aspectRatio: "16 / 9", borderRadius: "1rem", overflow: "hidden" }}>
    <Video360 image="/media/dusk.jpg" autoRotate={8} />
  </div>
}
