import { useState } from "react";
import { Mail, Code2, Phone, MessageCircle, Send } from "lucide-react";
import profile from "../data/portfolioData";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xpprbroz";
  const whatsappNumber = (profile.whatsapp || "").replace(/\D/g, "");
  const whatsappHref = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "";

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      setStatus({ type: "error", text: "Please fill in all required fields." });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!emailValid) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setStatus({
          type: "success",
          text: "Message sent! Thank you for reaching out—I will reply soon.",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus({
          type: "error",
          text: "Something went wrong sending your message. Please email me directly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please check your connection or email me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-(--border) py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">
          Contact
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl lg:text-4xl">
          Let&apos;s Connect
        </h2>

        <div className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-5 lg:gap-10">
          {/* Direct Links */}
          <div className="space-y-4 lg:col-span-2">
            <p className="text-sm leading-relaxed text-(--text-secondary) sm:text-base">
              I am open to professional connections, internship opportunities,
              collaborations, cybersecurity discussions, and opportunities to
              learn from experienced professionals.
            </p>

            <div className="space-y-3 pt-2">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 break-all text-sm text-(--text-primary) transition-colors hover:text-(--accent)"
                >
                  <Mail size={18} className="shrink-0 text-(--accent)" />
                  {profile.email}
                </a>
              )}
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-(--text-primary) transition-colors hover:text-(--accent)"
                >
                  <Code2 size={18} className="shrink-0 text-(--accent)" />
                  GitHub Profile
                </a>
              )}
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-(--text-primary) transition-colors hover:text-(--accent)"
                >
                  <MessageCircle
                    size={18}
                    className="shrink-0 text-(--accent)"
                  />
                  WhatsApp
                </a>
              )}
              {profile.phone && (
                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center gap-3 text-sm text-(--text-primary) transition-colors hover:text-(--accent)"
                >
                  <Phone size={18} className="shrink-0 text-(--accent)" />
                  {profile.phone}
                </a>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6 lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-(--text-secondary)">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-(--border) bg-(--bg) px-3.5 py-2.5 text-sm text-(--text-primary) focus:border-(--accent) focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-(--text-secondary)">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-(--border) bg-(--bg) px-3.5 py-2.5 text-sm text-(--text-primary) focus:border-(--accent) focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-(--text-secondary)">
                Subject *
              </label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full rounded-lg border border-(--border) bg-(--bg) px-3.5 py-2.5 text-sm text-(--text-primary) focus:border-(--accent) focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-(--text-secondary)">
                Message *
              </label>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-lg border border-(--border) bg-(--bg) px-3.5 py-2.5 text-sm text-(--text-primary) focus:border-(--accent) focus:outline-none"
              />
            </div>

            {status.text && (
              <p
                role="status"
                className={`text-sm ${
                  status.type === "error" ? "text-red-500" : "text-emerald-500"
                }`}
              >
                {status.text}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-(--accent) px-6 py-2.5 text-sm font-semibold text-[#0A1628] transition-colors hover:bg-(--accent-hover) disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <Send size={15} />
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
