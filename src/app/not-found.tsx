import Link from "next/link";

export default function NotFound() {
  return (
    <section className="miss" aria-labelledby="miss-title">
      <div className="wrap-wide">
        <p className="mono kicker">404</p>
        <h1 className="miss__title" id="miss-title">
          Page not found
        </h1>
        <p className="miss__lead">
          This address does not match a page in the portfolio. Try the showroom or the app grid.
        </p>
        <div className="acts">
          <Link className="l-plaque" href="/">
            Back to home
          </Link>
          <Link className="l-link" href="/apps">
            Browse apps
          </Link>
        </div>
      </div>
    </section>
  );
}
