"use client";

import { ReactNode } from "react";

const placeholderAngles = [
  "from-[#151b33] via-bg-raised to-bg",
  "from-bg via-[#182140] to-bg-raised",
  "from-[#101733] via-bg to-[#151b33]",
  "from-bg-raised via-[#0d1226] to-bg",
];

export default function RevealCard({
  href,
  eyebrow,
  title,
  image,
  index = 0,
  clickable = true,
  children,
}: {
  href: string;
  eyebrow: string;
  title: string;
  image?: string;
  index?: number;
  clickable?: boolean;
  children: ReactNode;
}) {
  const Wrapper = clickable ? "a" : "div";
  const wrapperProps = clickable
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`group relative block overflow-hidden rounded-xl border border-white/10 bg-bg-raised ${
        clickable ? "" : "cursor-default opacity-80"
      }`}
    >
      <div className="relative flex h-56 items-center justify-center overflow-hidden">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="h-full w-full object-cover" />
        ) : (
          <div
            className={`absolute inset-0 bg-gradient-to-br ${placeholderAngles[index % placeholderAngles.length]}`}
          >
            <span className="font-display absolute bottom-4 right-4 select-none text-5xl font-semibold text-white/5">
              {eyebrow}
            </span>
          </div>
        )}

        {clickable && (
          <div className="absolute inset-0 flex items-center justify-center bg-accent px-6 text-center opacity-0 [clip-path:circle(0%_at_50%_50%)] transition-[clip-path,opacity] duration-500 ease-out group-hover:opacity-100 group-hover:[clip-path:circle(75%_at_50%_50%)]">
            <span className="font-display text-lg font-semibold text-bg">
              {title}
            </span>
          </div>
        )}
      </div>

      <div className="p-6">{children}</div>
    </Wrapper>
  );
}