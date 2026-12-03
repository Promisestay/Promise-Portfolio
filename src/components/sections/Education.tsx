import { Award, Download, FileText, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, SITE_CONFIG } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="education-heading"
            index="05"
            eyebrow="Education & Certifications"
            title="Academic foundation & continuous learning"
          />
        </FadeIn>

        <div className="grid gap-6 lg:grid-cols-2">
          <FadeIn className="min-w-0">
            <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-7">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-subtle text-foreground">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted">
                  Education
                </p>
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="mt-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {edu.institution}
                    </p>
                    <p className="mt-1 text-xs text-muted">{edu.location}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="rounded-md border border-border bg-background px-2.5 py-1 text-foreground">
                        {edu.period}
                      </span>
                      <span className="rounded-md border border-border bg-background px-2.5 py-1 text-muted">
                        {edu.details}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.06} className="min-w-0">
            <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-7">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-subtle text-foreground">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted">
                  Certifications & Fellowships
                </p>
                <ul className="mt-3 divide-y divide-border">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.name} className="py-3.5 first:pt-1 last:pb-0">
                      <p className="text-base font-medium text-foreground">
                        {cert.name}
                      </p>
                      <p className="mt-1 font-mono text-xs text-muted">
                        {cert.issuer} · {cert.status}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1} className="mt-6">
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-subtle text-foreground">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  Curriculum Vitae / Resume
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Download a PDF copy of my resume with full project, education, and leadership details.
                </p>
              </div>
            </div>

            <a
              href={SITE_CONFIG.resumePath}
              download
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
