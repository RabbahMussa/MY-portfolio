import { ExternalLink, Code2, Sparkles } from "lucide-react";
import { projects } from "../data/portfolioData";

export default function ProjectsSection() {
  const [featured, ...rest] = projects;

  return (
    <section
      id="projects"
      className="border-t border-(--border) py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">
          Projects
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-(--text-primary) sm:text-4xl">
          Featured Work &amp; Labs
        </h2>

        {/* Featured Flagship Project Card */}
        {featured && (
          <article className="mt-10 rounded-2xl border border-(--accent)/40 bg-(--surface) p-7 md:p-9 transition-all hover:border-(--accent) hover:-translate-y-0.5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-(--accent) px-3 py-1 text-xs font-semibold text-[#0A1628]">
                <Sparkles size={12} />
                Featured Project
              </span>
              <span className="rounded-full border border-(--border) bg-(--surface-elevated) px-3 py-1 text-xs font-medium text-(--text-secondary)">
                {featured.status}
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-semibold text-(--text-primary) md:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-(--text-secondary)">
              {featured.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {featured.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-(--surface-elevated) px-3 py-1 text-xs font-medium text-(--text-primary)"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(featured.githubUrl || featured.liveUrl) && (
              <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-(--border) pt-5">
                {featured.githubUrl && (
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-(--text-primary) hover:text-(--accent) transition-colors"
                  >
                    <Code2 size={16} />
                    View Code
                  </a>
                )}
                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-(--accent) hover:underline"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div>
            )}
          </article>
        )}

        {/* Secondary Projects Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-2xl border border-(--border) bg-(--surface) p-6 transition-all hover:border-(--accent)/60 hover:-translate-y-0.5"
            >
              <span className="w-fit rounded-full border border-(--accent)/40 bg-(--accent)/10 px-3 py-1 text-xs font-medium text-(--accent)">
                {project.status}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-(--text-primary)">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-(--text-secondary)">
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-(--surface-elevated) px-2.5 py-1 text-xs text-(--text-secondary)"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(project.githubUrl || project.liveUrl) && (
                <div className="mt-5 flex items-center gap-4 border-t border-(--border) pt-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-(--text-primary) hover:text-(--accent) transition-colors"
                    >
                      <Code2 size={15} />
                      View Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-(--accent) hover:underline"
                    >
                      <ExternalLink size={15} />
                      Live Demo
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
