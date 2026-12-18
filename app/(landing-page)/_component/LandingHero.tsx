import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";


export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero-grid min-h-screen overflow-hidden supports-[min-height:100svh]:min-h-[100svh]"
    >
      <div className="grid min-h-screen items-center gap-10 px-8 py-16 supports-[min-height:100svh]:min-h-[100svh] md:grid-cols-2 md:gap-8 md:py-12 lg:py-20 lg:gap-16">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-3 rounded-lg border border-deepred/40 bg-deepred/10 px-4 py-2 text-sm text-foreground">
            <span className="size-2 rounded-full bg-lightred" aria-hidden="true" />
            <span>Every Event. A Bigger Stage.</span>
          </div>

          <h1
            id="hero-title"
            className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl"
          >
            Stream Every Event.
            <br />
            Reach Everyone.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Live events, streamed on demand, for organizations and the fans who
            never want to miss a moment.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/tickets"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-lightred px-7 py-3 font-medium text-white shadow-[0_0_24px_rgb(220_38_38/30%)] transition-colors hover:bg-deepred"
            >
              <Play size={18} fill="currentColor" aria-hidden="true" />
              Explore Events
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg border border-border px-7 py-3 font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              Learn More
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative h-[480px] w-full sm:h-[560px] md:h-[min(74vh,600px)] lg:h-[min(82vh,720px)]"
        >
          <Image
            src="/hero-orbit.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}