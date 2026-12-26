import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent)]">404</p>
      <h1 className="heading-xl mt-6">Page not found.</h1>
      <p className="body-lg mt-6 max-w-xl">
        The page you are looking for does not exist or has moved.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Go home <ArrowRight size={16} /></Link>
        <Link href="/contact" className="btn-secondary">Contact us</Link>
      </div>
    </section>
  );
}
