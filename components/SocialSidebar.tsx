"use client";

import { GithubIcon, TwitterIcon, LinkedinIcon } from "./Icons";
import { socials } from "@/lib/data";

const icons: Record<string, React.ComponentType<{ size?: number }>> = {
  GitHub: GithubIcon,
  Twitter: TwitterIcon,
  LinkedIn: LinkedinIcon,
};

export default function SocialSidebar() {
  return (
    <div className="fixed bottom-0 left-6 z-30 hidden flex-col items-center gap-6 md:flex">
      <ul className="flex flex-col items-center gap-5">
        {socials.map((s) => {
          const Icon = icons[s.label];
          return (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="block text-ink-dim transition-all duration-200 ease-out hover:-translate-y-1 hover:text-accent"
              >
                <Icon size={20} />
              </a>
            </li>
          );
        })}
      </ul>
      <div className="h-24 w-px bg-ink-dim/40" />
    </div>
  );
}