import { ArrowUpRight, Clock } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs text-muted">
            {project.context} · {project.period}
          </p>
          {project.badge ? (
            <span className="rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
              {project.badge}
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
          {project.summary}
        </p>

        <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm leading-relaxed text-muted">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/60"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span
              title="Placeholder: live deployment URL will be added soon"
              aria-label={`${project.title} live URL placeholder`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-border-strong bg-surface-subtle px-3.5 py-2 text-xs font-medium text-muted"
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live URL Pending</span>
            </span>
          )}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>Source Code</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            </a>
          ) : (
            <span
              title="Placeholder: GitHub repository link will be added soon"
              aria-label={`${project.title} GitHub link placeholder`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-border-strong bg-surface-subtle px-3.5 py-2 text-xs font-medium text-muted"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub Link Pending</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
