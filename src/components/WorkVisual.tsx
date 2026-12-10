import type { Project } from "../data/types";
import { Picture } from "./ui";

/**
 * The visual for each project in the work reel. Projects with real imagery show it;
 * the rest show one true number or idea from the project, set large.
 */
export function CardVisual({ project: p }: { project: Project }) {
  if (p.image) {
    return (
      <div className="card-visual">
        <Picture img={p.image} sizes="(min-width: 760px) 584px, 296px" />
      </div>
    );
  }
  const fills: Record<string, { bg: string; fg: string; body: React.ReactNode }> = {
    "virtual-production-compositing": {
      bg: "var(--color-key)",
      fg: "var(--color-ink)",
      body: (
        <div className="card-fill fill fill-big" style={{ justifyContent: "space-between", fontSize: "4.25rem" }}>
          <span>Plate</span>
          <span>Key</span>
          <span>Comp</span>
        </div>
      ),
    },
    "digi-abhinaya": {
      bg: "var(--color-paper)",
      fg: "var(--color-ink)",
      body: (
        <div className="card-fill fill" style={{ justifyContent: "flex-end" }}>
          <span className="fill-big" style={{ fontSize: "8.75rem" }}>160</span>
          <span style={{ marginTop: "0.75rem" }}>tests passing before staging</span>
        </div>
      ),
    },
    jarvis: {
      bg: "var(--color-card)",
      fg: "var(--color-paper)",
      body: (
        <div className="card-fill fill" style={{ justifyContent: "space-between" }}>
          <span className="muted">runs on</span>
          <span className="fill-big" style={{ fontSize: "5.75rem" }}>16 GB</span>
          <span>of laptop VRAM. No cloud.</span>
        </div>
      ),
    },
    "thor-robot-rig": {
      bg: "var(--color-paper)",
      fg: "var(--color-ink)",
      body: (
        <div className="card-fill fill" style={{ justifyContent: "flex-end" }}>
          <span className="fill-big" style={{ fontSize: "7.5rem" }}>6 axes</span>
          <span style={{ marginTop: "0.75rem" }}>each clamped to the real robot's limits</span>
        </div>
      ),
    },
    qsign: {
      bg: "var(--color-card)",
      fg: "var(--color-paper)",
      body: (
        <div className="card-fill fill" style={{ justifyContent: "space-between" }}>
          <span className="muted">Bell test, CHSH value near</span>
          <span className="fill-big" style={{ fontSize: "7.5rem" }}>2√2</span>
          <span>the quantum limit, signed with ML-DSA-65</span>
        </div>
      ),
    },
    "viso-sentinel": {
      bg: "var(--color-key)",
      fg: "var(--color-ink)",
      body: (
        <div className="card-fill fill" style={{ justifyContent: "flex-end" }}>
          <span className="fill-big" style={{ fontSize: "8.75rem" }}>0</span>
          <span style={{ marginTop: "0.75rem" }}>face photos stored. Embeddings only.</span>
        </div>
      ),
    },
  };
  const f = fills[p.slug];
  return (
    <div className="card-visual" style={{ background: f?.bg, color: f?.fg }} aria-hidden="true">
      {f?.body}
    </div>
  );
}

/** Full-screen hero backdrop for a case study. */
export function CaseBackdrop({ project }: { project: Project }) {
  return caseHero(project).node;
}

function caseHero(p: Project): { node: React.ReactNode; ink: boolean } {
  if (p.image) {
    return {
      ink: false,
      node: (
        <>
          <div className="frame" style={{ position: "absolute", inset: 0 }}>
            <img className="parallax" src={`${p.image.src}.jpg`} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div className="cs-shade" />
        </>
      ),
    };
  }
  switch (p.slug) {
    case "virtual-production-compositing":
      return {
        ink: false,
        node: (
          <>
            <img src="/media/alibi-freightyard-0240.jpg" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            <div className="wipe" style={{ position: "absolute", inset: 0, background: "var(--color-key)" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(14,15,17,.2), rgba(14,15,17,.6) 40%, rgba(14,15,17,.94))" }} />
          </>
        ),
      };
    case "jarvis":
      return {
        ink: false,
        node: (
          <>
            <div style={{ position: "absolute", inset: 0, background: "#0b1124" }} />
            {[
              [520, "#3fd0ff", 14],
              [420, "#8b6cff", 10],
              [330, "#ff4fd8", 7],
            ].map(([w, c, d]) => (
              <div
                key={String(w)}
                className="orb-ring"
                style={{
                  width: Number(w), height: Number(w), margin: `-${Number(w) / 2}px 0 0 -${Number(w) / 2}px`,
                  borderTopColor: String(c), borderRightColor: String(c), animationDuration: `${d}s`,
                }}
              />
            ))}
            <div className="orb-core" />
          </>
        ),
      };
    case "thor-robot-rig":
      return {
        ink: true,
        node: (
          <>
            <div style={{ position: "absolute", inset: 0, background: "var(--color-paper)" }} />
            {[640, 540, 440, 340, 240, 140].map((w, i) => (
              <div
                key={w}
                className="axis-ring"
                style={{ width: w, height: w, margin: `-${w / 2}px 0 0 -${w / 2}px`, animationDuration: `${40 - i * 6}s`, animationDirection: i % 2 ? "reverse" : "normal" }}
              />
            ))}
          </>
        ),
      };
    case "digi-abhinaya":
      return {
        ink: true,
        node: (
          <>
            <div style={{ position: "absolute", inset: 0, background: "var(--color-paper)" }} />
            <p className="ghost-num ghost-text" data-text="160" aria-hidden="true" style={{ right: "-2%", top: "6%", fontSize: "clamp(12rem, 30vw, 27rem)", color: "#e2dfd6" }} />
          </>
        ),
      };
    case "qsign":
      return {
        ink: false,
        node: (
          <>
            <div style={{ position: "absolute", inset: 0, background: "#12141a" }} />
            <p className="ghost-num ghost-text" data-text="2√2" aria-hidden="true" style={{ right: "4%", top: "6%", fontSize: "clamp(10rem, 26vw, 24rem)", color: "#1f232c" }} />
          </>
        ),
      };
    case "viso-sentinel":
      return {
        ink: true,
        node: (
          <>
            <div style={{ position: "absolute", inset: 0, background: "var(--color-key)" }} />
            <div className="scan-grid" />
            <div className="scan-line" />
          </>
        ),
      };
    default:
      return { ink: false, node: null };
  }
}
