import { MessageSquare, Wrench, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Chat & Requirements",
    description:
      "Reach out via WhatsApp or the contact form. Tell me what you need—whether it is a website, Wi-Fi setup, Windows install, or security check—and we agree on scope and timeline.",
  },
  {
    number: "02",
    icon: Wrench,
    title: "Build, Setup & Secure",
    description:
      "I handle the full technical work with clean configuration, responsive design, and security-first defaults, keeping you updated along the way.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Launch & Support",
    description:
      "Everything is tested on real devices and handed over ready to use, along with clear guidance and follow-up support whenever you need it.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="border-t border-(--border) py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">
          How I Work
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl lg:text-4xl">
          Simple, Transparent Process
        </h2>

        <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-3">
          {steps.map(({ number, icon: Icon, title, description }, index) => (
            <article
              key={number}
              style={{ animationDelay: `${index * 0.12}s` }}
              className="animated-card relative flex flex-col rounded-xl border border-(--border) bg-(--surface) p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-(--surface-elevated) text-(--accent)">
                  <Icon size={20} />
                </div>
                <span className="text-2xl font-bold tracking-tight text-(--accent)/40">
                  {number}
                </span>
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
    </section>
  );
}