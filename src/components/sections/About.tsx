import { ABOUT_CONTENT } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="about-heading"
            index="01"
            eyebrow="About Me"
            title={ABOUT_CONTENT.lead}
          />
        </FadeIn>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <FadeIn className="min-w-0 space-y-5 text-base leading-relaxed text-muted lg:col-span-7">
            {ABOUT_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </FadeIn>

          <FadeIn delay={0.08} className="min-w-0 lg:col-span-5">
            <dl className="divide-y divide-border rounded-xl border border-border bg-surface">
              {ABOUT_CONTENT.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
