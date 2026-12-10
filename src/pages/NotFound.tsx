import { Link } from "../lib/router";
import { useMeta } from "../lib/meta";

export function NotFound() {
  useMeta("Page not found, Lorith Karthikeyan", "This page does not exist.", "/404");
  return (
    <section className="section not-found">
      <div className="wrap">
        <h1>This page doesn't exist</h1>
        <p>The link may be old, or the address may have a typo. Everything on the site is reachable from the home page.</p>
        <Link to="/" className="button button-solid">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
