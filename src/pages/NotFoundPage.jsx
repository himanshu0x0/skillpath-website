import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <p className="not-found-code">404</p>
        <h1>This page isn't on the path.</h1>
        <p className="not-found-subtitle">
          The link you followed might be broken, or the page may have moved. Let's get you back
          to somewhere that exists.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to homepage
        </Link>
      </div>
    </section>
  );
}