import { Shield, Compass, Target } from "lucide-react";
import {
  profile,
  interests,
  sectors,
  values,
  careerGoals,
} from "../data/portfolioData";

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
            {profile.aboutParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <p className="font-medium text-(--text-primary)">{profile.goal}</p>
          </div>
        </div>

        {/* Professional Values */}
        <div>
          <div className="flex items-center gap-2 text-(--accent)">
            <Shield size={18} className="shrink-0" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em]">
              Professional Values
            </p>
          </div>
          <div className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-(--border) bg-(--surface) p-4 sm:p-5"
              >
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

        {/* Interests & Career Vision */}
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6">
            <div className="flex items-center gap-2 text-(--accent)">
              <Compass size={18} className="shrink-0" />
              <h3 className="text-sm font-semibold uppercase tracking-widest">
                Professional Interests
              </h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {interests.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-(--border) bg-(--surface-elevated) px-3 py-1 text-xs text-(--text-primary)"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-(--text-secondary)">
              Target Sectors
            </p>
            <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
              {sectors.join(" • ")}
            </p>
          </div>

          <div className="rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6">
            <div className="flex items-center gap-2 text-(--accent)">
              <Target size={18} className="shrink-0" />
              <h3 className="text-sm font-semibold uppercase tracking-widest">
                Career Vision &amp; Goals
              </h3>
            </div>
            <ol className="mt-4 space-y-2.5 text-sm text-(--text-secondary)">
              {careerGoals.map((goal, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="shrink-0 font-semibold text-(--accent)">
                    0{idx + 1}.
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
