import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="container-site flex min-h-[70vh] flex-col items-start justify-center py-32">
      <span className="eyebrow eyebrow-dot">Error 404</span>
      <h1 className="display mt-7 text-[clamp(3rem,12vw,8rem)] leading-[0.85]">
        PAGE
        <br />
        <span className="text-purple">NOT FOUND</span>
        <span className="text-purple">.</span>
      </h1>
      <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-ink/70 md:text-lg">
        The page you are looking for doesn&apos;t exist or may have been moved.
        Head back to the homepage and try again.
      </p>
      <Link href="/" className="btn btn-primary mt-9">
        <ArrowLeft aria-hidden="true" size={15} strokeWidth={2.4} />
        Back to home
      </Link>
    </main>
  );
}
