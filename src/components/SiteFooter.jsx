import { ArrowUp } from "lucide-react";
import profile from "../data/portfolioData";

export default function SiteFooter() {
  return (
    <footer className="border-t border-(--border) py-8 sm:py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-4 text-sm text-(--text-secondary) sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <p className="font-semibold text-(--text-primary)">{profile.name}</p>
          <p className="text-xs text-(--accent)">{profile.role}</p>
          <p className="mt-1 text-xs">{profile.tagline}</p>
        </div>

        <div className="flex flex-col items-center gap-3 md:items-end">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <a href="#home" className="hover:text-(--accent) transition-colors">
              Home
            </a>
            <a
              href="#about"
              className="hover:text-(--accent) transition-colors"
            >
              About
            </a>
            <a
              href="#services"
              className="hover:text-(--accent) transition-colors"
            >
              Services
            </a>
            <a
              href="#projects"
              className="hover:text-(--accent) transition-colors"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="hover:text-(--accent) transition-colors"
            >
              Contact
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex items-center gap-1 rounded-md border border-(--border) bg-(--surface) px-2.5 py-1 text-xs font-medium text-(--text-primary) hover:border-(--accent) hover:text-(--accent) transition-colors"
            >
              <ArrowUp size={13} />
              Top
            </a>
          </div>
          <p className="text-center text-xs md:text-right">
            &copy; {new Date().getFullYear()} {profile.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
