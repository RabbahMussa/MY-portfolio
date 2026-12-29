import { ExternalLink } from "lucide-react";
import { projects } from "../data/portfolioData";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t border-(--border) py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">
          Projects
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl lg:text-4xl">
          Selected Work
        </h2>

        <div className="mt-6 grid gap-4 sm:mt-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              style={{ animationDelay: `${index * 0.14}s` }}
              className="animated-card flex flex-col rounded-xl border border-(--border) bg-(--surface) p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-(--accent)">
                  {project.category}
                </span>
                <span className="rounded-full border border-(--border) px-2 py-1 text-[10px] text-(--text-secondary)">
                  {project.status}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-semibold text-(--text-primary)">
                {project.title}
              </h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-(--text-secondary)">
                {project.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-(--surface-elevated) px-2 py-1 text-[10px] text-(--text-primary)"
                  >
                    {technology}
                  </span>
                ))}
              </div>
              {(project.githubUrl || project.liveUrl) && (
                <div className="mt-4 flex gap-2 border-t border-(--border) pt-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--accent)"
                    >
                      GitHub
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--accent)"
                    >
                      <ExternalLink size={14} />
                      Live
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
