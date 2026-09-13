import { Link } from "react-router-dom";
import Container from "../components/Container";
import PageShell from "../components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <Container className="py-24 text-center sm:py-32">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Page not found.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          The page you&apos;re looking for doesn&apos;t exist or was moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex h-11 items-center rounded-lg bg-accent px-6 text-sm font-semibold text-[#04121a] transition-all hover:bg-cyan-300"
        >
          Back to Home
        </Link>
      </Container>
    </PageShell>
  );
}
