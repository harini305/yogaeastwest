import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>This path ends here.</h1>
      <p>Return to East+West Yoga and continue your journey.</p>
      <Link className="button button-gold" href="/" prefetch={false}>Back to home</Link>
    </main>
  );
}
