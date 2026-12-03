import { PROJECTS } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="projects-heading"
            index="03"
            eyebrow="Featured Projects"
            title="Selected work and hackathon builds"
            description="Products spanning AI-powered customer support, geospatial route optimization, real-time analytics dashboards, and student tech platforms."
          />
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <FadeIn
              key={project.id}
              delay={index * 0.05}
              className={index === 0 ? "min-w-0 md:col-span-2" : "min-w-0"}
            >
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
