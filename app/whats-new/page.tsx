import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageBackground } from "@/components/layout/PageBackground";
import { StoreBadgeLinks } from "@/components/ui/StoreBadgeLinks";
import { changelogReleases } from "@/content/changelog";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What's New — Which Font?",
  description:
    "Release notes and changelog for the Which Font? browser extension — new features, improvements, and when they shipped.",
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function WhatsNewPage() {
  return (
    <>
      <PageBackground />
      <Header />
      <main className="pt-28 pb-16 md:pt-32">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <div className="mb-10 flex flex-col gap-4">
            <span className="section-eyebrow">Changelog</span>
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              What&rsquo;s New
            </h1>
            <p className="text-base leading-relaxed text-muted">
              Every release of the Which Font? extension — what was added and
              when it shipped.
            </p>
          </div>

          <ol className="relative flex flex-col gap-10 border-l-2 border-border-subtle pl-6 md:pl-8">
            {changelogReleases.map((release) => (
              <li key={release.version} className="relative">
                <span
                  aria-hidden
                  className="absolute top-2 -left-[31px] size-3 rounded-full border-2 border-ink bg-accent-coral md:-left-[39px]"
                />
                <article className="glass-card flex flex-col gap-6 p-6 md:p-8">
                  <header className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-lg bg-brand-600 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                        v{release.version}
                      </span>
                      <time
                        dateTime={release.date}
                        className="text-sm font-medium text-muted"
                      >
                        {formatDate(release.date)}
                      </time>
                    </div>
                    <h2 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                      {release.title}
                    </h2>
                  </header>

                  <div className="flex flex-col gap-6">
                    {release.sections.map((section) => (
                      <section key={section.title} className="flex flex-col gap-2">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                          {section.title}
                        </h3>
                        <ul className="flex list-disc flex-col gap-1.5 pl-5">
                          {section.items.map((item) => (
                            <li
                              key={item}
                              className="text-sm leading-relaxed text-muted"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>

          <div className="mt-12 glass-card flex flex-col gap-6 p-6 md:p-8">
            <p className="text-sm font-medium text-foreground">
              Get the latest version of the extension
            </p>
            <StoreBadgeLinks variant="light" size="sm" />
            <Link
              href="/"
              className="inline-flex w-fit items-center justify-center rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:bg-brand-500 hover:shadow-brand-500/30"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
