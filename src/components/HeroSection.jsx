import { useState } from "react";
import { ArrowDownRight, Mail } from "lucide-react";
import profile from "../data/portfolioData";

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="mx-auto max-w-6xl px-6 py-20 md:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-7 animate-fade-up">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">
            {profile.eyebrow}
          </p>
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-(--text-primary) sm:text-5xl md:text-6xl">
            {profile.heroHeadline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-(--text-secondary) sm:text-lg">
            {profile.heroSupporting}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-(--accent) px-6 py-3 text-sm font-semibold text-[#0A1628] transition-all hover:-translate-y-0.5 hover:bg-(--accent-hover)"
            >
              Explore My Work
              <ArrowDownRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-(--border) bg-(--surface) px-6 py-3 text-sm font-medium text-(--text-primary) transition-all hover:-translate-y-0.5 hover:border-(--accent) hover:text-(--accent)"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>
        </div>

        {/* Right: Profile Picture (DP) */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end animate-fade-up-delay">
          <div className="animate-float relative h-64 w-64 rounded-full border-2 border-(--accent)/60 bg-(--surface) p-2 shadow-lg sm:h-72 sm:w-72 md:h-80 md:w-80">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-(--surface-elevated)">
              {!imgError && profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center px-4 text-center">
                  <span className="text-5xl font-bold tracking-tight text-(--accent)">
                    RM
                  </span>
                  <span className="mt-2 text-xs text-(--text-secondary)">
                    Add photo as public/profile.jpg
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}