import { socials } from "@/lib/data";
import { GithubIcon, TwitterIcon, LinkedinIcon } from "./Icons";

const icons: Record<string, React.ComponentType<{ size?: number }>> = {
  GitHub: GithubIcon,
  Twitter: TwitterIcon,
  LinkedIn: LinkedinIcon,
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 md:px-16 lg:px-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 md:flex-row md:justify-between">
        <a href="#about" className="font-display text-lg font-semibold tracking-tight">
          prisca<span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-4">
          {socials.map((s) => {
            const Icon = icons[s.label];
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-ink-dim transition-colors hover:text-accent"
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </div>

      <p className="mt-8 text-center font-mono text-xs text-ink-dim">
        Designed &amp; built by Prisca Onyemaechi
      </p>
    </footer>
  );
}
