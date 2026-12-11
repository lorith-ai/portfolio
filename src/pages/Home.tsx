import { useRef, useState, type CSSProperties, type FocusEvent, type PointerEvent } from "react";
import { flushSync } from "react-dom";
import type { IndexEntry } from "../data/types";
import { Marquee } from "../components/Marquee";
import { External, StatusMark } from "../components/ui";
import { CardVisual } from "../components/WorkVisual";
import { moreWork, projects } from "../data/projects";
import { Showreel } from "../components/StudioMedia";
import { education, experience, expertise, filmWork, recognition, site } from "../data/site";
import { useMeta } from "../lib/meta";
import { useHomeScenes } from "../lib/scenes";
import { Link } from "../lib/router";

const STATEMENT = "I build intelligent systems and the software that puts them to work: on set, on screen and on a laptop GPU.";

export function Home() {
  useMeta("Lorith Karthikeyan, AI/ML engineer", site.description, "/");
  useHomeScenes();
  return (
    <>
      <Hero />
      <Marquee className="band" text="Computer vision ✳ Local LLMs ✳ Virtual production ✳ Motion capture ✳ Full-stack products ✳" />
      <Statement />
      <Reel />
      <Numbers />
      <MoreWork />
      <Film />
      <Experience />
      <Expertise />
      <About />
      <Contact />
    </>
  );
}

/** A green screen with me keyed in front of my name. Scrolling pulls the key and reveals an Unreal set. */
function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  // Pointer parallax: write CSS variables directly, no React re-render per move.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = stage.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const my = ((e.clientY - r.top) / r.height) * 2 - 1;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
    });
  };
  const onLeave = () => {
    stage.current?.style.setProperty("--mx", "0");
    stage.current?.style.setProperty("--my", "0");
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stage" ref={stage} onPointerMove={onMove} onPointerLeave={onLeave}>
        <img className="hero-comp" src="/media/alibi-freightyard-0240.jpg" alt="" fetchPriority="low" />
        <div className="hero-green" />
        <h1 id="hero-title" className="sr-only">
          Lorith Karthikeyan, AI/ML engineer and creative technologist
        </h1>
        <p className="hero-name" aria-hidden="true">
          LORITH
        </p>
        <img
          className="hero-me"
          src="/media/lorith-cutout.webp"
          alt="Lorith Karthikeyan in sunglasses and a patterned shirt"
          width={615}
          height={852}
          fetchPriority="high"
        />
        <p className="hero-front" aria-hidden="true">
          KARTHIKEYAN
        </p>
        <div className="hero-copy">
          <p className="hero-step" aria-hidden="true">
            <span className="s1">Plate. A green screen, a person.</span>
            <span className="s2">Key. The green comes out.</span>
            <span className="s3">Comp. An Unreal world goes in.</span>
          </p>
          <p className="hero-lede">AI/ML engineer and creative technologist. Lead AI Developer at Stage Unreal, co-founder of Blurokin.</p>
          <div className="hero-actions">
            <Link to="/#work" className="pill cta">
              See selected work
            </Link>
            <a href={site.resume} className="pill cta" download>
              Résumé (PDF)
            </a>
          </div>
        </div>
        <p className="hero-hint" aria-hidden="true">
          Scroll to key it out
        </p>
      </div>
    </section>
  );
}

function Statement() {
  const words = STATEMENT.split(" ");
  return (
    <section className="statement" aria-label="What I do">
      <p>
        {words.map((w, i) => {
          const a = Math.round(10 + (i / words.length) * 40);
          return (
            <span key={i} className="word" style={{ "--r": `entry ${a}% cover ${a + 12}%` } as CSSProperties}>
              {w}{" "}
            </span>
          );
        })}
      </p>
    </section>
  );
}

/** Selected work moves sideways while the page scrolls down. */
function Reel() {
  const section = useRef<HTMLElement>(null);

  // Keyboard users tabbing through the reel: scroll so the focused card is in view.
  const onFocus = (e: FocusEvent<HTMLOListElement>) => {
    const sec = section.current;
    const track = e.currentTarget;
    const card = (e.target as HTMLElement).closest("li");
    if (!sec || !card) return;
    const max = track.scrollWidth - window.innerWidth;
    if (max <= 0) return;
    const progress = Math.min(1, Math.max(0, (card.offsetLeft - 48) / max));
    const top = sec.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + progress * (sec.offsetHeight - window.innerHeight), behavior: "instant" });
  };

  return (
    <section id="work" className="reel" ref={section} aria-labelledby="work-title">
      <div className="reel-stage">
        <div className="reel-head">
          <h2 id="work-title" className="display" style={{ fontSize: "clamp(3.5rem, 8vw, 8rem)" }}>
            Selected work
          </h2>
          <p className="muted">Seven case studies, ordered by how much engineering they hold. Keep scrolling, the reel moves sideways.</p>
        </div>
        <ol className="reel-track" onFocus={onFocus}>
          {projects.map((p, i) => (
            <li key={p.slug} className={p.image ? "card is-wide" : "card"}>
              <Link to={`/work/${p.slug}`}>
                <CardVisual project={p} />
                <p className="card-meta">
                  {String(i + 1).padStart(2, "0")}, {p.category}, {p.status.toLowerCase()}
                </p>
                <h3 className="title">{p.title}</h3>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Numbers() {
  const items = [
    { n: 160, label: "tests in Digi Abhinaya", key: true },
    { n: 18, label: "Paris shots composited" },
    { n: 22, label: "keypoints per performer, 50 fps" },
  ];
  return (
    <section className="numbers" aria-label="In numbers">
      <div className="wrap">
        {items.map((it) => (
          <div key={it.label}>
            <p className="num count" style={{ "--n": it.n, color: it.key ? "var(--color-key)" : undefined } as CSSProperties} aria-hidden="true" />
            <p className="sr-only">{it.n}</p>
            <p className="muted" style={{ marginTop: "0.75rem" }}>{it.label}</p>
          </div>
        ))}
        <div>
          <p className="num">2.92×</p>
          <p className="muted" style={{ marginTop: "0.75rem" }}>faster quantum pipeline in QSIGN</p>
        </div>
      </div>
    </section>
  );
}

type Group = "All" | "Studio" | "Hackathons" | "Products and research";
const groups: Group[] = ["All", "Studio", "Hackathons", "Products and research"];
const FIRST = [
  "AGORA",
  "Offline RAG for Unreal Engine docs",
  "LLaVA fine-tuning setup",
  "Character LoRAs and storyboard workflow",
  "AI Fairness Proxy (Nidhi AI)",
  "MirrorQA",
  "Nexus Tools",
  "Sonara",
];
const groupOf = (m: IndexEntry): Group =>
  m.status === "Hackathon build" ? "Hackathons" : m.context.startsWith("Stage Unreal") ? "Studio" : "Products and research";

function MoreWork() {
  const [group, setGroup] = useState<Group>("All");
  const [all, setAll] = useState(false);
  const ordered = [...FIRST.map((t) => moreWork.find((m) => m.title === t)!), ...moreWork.filter((m) => !FIRST.includes(m.title))];
  const pool = group === "All" ? ordered : moreWork.filter((m) => groupOf(m) === group);
  const shown = group === "All" && !all ? pool.slice(0, FIRST.length) : pool;

  const transition = (fn: () => void) => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduce) doc.startViewTransition(() => flushSync(fn));
    else fn();
  };

  const pick = (g: Group) => {
    if (g !== group) transition(() => setGroup(g));
  };

  const glow = (e: PointerEvent<HTMLUListElement>) => {
    const tile = (e.target as HTMLElement).closest<HTMLElement>(".bento-tile");
    if (!tile) return;
    const r = tile.getBoundingClientRect();
    tile.style.setProperty("--gx", `${e.clientX - r.left}px`);
    tile.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };

  return (
    <section className="section wrap" aria-labelledby="more-title">
      <header className="section-head">
        <h2 id="more-title" className="display display-xl rise">
          More projects
          <br />
          and experiments
        </h2>
        <p className="muted">Research, studio tools, hackathon builds and smaller products. Status says exactly how far each one got.</p>
      </header>
      <div className="bento-filter" role="group" aria-label="Filter projects">
        {groups.map((g) => {
          const n = g === "All" ? moreWork.length : moreWork.filter((m) => groupOf(m) === g).length;
          return (
            <button key={g} type="button" className="chip" aria-pressed={group === g} onClick={() => pick(g)}>
              {g} <span className="chip-n">{n}</span>
            </button>
          );
        })}
      </div>
      <ul className="bento" onPointerMove={glow}>
        {shown.map((m) => (
          <BentoTile key={m.title} m={m} />
        ))}
      </ul>
      {group === "All" && (
        <div className="bento-all">
          <button type="button" className="pill" aria-expanded={all} onClick={() => transition(() => setAll((v) => !v))}>
            {all ? "Show fewer" : `Show all ${moreWork.length} projects`}
          </button>
        </div>
      )}
    </section>
  );
}

function BentoTile({ m }: { m: IndexEntry }) {
  const [open, setOpen] = useState(false);
  const id = `bt-${slugify(m.title)}`;
  const toggle = () => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduce) doc.startViewTransition(() => flushSync(() => setOpen((o) => !o)));
    else setOpen((o) => !o);
  };
  const cls = ["bento-tile", m.featured || m.href ? "is-wide" : "", m.href ? "is-live" : "", open ? "is-open" : ""].join(" ");
  return (
    <li className={cls} style={{ viewTransitionName: `t-${slugify(m.title)}` }}>
      {m.glyph && (
        <span className="bento-glyph" data-text={m.glyph} aria-hidden="true" />
      )}
      <p className="bento-ctx">
        {m.context}, {m.year}
      </p>
      <h3 className="title bento-title">{m.title}</h3>
      <p className="bento-what" id={id} aria-live="polite">
        {open ? m.what : m.short}
      </p>
      {open && <p className="bento-stack">{m.stack}</p>}
      <div className="bento-meta">
        <StatusMark status={m.status} />
        {m.href && <External href={m.href}>Visit site</External>}
        {m.repo && <External href={m.repo}>Code</External>}
        <button type="button" className="bento-more" aria-expanded={open} aria-controls={id} onClick={toggle}>
          {open ? "Less" : "Details"}
          <span className="sr-only"> about {m.title}</span>
        </button>
      </div>
    </li>
  );
}

const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Film() {
  const [lead, ...rest] = filmWork;
  const pick = rest.find((f) => f.image);
  const others = rest.filter((f) => f !== pick);
  return (
    <section id="film" className="section wrap grid-12" aria-labelledby="film-title" style={{ alignItems: "end" }}>
      <h2 id="film-title" className="display display-xl rise" style={{ gridColumn: "1 / -1" }}>
        Film and creative
        <br />
        technology
      </h2>
      <Showreel />
      {lead.image && (
        <div className="frame" style={{ gridColumn: "1 / span 7", height: "min(35rem, 70svh)" }}>
          <img className="parallax" src={`${lead.image.src}.jpg`} alt={lead.image.alt} loading="lazy" />
        </div>
      )}
      <div style={{ gridColumn: "8 / span 5" }}>
        <h3 className="display" style={{ fontSize: "clamp(4rem, 8vw, 7.5rem)", marginBottom: "0.75rem" }}>
          {lead.title}
        </h3>
        <p className="film-meta">{lead.meta}</p>
        <p>{lead.body}</p>
      </div>
      {pick?.image && (
        <>
          <div style={{ gridColumn: "1 / span 5" }}>
            <h3 className="title" style={{ fontSize: "2.75rem", marginBottom: "0.5rem" }}>
              {pick.title}
            </h3>
            <p className="film-meta">{pick.meta}</p>
            <p>{pick.body}</p>
          </div>
          <div className="frame" style={{ gridColumn: "6 / span 7", height: "min(29rem, 60svh)" }}>
            <img className="parallax" src={`${pick.image.src}.jpg`} alt={pick.image.alt} loading="lazy" />
          </div>
        </>
      )}
      <div className="two" style={{ gridColumn: "1 / -1", marginTop: "2.5rem" }}>
        {others.map((f) => (
          <article key={f.title} className="ruled rise">
            <h3 className="title" style={{ fontSize: "1.9rem", marginBottom: "0.4rem" }}>
              {f.href ? <External href={f.href}>{f.title}</External> : f.title}
            </h3>
            <p className="film-meta">{f.meta}</p>
            <p style={{ margin: 0 }}>{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section wrap" aria-labelledby="exp-title">
      <h2 id="exp-title" className="display display-xl rise section-head">
        Experience
        <br />
        and leadership
      </h2>
      <ol className="rows">
        {experience.map((r) => (
          <li key={r.org + r.title} className="row role">
            <p className="when muted">{r.when}</p>
            <div className="head">
              <h3 className="title">{r.href ? <External href={r.href}>{r.org}</External> : r.org}</h3>
              <p style={{ fontWeight: 600 }}>
                {r.title}
                {r.where ? `, ${r.where}` : ""}
              </p>
              {r.about && (
                <p className="muted" style={{ fontSize: "0.9rem", marginTop: "0.6rem" }}>
                  {r.about}
                </p>
              )}
            </div>
            <ul>
              {r.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <div className="two" style={{ marginTop: "6rem" }}>
        <div className="rise">
          <h3 className="title" style={{ fontSize: "2.5rem", marginBottom: "1.25rem" }}>
            Education
          </h3>
          <p style={{ fontSize: "1.3rem", fontWeight: 600, marginBottom: "0.5rem" }}>{education.degree}</p>
          <p style={{ margin: 0 }}>{education.school}</p>
          <p className="muted" style={{ marginTop: "0.5rem" }}>{education.when}. {education.grade}</p>
        </div>
        <div className="rise">
          <h3 className="title" style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
            Recognition
          </h3>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {recognition.map((r) => (
              <li key={r.what} style={{ padding: "1rem 0", borderBottom: "1px solid var(--color-line)" }}>
                <strong style={{ display: "block", fontSize: "1.2rem" }}>{r.what}</strong>
                <span className="muted">{r.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="on-paper" aria-labelledby="skills-title">
      <div className="section wrap">
        <header className="section-head">
          <h2 id="skills-title" className="display display-xl rise">
            Technical
            <br />
            expertise
          </h2>
          <p className="muted">Grouped by the problems I use them for. Everything listed appears in a project on this site.</p>
        </header>
        <div className="two" style={{ gap: "4rem" }}>
          {expertise.map((a) => (
            <article key={a.name} className="ruled rise">
              <h3 className="title" style={{ fontSize: "2.2rem", marginBottom: "0.9rem" }}>
                {a.name}
              </h3>
              <p>{a.text}</p>
              <p className="muted" style={{ fontSize: "0.92rem", margin: 0 }}>
                {a.tools.join(", ")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section wrap grid-12" aria-labelledby="about-title">
      <div className="portrait-panel" style={{ gridColumn: "1 / span 5" }}>
        <img className="parallax" src="/media/lorith-cutout.webp" alt="Lorith Karthikeyan" loading="lazy" width={615} height={852} />
      </div>
      <div style={{ gridColumn: "7 / span 6" }}>
        <h2 id="about-title" className="display display-xl rise" style={{ marginBottom: "2rem" }}>
          About
        </h2>
        <p style={{ fontSize: "1.55rem", lineHeight: 1.35 }}>
          I'm a computer science student specialising in AI and machine learning at SRM Institute of Science and Technology, Chennai,
          graduating in 2028. Most of what I know, I learned by building for people who needed it to work.
        </p>
        <p>
          That has meant a virtual production studio that needs keys to hold and motion to land, my mother's Bharatanatyam school that
          needs fees and attendance to add up, hackathon judges with ten minutes to spare, and my own desk, where Jarvis runs every day.
        </p>
        <p>
          At Stage Unreal I work where AI meets the film set: compositing, motion capture, previz and the tools around them. Outside it,
          I co-founded Blurokin, a B2B software company, and I build products end to end.
        </p>
        <h3 className="title" style={{ fontSize: "1.8rem", margin: "2.5rem 0 1rem" }}>
          How I work
        </h3>
        <ul style={{ paddingLeft: "1.2rem", listStyle: "disc", display: "grid", gap: "0.6rem", margin: "0 0 1.5rem" }}>
          <li>I build with AI coding agents, and I read and test everything they write before it ships.</li>
          <li>Anything with consequences, like sending a message or taking money, waits for a person to confirm it.</li>
          <li>I would rather state a limitation than publish a number I have not measured.</li>
        </ul>
        <p className="muted" style={{ margin: 0 }}>
          Looking for internships in AI/ML engineering, applied AI, computer vision and generative AI, including full-time six-month
          in-office roles.
        </p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="on-paper" aria-labelledby="contact-title">
      <div className="section wrap">
        <h2 id="contact-title" className="display rise" style={{ fontSize: "clamp(4rem, 11vw, 11rem)", marginBottom: "2.5rem" }}>
          Let's build
          <br />
          something.
        </h2>
        <p className="muted" style={{ maxWidth: "48ch" }}>
          For internships, collaborations or a question about any project here, email is quickest.
        </p>
        <a className="email cta" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <ul className="link-list">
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
