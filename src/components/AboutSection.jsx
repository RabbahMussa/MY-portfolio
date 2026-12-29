import { ShieldCheck, Target, MessageSquare, Lightbulb } from "lucide-react";
import profile from "../data/portfolioData";

const professionalValues = [
  {
    icon: ShieldCheck,
    title: "Security-First Mindset",
    description:
      "Every setup, network, and website is built with safety in mind from day one—protecting your data and reducing common risks.",
  },
  {
    icon: Target,
    title: "Reliability & Precision",
    description:
      "I focus on clean, stable solutions that actually work—no shortcuts, no guesswork, just dependable systems you can count on.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description:
      "I explain technical issues in plain language, keep you updated throughout the job, and make sure you understand what was done.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Technology and security threats evolve fast. I constantly practice in home labs and stay sharp so you get modern, effective help.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-(--border) py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">
          About Me
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl lg:text-4xl">
          Background &amp; Professional Values
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-(--text-secondary) sm:text-base">
          {profile.about ||
            "I'm Rabbah Abdulwahid Mussa, a Computer Science student and aspiring cybersecurity professional based in Tanzania. I focus on securing information, troubleshooting systems, and building clean, reliable web solutions."}
        </p>

        {/* Professional Values Grid (Blur Focus on Hover) */}
        <div className="mt-10">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-(--accent)">
            Professional Values
          </p>
          <p className="mb-6 max-w-2xl text-sm leading-relaxed text-(--text-secondary)">
            These are the core principles that guide every project I take
            on—ensuring your systems stay secure, your requirements are met with
            clarity, and every solution is built to last.
          </p>

          <div className="group grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {professionalValues.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="relative flex flex-col rounded-xl border border-(--border) bg-(--surface) p-6 transition-all duration-300 ease-out group-hover:scale-90 group-hover:opacity-25 group-hover:blur-[4px] hover:z-30 hover:-translate-y-4 hover:scale-115 hover:!opacity-100 hover:!blur-none hover:border-(--accent) hover:shadow-[0_25px_60px_-15px_rgba(198,166,107,0.35)]"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-(--surface-elevated) text-(--accent)">
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-semibold text-(--text-primary)">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}