import { SKILL_CATEGORIES } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="skills-heading"
            index="02"
            eyebrow="Technical Skills"
            title="Tools and technologies I work with"
            description="Focused on modern frontend engineering, API integration, and practical full-stack delivery."
          />
        </FadeIn>

        <div className="grid gap-6 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <FadeIn key={category.title} delay={idx * 0.05} className="min-w-0">
              <div className="h-full rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  {category.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
