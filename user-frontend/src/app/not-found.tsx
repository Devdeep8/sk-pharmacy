import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="shell">
        <p className="label">Not found</p>
        <h1>That page does not exist</h1>
        <p className="lede">
          The link may be mistyped or out of date.{" "}
          <Link className="link" href="/">
            Go to the shop’s home page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
