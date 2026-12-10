import type { Img, Stage, Status } from "../data/types";

export function Picture({ img, sizes = "100vw", eager = false, className }: { img: Img; sizes?: string; eager?: boolean; className?: string }) {
  return (
    <picture className={className}>
      <source srcSet={`${img.src}.webp`} type="image/webp" sizes={sizes} />
      <img
        src={`${img.src}.jpg`}
        alt={img.alt}
        width={img.w}
        height={img.h}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : undefined}
      />
    </picture>
  );
}

const live = new Set<Status>(["In use", "Live", "Delivered", "Staging"]);

/** Status is information: a filled key-green mark means it runs for real users today. */
export function StatusMark({ status }: { status: Status }) {
  return (
    <span className="status">
      <span className={live.has(status) ? "status-dot is-live" : "status-dot"} aria-hidden="true" />
      {status}
    </span>
  );
}

/** A pipeline drawn as an ordered list: the order is the point. */
export function Pipeline({ stages }: { stages: Stage[] }) {
  return (
    <ol className="pipeline">
      {stages.map((s, i) => (
        <li key={s.title} className="pipeline-stage">
          <span className="pipeline-index" aria-hidden="true">
            {i + 1}
          </span>
          <h3>{s.title}</h3>
          <p>{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function External({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
