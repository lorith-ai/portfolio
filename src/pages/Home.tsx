import { MocapFigure } from "../components/MocapFigure";
import { External, Picture, StatusMark } from "../components/ui";
import { moreWork, projects } from "../data/projects";
import { education, experience, expertise, filmWork, recognition, site } from "../data/site";
import { Link } from "../lib/router";
import { useMeta } from "../lib/meta";

export function Home() {
  useMeta(
    "Lorith Karthikeyan, AI/ML engineer",
    site.description,
    "/",
  );
  return (
    <>
      <Hero />
      <SelectedWork />
      <MoreWork />
      <Film />
      <Experience />
      <Expertise />
      <About />
      <Contact />
    </>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <h1 id="hero-title" className="hero-name">
          <span>Lorith</span> <span>Karthikeyan</span>
        </h1>
        <div className="hero-copy">
          <p className="hero-statement">
            I build intelligent systems and the software that puts them to work, from local LLM assistants and markerless motion
            capture to compositing pipelines for film.
          </p>
          <p className="hero-sub">
            AI/ML engineer and computer science undergraduate in Chennai. Lead AI Developer at Stage Unreal, a virtual production
            studio, and co-founder of Blurokin.
          </p>
          <div className="actions">
            <Link to="/#work" className="button button-solid">
              See selected work
            </Link>
            <a href={site.resume} className="button" download>
              Download résumé (PDF)
            </a>
          </div>
        </div>
        <div className="hero-figure">
          <MocapFigure />
        </div>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="work-title">Selected work</h2>
          <p>
            Seven projects, ordered by how much engineering they hold. Each one opens into a case study with the architecture, the
            problems that took longest, and what is still unfinished.
          </p>
        </header>
        <ul className="work-list">
          {projects.map((p, i) => (
            <li key={p.slug} className={i === 0 ? "work-row is-feature" : "work-row"}>
              <div className="work-text">
                <h3>
                  <Link to={`/work/${p.slug}`} className="work-link">
                    {p.title}
                  </Link>
                </h3>
                <p className="work-summary">{p.summary}</p>
                <dl className="facts">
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
                    <dt>Built with</dt>
                    <dd>{p.stack.slice(0, 5).join(", ")}</dd>
                  </div>
                </dl>
              </div>
              <div className="work-visual" aria-hidden={p.image ? undefined : true}>
                {p.image ? (
                  <Picture img={p.image} sizes="(min-width: 960px) 60vw, 100vw" />
                ) : (
                  <ol className="schematic">
                    {p.study?.architecture.stages.map((s) => (
                      <li key={s.title}>{s.title}</li>
                    ))}
                  </ol>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function MoreWork() {
  return (
    <section className="section section-tight" aria-labelledby="more-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="more-title">More projects and experiments</h2>
          <p>Research, studio tools, hackathon builds and smaller products. Status says exactly how far each one got.</p>
        </header>
        <div className="table-wrap">
          <table className="index-table">
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col">What it does</th>
                <th scope="col">Where</th>
                <th scope="col">Year</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {moreWork.map((m) => (
                <tr key={m.title}>
                  <th scope="row">
                    {m.href ? <External href={m.href}>{m.title}</External> : m.title}
                    {m.repo && (
                      <span className="index-code">
                        <External href={m.repo}>Code</External>
                      </span>
                    )}
                  </th>
                  <td>
                    {m.what}
                    <span className="index-stack">{m.stack}</span>
                  </td>
                  <td>{m.context}</td>
                  <td>{m.year}</td>
                  <td>
                    <StatusMark status={m.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Film() {
  const [lead, ...rest] = filmWork;
  const withImage = rest.filter((f) => f.image);
  const textOnly = rest.filter((f) => !f.image);
  return (
    <section id="film" className="section stage" aria-labelledby="film-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="film-title">Film and creative technology</h2>
          <p>
            The other half of my work happens on set and in the edit. It is where engineering gets judged by people who look, not
            read: directors, cinematographers and an audience.
          </p>
        </header>

        <article className="film-lead">
          {lead.image && <Picture img={{ ...lead.image }} sizes="(min-width: 960px) 66vw, 100vw" />}
          <div className="film-lead-text">
            <h3>{lead.title}</h3>
            <p className="film-meta">{lead.meta}</p>
            <p>{lead.body}</p>
          </div>
        </article>

        <div className="film-grid">
          {withImage.map((f) => (
            <article key={f.title} className="film-item film-item-image">
              {f.image && <Picture img={f.image} sizes="(min-width: 960px) 40vw, 100vw" />}
              <h3>{f.title}</h3>
              <p className="film-meta">{f.meta}</p>
              <p>{f.body}</p>
            </article>
          ))}
          <div className="film-text-list">
            {textOnly.map((f) => (
              <article key={f.title} className="film-item">
                <h3>{f.href ? <External href={f.href}>{f.title}</External> : f.title}</h3>
                <p className="film-meta">{f.meta}</p>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="exp-title">Experience and leadership</h2>
        </header>
        <ol className="timeline">
          {experience.map((r) => (
            <li key={r.org + r.title} className="role">
              <p className="role-when">{r.when}</p>
              <div className="role-head">
                <h3>
                  {r.title}, {r.href ? <External href={r.href}>{r.org}</External> : r.org}
                </h3>
                {r.where && <p className="role-where">{r.where}</p>}
                {r.about && <p className="role-about">{r.about}</p>}
              </div>
              <ul className="role-points">
                {r.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="split">
          <div>
            <h3 className="sub-title">Education</h3>
            <p className="edu-degree">{education.degree}</p>
            <p>{education.school}</p>
            <p className="muted">{education.when}</p>
          </div>
          <div>
            <h3 className="sub-title">Recognition</h3>
            <ul className="plain-list">
              {recognition.map((r) => (
                <li key={r.what}>
                  <strong>{r.what}</strong>
                  <span>{r.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section id="expertise" className="section section-alt" aria-labelledby="skills-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="skills-title">Technical expertise</h2>
          <p>Grouped by the problems I use them for. Everything listed here appears in a project above.</p>
        </header>
        <div className="expertise">
          {expertise.map((a) => (
            <section key={a.name} className="expertise-area" aria-label={a.name}>
              <h3>{a.name}</h3>
              <p>{a.text}</p>
              <p className="tools">{a.tools.join(", ")}</p>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap about">
        <div className="about-portrait">
          <Picture img={{ src: "/media/portrait", alt: "Portrait of Lorith Karthikeyan outdoors, wearing sunglasses", w: 640, h: 640 }} sizes="320px" />
        </div>
        <div className="about-text">
          <h2 id="about-title">About</h2>
          <p className="lede">
            I'm a computer science student specialising in AI and machine learning at SRM Institute of Science and Technology,
            Chennai, graduating in 2028. Most of what I know, I learned by building for people who needed it to work.
          </p>
          <p>
            That has meant a virtual production studio that needs keys to hold and motion to land, my mother's Bharatanatyam school
            that needs fees and attendance to add up, hackathon judges with ten minutes to spare, and my own desk, where Jarvis
            runs every day.
          </p>
          <p>
            At Stage Unreal I work where AI meets the film set: compositing, motion capture, previz and the tools around them.
            Outside it, I co-founded Blurokin, a B2B software company, and I build products end to end.
          </p>
          <h3 className="sub-title">How I work</h3>
          <ul className="principles">
            <li>I build with AI coding agents, and I read and test everything they write before it ships.</li>
            <li>Anything with consequences, like sending a message or taking money, waits for a person to confirm it.</li>
            <li>I would rather state a limitation than publish a number I have not measured.</li>
          </ul>
          <p>
            I'm looking for internships in AI/ML engineering, applied AI, computer vision and generative AI, including full-time
            six-month in-office roles.
          </p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section stage contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">Get in touch</h2>
        <p className="contact-lede">For internships, collaborations or a question about any project here, email is quickest.</p>
        <a className="contact-email" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <ul className="contact-links">
          {site.links.map((l) => (
            <li key={l.href}>
              <External href={l.href}>{l.label}</External>
            </li>
          ))}
          <li>
            <a href={site.resume} download>
              Résumé (PDF)
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
