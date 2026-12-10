import { useEffect, useRef, useState } from "react";

/**
 * Plays back real triangulated keypoints from take B_02 of the markerless
 * capture (Pose2Sim). Binary layout: Int16 header [frames, actors, markers, fps],
 * then frames × actors × markers × xyz in millimetres, Y up.
 */

// Pose2Sim body keypoint order used in the take.
const BONES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 6], [3, 4], [4, 5], // right leg
  [0, 7], [7, 8], [8, 9], [9, 12], [9, 10], [10, 11], // left leg
  [1, 7], [0, 13], [13, 14], [14, 15], // spine, head
  [13, 16], [16, 17], [17, 18], // right arm
  [13, 19], [19, 20], [20, 21], // left arm
];
const WRISTS = [18, 21];
const HEAD = 14;

interface Take {
  frames: number;
  actors: number;
  markers: number;
  fps: number;
  data: Int16Array;
}

function readVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function MocapFigure({ colors }: { colors?: { ink: string; line: string; key: string } } = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [take, setTake] = useState<Take | null>(null);
  const [failed, setFailed] = useState(false);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [playing, setPlaying] = useState(!reduce);
  const playingRef = useRef(playing);
  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    let cancelled = false;
    fetch("/data/mocap-b02.bin")
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.arrayBuffer();
      })
      .then((buf) => {
        if (cancelled) return;
        const all = new Int16Array(buf);
        setTake({ frames: all[0], actors: all[1], markers: all[2], fps: all[3], data: all.subarray(4) });
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap || !take) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { frames, actors, markers, fps, data } = take;
    const stride = actors * markers * 3;
    const ink = colors?.ink ?? (readVar("--color-paper") || "#f2f0ea");
    const line = colors?.line ?? (readVar("--color-line") || "#2a2b2f");
    const key = colors?.key ?? (readVar("--color-key") || "#00b140");

    // Frame where the two performers' hands are closest: the handshake.
    const closest = (f: number) => {
      let best = Infinity;
      let pair: [number, number] = [WRISTS[0], WRISTS[0]];
      for (const a of WRISTS)
        for (const b of WRISTS) {
          const i = f * stride + a * 3;
          const j = f * stride + markers * 3 + b * 3;
          const d = Math.hypot(data[i] - data[j], data[i + 1] - data[j + 1], data[i + 2] - data[j + 2]);
          if (d < best) {
            best = d;
            pair = [a, b];
          }
        }
      return { gap: best, pair };
    };
    const wristGap = (f: number) => closest(f).gap;
    let contactFrame = 0;
    let minGap = Infinity;
    for (let f = 0; f < frames; f++) {
      const g = wristGap(f);
      if (g < minGap) {
        minGap = g;
        contactFrame = f;
      }
    }

    let w = 0;
    let h = 0;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // Camera orbit state.
    let theta = -0.6;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    let t = reduce ? contactFrame / fps : 0;
    let visible = true;
    let raf = 0;
    let prev = performance.now();

    const project = (x: number, y: number, z: number) => {
      // millimetres to metres, centre the pair, orbit around Y.
      const X = x / 1000, Y = y / 1000 - 0.9, Z = z / 1000;
      const c = Math.cos(theta), s = Math.sin(theta);
      const rx = X * c - Z * s;
      const rz = X * s + Z * c;
      // slight downward tilt
      const tilt = 0.4;
      const ry = Y * Math.cos(tilt) - rz * Math.sin(tilt);
      const rz2 = Y * Math.sin(tilt) + rz * Math.cos(tilt);
      const dist = 5.0;
      const scale = Math.min(w * 1.3, h * 1.55);
      const p = scale / (dist + rz2);
      return [w / 2 + rx * p, h * 0.46 - ry * p, p] as const;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const f = Math.floor(t * fps) % frames;
      const base = f * stride;

      // Floor grid, 0.5 m spacing, fading out from the centre.
      ctx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        const v = i * 500;
        const a = 1 - Math.abs(i) / 4;
        ctx.strokeStyle = line;
        ctx.globalAlpha = 0.9 * a;
        let p1 = project(v, 0, -1500), p2 = project(v, 0, 1500);
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
        p1 = project(-1500, 0, v); p2 = project(1500, 0, v);
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      const near = closest(f);
      const touching = near.gap < 200;

      for (let a = 0; a < actors; a++) {
        const o = base + a * markers * 3;
        const pts = Array.from({ length: markers }, (_, m) => project(data[o + m * 3], data[o + m * 3 + 1], data[o + m * 3 + 2]));

        // Contact shadow: feet projected to the floor.
        ctx.fillStyle = ink;
        ctx.globalAlpha = 0.08;
        const hip = project(data[o], 0, data[o + 2]);
        ctx.beginPath();
        ctx.ellipse(hip[0], hip[1], hip[2] * 0.28, hip[2] * 0.07, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        for (const [i, j] of BONES) {
          ctx.moveTo(pts[i][0], pts[i][1]);
          ctx.lineTo(pts[j][0], pts[j][1]);
        }
        ctx.stroke();

        // Head
        const hd = pts[HEAD];
        ctx.beginPath();
        ctx.arc(hd[0], hd[1] - hd[2] * 0.04, hd[2] * 0.085, 0, Math.PI * 2);
        ctx.stroke();

        // Joints
        for (let m = 0; m < markers; m++) {
          const hot = touching && m === near.pair[a];
          ctx.fillStyle = hot ? key : ink;
          const r = hot ? 4.5 : 2.2;
          ctx.beginPath();
          ctx.arc(pts[m][0], pts[m][1], r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (!dragging) {
        if (playingRef.current) theta += 0.06 * dt;
        theta += vel;
        vel *= 0.92;
      }
      if (playingRef.current) t += dt;
      draw();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const start = () => {
      if (!raf) {
        prev = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      if (visible) start();
    });
    io.observe(canvas);
    const onVis = () => {
      visible = !document.hidden;
      if (visible) start();
    };
    document.addEventListener("visibilitychange", onVis);

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      theta += dx * 0.008;
      vel = dx * 0.0016;
      if (!raf) draw();
    };
    const up = () => {
      dragging = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") theta -= 0.15;
      else if (e.key === "ArrowRight") theta += 0.15;
      else return;
      e.preventDefault();
      draw();
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("keydown", onKey);

    start();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("keydown", onKey);
    };
  }, [take, reduce, colors]);

  return (
    <figure className="mocap">
      <div ref={wrapRef} className="mocap-stage">
        {failed ? (
          <img src="/media/mocap-b02-unreal.jpg" alt="Two Unreal Engine mannequins shaking hands, driven by captured motion" className="mocap-fallback" />
        ) : (
          <canvas
            ref={canvasRef}
            tabIndex={0}
            role="img"
            aria-label="Two stick figures shaking hands, animated from real motion capture data. Drag or use the arrow keys to turn the view."
          />
        )}
      </div>
      <figcaption className="mocap-caption">
        <p>
          The real take, live: B_02, triangulated keypoints for both performers, drawn in your browser. Their hands turn green when
          they touch. Drag or use the arrow keys to turn the view.
        </p>
        {!failed && (
          <button type="button" className="text-button" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>
            {playing ? "Pause" : "Play"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
