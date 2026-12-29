import { Shield } from "lucide-react";
import portfolioData, { values } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-(--border) py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl space-y-12 px-4 sm:space-y-16 sm:px-6 lg:px-8">
        {/* Who I Am */}
        <div className="max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">
            About Me
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl lg:text-4xl">
            Who I Am
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-(--text-secondary) sm:mt-6 sm:text-base">
            {portfolioData.aboutParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <p className="font-medium text-(--text-primary)">
              {portfolioData.goal}
            </p>
          </div>
        </div>

        {/* Animated Professional Values */}
        <div>
          <div className="flex items-center gap-2 text-(--accent)">
            <Shield size={18} className="shrink-0" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em]">
              Professional Values
            </p>
          </div>
          <div className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((item, idx) => (
              <div
                key={item.title}
                style={{ animationDelay: `${idx * 0.12}s` }}
                className="animated-card rounded-xl border border-(--border) bg-(--surface) p-5 cursor-default"
              >
                <div className="mb-2.5 h-1 w-8 rounded-full bg-(--accent)/80" />
                <h3 className="text-sm font-semibold text-(--text-primary)">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-(--text-secondary)">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
