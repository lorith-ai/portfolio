import { Link } from "../lib/router";
import { useMeta } from "../lib/meta";

export function NotFound() {
  useMeta("Page not found, Lorith Karthikeyan", "This page does not exist.", "/404");
  return (
    <section className="not-found wrap">
      <div>
        <h1 className="display display-xl" style={{ marginBottom: "1.5rem" }}>
          This page doesn't exist
        </h1>
        <p className="muted" style={{ maxWidth: "48ch", marginBottom: "2rem" }}>
          The link may be old, or the address may have a typo. Everything on the site is reachable from the home page.
        </p>
        <Link to="/" className="pill cta">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
