import { External, Picture, Pipeline, StatusMark } from "../components/ui";
import { projects } from "../data/projects";
import type { Project } from "../data/types";
import { useMeta } from "../lib/meta";
import { Link } from "../lib/router";
import { NotFound } from "./NotFound";

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="cs-block" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className="cs-body">{children}</div>
    </section>
  );
}

const paras = (list: string[]) => list.map((t) => <p key={t}>{t}</p>);

export function CaseStudy({ slug }: { slug: string }) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project?.study) return <NotFound />;
  return <Study project={project} next={projects[(index + 1) % projects.length]} />;
}

function Study({ project: p, next }: { project: Project; next: Project }) {
  const s = p.study!;
  useMeta(`${p.title}, a case study by Lorith Karthikeyan`, p.summary, `/work/${p.slug}`);

  return (
    <article className="case">
      <header className="case-head">
        <div className="wrap">
          <Link to="/#work" className="back-link">
            All work
          </Link>
          <p className="case-category">{p.category}</p>
          <h1>{p.title}</h1>
          <p className="case-summary">{p.summary}</p>
          <dl className="case-facts">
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
            <div className="case-facts-wide">
              <dt>Technologies</dt>
              <dd>{p.stack.join(", ")}</dd>
            </div>
            {p.links?.length ? (
              <div className="case-facts-wide">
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
        </div>
      </header>

      {p.image && (
        <div className="wrap case-hero-image">
          <figure>
            <Picture img={p.image} eager sizes="(min-width: 1200px) 1100px, 100vw" />
            {p.image.caption && <figcaption>{p.image.caption}</figcaption>}
          </figure>
        </div>
      )}

      <div className="wrap case-content">
        <Block id="overview" title="Overview">
          {paras(s.overview)}
        </Block>
        <Block id="problem" title="The problem">
          {paras(s.problem)}
        </Block>
        <Block id="why" title="Why I built it">
          {paras(s.why)}
        </Block>
        <Block id="role" title="My role">
          {paras(s.role)}
        </Block>
        <Block id="architecture" title="Architecture">
          <p>{s.architecture.intro}</p>
          <Pipeline stages={s.architecture.stages} />
          {s.architecture.note && <p>{s.architecture.note}</p>}
        </Block>
        <Block id="challenges" title="Engineering challenges">
          <dl className="challenges">
            {s.challenges.map((c) => (
              <div key={c.title}>
                <dt>{c.title}</dt>
                <dd>{c.body}</dd>
              </div>
            ))}
          </dl>
        </Block>
        <Block id="implementation" title="Implementation details">
          <ul className="bullets">
            {s.implementation.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Block>
        {s.gallery?.length ? (
          <Block id="gallery" title="From the work">
            <div className="gallery">
              {s.gallery.map((g) => (
                <figure key={g.src}>
                  <Picture img={g} sizes="(min-width: 960px) 45vw, 100vw" />
                  {g.caption && <figcaption>{g.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </Block>
        ) : null}
        <Block id="outcome" title="Outcome">
          {paras(s.outcome)}
        </Block>
        <Block id="next" title="What's next">
          <ul className="bullets">
            {s.next.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Block>
      </div>

      <nav className="wrap" aria-label="Next case study">
        <div className="case-next">
          <p>Next case study</p>
          <Link to={`/work/${next.slug}`} className="case-next-link">
            {next.title}
          </Link>
        </div>
      </nav>
    </article>
  );
}
