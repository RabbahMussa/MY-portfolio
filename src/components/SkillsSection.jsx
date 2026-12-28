import { skillCategories } from "../data/portfolioData";

export default function SkillsSection() {
  return (
    <section id="skills" className="border-t border-(--border) py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">
          Technical Skills
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-(--text-primary) sm:text-4xl">
          Tools, Systems &amp; Foundations
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-(--text-secondary)">
          These technologies represent my current areas of study and developing
          technical familiarity. My practical proficiency is growing through
          continuous learning and project work.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-(--border) bg-(--surface) p-6 hover:border-(--accent)/60 transition-colors"
            >
              <h3 className="text-base font-semibold text-(--text-primary)">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-(--surface-elevated) px-3 py-1.5 text-xs font-medium text-(--text-primary)"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
