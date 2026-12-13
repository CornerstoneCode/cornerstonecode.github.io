import Link from "next/link";
import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <Container className="py-32 lg:py-40">
      <p className="kicker">404</p>
      <h1 className="display mt-4 max-w-3xl text-[clamp(2.8rem,6vw,5rem)]">This page is not on the site.</h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-body">The address may be out of date.</p>
      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <BriefLink />
        <Link href="/" className="text-sm text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze">
          Home
        </Link>
      </div>
    </Container>
  );
}
