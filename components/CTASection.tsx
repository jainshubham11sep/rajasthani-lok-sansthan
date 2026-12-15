import Link from "next/link";
import Container from "./Container";

export default function CTASection() {
  return (
    <section className="mt-20 bg-maroon py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold leading-tight text-paper sm:text-4xl">
            Your support reaches one more child, one more story, one more
            tradition worth keeping alive.
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-paper/80">
            Every contribution funds therapy sessions, learning materials and
            cultural programmes in Nohar, Hanumangarh.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/donate"
              className="border border-saffron-light bg-saffron-light px-7 py-3 text-sm font-semibold text-ink transition hover:bg-transparent hover:text-saffron-light"
            >
              Donate
            </Link>
            <Link
              href="/about"
              className="border border-paper/40 px-7 py-3 text-sm font-semibold text-paper transition hover:bg-paper/10"
            >
              About the Sansthan
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
