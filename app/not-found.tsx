import Link from "next/link";
import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <Container className="py-24 lg:py-32">
      <p className="meta">404</p>
      <h1 className="mt-4 max-w-[12ch] text-[clamp(3rem,7vw,5.5rem)] font-medium leading-[0.9] tracking-[-0.05em]">
        This page is not on the site.
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
        The address may be out of date.
      </p>
      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <BriefLink />
        <Link href="/" className="text-sm text-muted underline decoration-line underline-offset-4">
          Home
        </Link>
      </div>
    </Container>
  );
}
