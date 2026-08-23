export default function EmailSidebar() {
  return (
    <div className="fixed bottom-0 right-6 z-30 hidden flex-col items-center gap-6 md:flex">
      <a
        href="mailto:priscaonyemaechi26@gmail.com"
        className="font-mono text-xs tracking-widest text-ink-dim transition-colors hover:text-accent [writing-mode:vertical-rl]"
      >
        priscaonyemaechi26@gmail.com
      </a>
      <div className="h-24 w-px bg-ink-dim/40" />
    </div>
  );
}
