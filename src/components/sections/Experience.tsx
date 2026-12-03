import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { COMMUNITY, EXPERIENCES } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="experience-heading"
            index="04"
            eyebrow="Experience"
            title="Leadership & engineering experience"
            description="Leading student engineering teams, reviewing code, and turning UI/UX concepts into accessible web applications."
          />
        </FadeIn>

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <FadeIn key={`${exp.organization}-${exp.role}`} delay={idx * 0.06}>
              <article className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong sm:p-7">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-muted">
                      {exp.organization} · {exp.location}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-xs text-muted">
                    {exp.period}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {exp.stack || exp.liveUrl || exp.githubUrl ? (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                    {exp.stack ? (
                      <div className="flex flex-wrap gap-1.5">
                        {exp.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div />
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      {exp.liveUrl ? (
                        <a
                          href={exp.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-foreground underline-offset-4 hover:underline"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {exp.githubUrl ? (
                        <a
                          href={exp.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-foreground"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>Repository</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.12} className="mt-8">
          <div className="rounded-xl border border-border bg-surface-subtle p-5 sm:p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              Community & Leadership
            </h3>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {COMMUNITY.map((item) => (
                <li
                  key={`${item.role}-${item.event}`}
                  className="rounded-lg border border-border bg-surface p-4"
                >
                  <p className="text-sm font-medium text-foreground">
                    {item.role} — {item.event}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {item.period}
                    {item.note ? ` · ${item.note}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
