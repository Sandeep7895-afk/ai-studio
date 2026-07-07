import Link from "next/link";
import type { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  desc: string;
  cta: string;
  status: "available" | "coming-soon";
  link: string;
}

export default function FeatureCard({
  icon,
  title,
  desc,
  cta,
  status,
  link,
}: FeatureCardProps) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-white/10 hover:shadow-xl hover:shadow-violet-500/20">
      {/* Icon & Title */}
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
          {icon}
        </div>

        <h5 className="text-lg font-semibold text-white">
          {title}
        </h5>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed text-white/70">
        {desc}
      </p>

      {/* Status */}
      <span
        className={`inline-flex w-fit items-center rounded-full border border-current/20 px-3 py-1 text-xs font-medium ${
          status === "available"
            ? "bg-green-500/20 text-green-400"
            : "bg-amber-500/20 text-amber-400"
        }`}
      >
        {status === "available" ? "Available" : "Coming Soon"}
      </span>

      {/* CTA */}
      <Link
        href={link}
        aria-label={title}
        className="mt-auto flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#6c5ce7] via-[#3a86ff] to-[#6c5ce7] px-8 py-3 text-lg text-white transition-all duration-300 hover:scale-105 hover:brightness-110 active:scale-[0.98]"
      >
        {cta}
      </Link>
    </div>
  );
}