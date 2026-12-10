import { useEffect, useRef, useState } from "react";

/** Stage Unreal showreel: poster until the visitor asks for it, then the real player. */
export function Showreel() {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="reel-player">
      <div className="reel-frame">
        {playing ? (
          <video
            src="/media/su-showreel-2026.mp4"
            poster="/media/su-showreel-2026-poster.jpg"
            controls
            autoPlay
            playsInline
            preload="auto"
          />
        ) : (
          <button type="button" className="reel-poster" onClick={() => setPlaying(true)}>
            <img src="/media/su-showreel-2026-poster.jpg" alt="" loading="lazy" />
            <span className="reel-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="34" height="34">
                <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
              </svg>
            </span>
            <span className="reel-play-label">Play the Stage Unreal showreel 2026 (4 min, sound on)</span>
          </button>
        )}
      </div>
      <figcaption className="film-meta">Stage Unreal showreel 2026. Edited by me in DaVinci Resolve. Shown with the studio's permission.</figcaption>
    </figure>
  );
}

/** Plate versus final comp of the same green-screen take, with a draggable split. */
export function PlateComp() {
  const box = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLVideoElement>(null);
  const comp = useRef<HTMLVideoElement>(null);
  const [split, setSplit] = useState(50);

  useEffect(() => {
    const el = box.current;
    const a = plate.current;
    const b = comp.current;
    if (!el || !a || !b) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sync = () => {
      if (Math.abs(a.currentTime - b.currentTime) > 0.06) a.currentTime = b.currentTime;
    };
    b.addEventListener("timeupdate", sync);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce) {
          a.currentTime = b.currentTime;
          void a.play().catch(() => {});
          void b.play().catch(() => {});
        } else {
          a.pause();
          b.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      b.removeEventListener("timeupdate", sync);
    };
  }, []);

  return (
    <figure className="pc">
      <div
        ref={box}
        className="pc-box"
        style={{ ["--split" as string]: `${split}%` }}
      >
        <video ref={plate} src="/media/sgncl-t186-plate.mp4" poster="/media/sgncl-t186-plate.jpg" muted loop playsInline preload="metadata" aria-hidden="true" />
        <video ref={comp} className="pc-comp" src="/media/sgncl-t186-comp.mp4" poster="/media/sgncl-t186-comp.jpg" muted loop playsInline preload="metadata" aria-hidden="true" />
        <span className="pc-tag pc-tag-l" aria-hidden="true">Plate</span>
        <span className="pc-tag pc-tag-r" aria-hidden="true">Comp</span>
        <span className="pc-handle" aria-hidden="true" />
        <input
          className="pc-range"
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Split between the green-screen plate and the final composite"
        />
      </div>
      <figcaption className="film-meta">
        Take T186 from a studio green-screen shoot. Left of the line is the camera original; right is the final comp from this pipeline. Drag to compare.
      </figcaption>
    </figure>
  );
}
