"use client";

import { ReactNode } from "react";

export default function OffsetButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={`group relative inline-block font-mono text-sm ${className}`}
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-sm bg-accent-solid-dark transition-transform duration-200 ease-out group-hover:translate-x-[5px] group-hover:translate-y-[5px]"
      />
      <span className="relative flex items-center gap-2 rounded-sm border border-accent bg-bg-raised px-5 py-3 text-accent transition-transform duration-200 ease-out group-hover:-translate-x-[1px] group-hover:-translate-y-[1px]">
        {children}
      </span>
    </a>
  );
}
