import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="section-padding text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">404</p>
      <h1 className="mt-2 text-3xl font-semibold">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-sm text-muted">
        The page may have moved. Explore services or book a consultation.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Return home</Button>
        <Button href="/services" variant="outline">
          View services
        </Button>
      </div>
      <p className="mt-6 text-xs text-muted">
        If you followed an old link, see{" "}
        <Link href="/resources" className="text-primary underline">
          resources
        </Link>{" "}
        for updated URLs.
      </p>
    </Container>
  );
}