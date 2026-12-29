import {
  Monitor,
  Wifi,
  Globe,
  ShieldCheck,
  MessageCircle,
  Check,
} from "lucide-react";
import portfolioData, { services } from "../data/portfolioData";

const icons = [Monitor, Wifi, Globe, ShieldCheck];

export default function ServicesSection() {
  const whatsappNumber = (portfolioData.whatsapp || "").replace(/\D/g, "");

  return (
    <section
      id="services"
      className="border-t border-(--border) py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">
          Services
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl lg:text-4xl">
          How I Can Help
        </h2>

        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[index % icons.length];
            const message = encodeURIComponent(
              `Hello Rabbah, I'm interested in your "${service.title}" service.`,
            );
            const whatsappUrl = whatsappNumber
              ? `https://wa.me/${whatsappNumber}?text=${message}`
              : "";

            return (
              <article
                key={service.title}
                style={{ animationDelay: `${index * 0.14}s` }}
                className="animated-card flex flex-col rounded-xl border border-(--border) bg-(--surface) p-5"
              >
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-(--surface-elevated) text-(--accent)">
                  <Icon size={18} />
                </div>

                <h3 className="text-sm font-semibold text-(--text-primary)">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-(--text-secondary)">
                  {service.summary}
                </p>

                {service.highlights?.length > 0 && (
                  <ul className="mt-3 flex-1 space-y-1.5 border-t border-(--border)/60 pt-3">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-snug text-(--text-secondary)"
                      >
                        <Check
                          size={13}
                          className="mt-0.5 shrink-0 text-(--accent)"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {whatsappUrl && (
                  <div className="mt-4 border-t border-(--border) pt-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2 text-xs font-semibold text-[#0A1628] transition-all hover:brightness-110"
                    >
                      <MessageCircle size={14} />
                      WhatsApp
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
