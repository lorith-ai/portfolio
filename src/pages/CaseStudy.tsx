import type { CSSProperties, ReactNode } from "react";
import { MocapFigure } from "../components/MocapFigure";
import { PlateComp } from "../components/StudioMedia";
import { External, StatusMark } from "../components/ui";
import { CaseBackdrop } from "../components/WorkVisual";
import { projects } from "../data/projects";
import type { Project } from "../data/types";
import { useMeta } from "../lib/meta";
import { Link } from "../lib/router";
import { NotFound } from "./NotFound";

// Heroes drawn on a light ground need dark type.
const INK_HERO = new Set(["digi-abhinaya", "thor-robot-rig", "viso-sentinel"]);

export function CaseStudy({ slug }: { slug: string }) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project?.study) return <NotFound />;
  return <Study project={project} next={projects[(index + 1) % projects.length]} />;
}

function Block({ title, children, big = false }: { title: string; children: ReactNode; big?: boolean }) {
  return (
    <section className="cs-block wrap grid-12" aria-label={title}>
      <h2 className="display label rise">{title}</h2>
      <div className={big ? "body big rise" : "body rise"}>{children}</div>
    </section>
  );
}

const paras = (list: string[]) => list.map((t) => <p key={t}>{t}</p>);

function Study({ project: p, next }: { project: Project; next: Project }) {
  const s = p.study!;
  useMeta(`${p.title}, a case study by Lorith Karthikeyan`, p.summary, `/work/${p.slug}`);
  const ink = INK_HERO.has(p.slug);

  return (
    <article>
      <section className="cs-hero" aria-labelledby="cs-title" style={{ color: ink ? "var(--color-ink)" : "var(--color-paper)" }}>
        <CaseBackdrop project={p} />
        <div className="cs-hero-text lift">
          <p style={{ fontWeight: 500, marginBottom: "1.1rem" }}>
            <Link to="/#work" style={{ marginRight: "1rem" }}>
              All work
            </Link>
            {p.category}, {p.context}
          </p>
          <h1 id="cs-title" className="display">
            {p.title}
          </h1>
          <p className="lede">{p.summary}</p>
        </div>
      </section>

      <section className="facts" aria-label="Project facts">
        <dl className="wrap" style={{ margin: "0 auto" }}>
          <div>
            <dt>Role</dt>
            <dd>{p.role}</dd>
          </div>
          <div>
            <dt>Context</dt>
            <dd>{p.context}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>
              <StatusMark status={p.status} />
            </dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{p.year}</dd>
          </div>
          <div className="tech">
            <dt>Technologies</dt>
            <dd>{p.stack.join(", ")}</dd>
          </div>
          {p.links?.length ? (
            <div className="tech">
              <dt>Links</dt>
              <dd>
                {p.links.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && ", "}
                    <External href={l.href}>{l.label}</External>
                  </span>
                ))}
              </dd>
            </div>
          ) : null}
        </dl>
      </section>

      <Block title="Overview" big>
        {paras(s.overview)}
      </Block>
      <Block title="The problem">{paras(s.problem)}</Block>

      <section className="quote wrap" aria-label="Why I built it">
        <p className="kicker">Why I built it</p>
        <p className="big rise">{s.why.join(" ")}</p>
      </section>

      <Block title="My role">{paras(s.role)}</Block>

      <section className="section wrap" aria-labelledby="cs-arch" style={{ borderTop: "1px solid var(--color-line)" }}>
        <h2 id="cs-arch" className="display display-xl rise" style={{ marginBottom: "1.25rem" }}>
          Architecture
        </h2>
        <p style={{ maxWidth: "60ch", fontSize: "1.2rem", marginBottom: "3rem" }}>{s.architecture.intro}</p>
        <div className="rule-draw" aria-hidden="true" />
        <ol className="stages">
          {s.architecture.stages.map((st, i) => (
            <li key={st.title} className="stage-rise" style={{ "--r": `entry ${5 + i * 6}% cover ${28 + i * 6}%` } as CSSProperties}>
              <p className="n" aria-hidden="true">
                {i + 1}
              </p>
              <h3>{st.title}</h3>
              <p>{st.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {p.slug === "markerless-motion-capture" && (
        <section className="section wrap" aria-labelledby="cs-live" style={{ paddingTop: 0 }}>
          <h2 id="cs-live" className="display display-md rise" style={{ marginBottom: "2rem" }}>
            The take, live
          </h2>
          <MocapFigure />
        </section>
      )}

      {p.slug === "virtual-production-compositing" && (
        <section className="section wrap" aria-labelledby="cs-pc" style={{ paddingTop: 0 }}>
          <h2 id="cs-pc" className="display display-md rise" style={{ marginBottom: "2rem" }}>
            Plate and comp
          </h2>
          <PlateComp />
        </section>
      )}

      <section className="section wrap" aria-labelledby="cs-ch">
        <h2 id="cs-ch" className="display display-xl rise" style={{ marginBottom: "2.5rem" }}>
          Engineering
          <br />
          challenges
        </h2>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, borderTop: "1px solid var(--color-paper)" }}>
          {s.challenges.map((c) => (
            <li key={c.title} className="challenge rise">
              <h3 className="title">{c.title}</h3>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <Block title="Implementation details">
        <ul>
          {s.implementation.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Block>

      {s.gallery?.length ? (
        <section className="section wrap" aria-labelledby="cs-gal" style={{ borderTop: "1px solid var(--color-line)" }}>
          <h2 id="cs-gal" className="display display-md rise" style={{ marginBottom: "2.5rem" }}>
            From the work
          </h2>
          <div className="gallery">
            {s.gallery.map((g) => (
              <figure key={g.src}>
                <div className="frame">
                  <img className="parallax" src={`${g.src}.jpg`} alt={g.alt} loading="lazy" />
                </div>
                {g.caption && <figcaption>{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section className="on-paper" aria-labelledby="cs-out">
        <div className="section wrap grid-12">
          <h2 id="cs-out" className="display rise" style={{ gridColumn: "1 / span 5", fontSize: "clamp(3rem, 6vw, 6rem)" }}>
            Outcome
          </h2>
          <div className="rise" style={{ gridColumn: "6 / -1", fontSize: "1.35rem", lineHeight: 1.45 }}>
            {paras(s.outcome)}
          </div>
          <h3 className="title" style={{ gridColumn: "1 / span 5", fontSize: "2.1rem" }}>
            What's next
          </h3>
          <ul style={{ gridColumn: "6 / -1", margin: 0, paddingLeft: "1.3rem", listStyle: "disc", display: "grid", gap: "0.75rem", fontSize: "1.15rem" }}>
            {s.next.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <nav aria-label="Next case study">
        <Link to={`/work/${next.slug}`} className="next-link cta">
          <span className="wrap" style={{ display: "block" }}>
            <span style={{ display: "block", marginBottom: "1rem" }}>Next case study</span>
            <span className="display" style={{ display: "block" }}>
              {next.title}
            </span>
          </span>
        </Link>
      </nav>
    </article>
  );
}
