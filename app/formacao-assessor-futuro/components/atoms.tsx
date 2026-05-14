"use client";

import * as LucideIcons from "lucide-react";
import type { FC, SVGProps } from "react";

type LucideIconComponent = FC<SVGProps<SVGSVGElement> & { strokeWidth?: number }>;

interface IconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

export function Icon({ name, className = "w-4 h-4", strokeWidth = 1.5 }: IconProps) {
  const pascalName = name
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");

  const IconComponent = (LucideIcons as unknown as Record<string, LucideIconComponent>)[pascalName];
  if (!IconComponent) return null;

  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      <IconComponent strokeWidth={strokeWidth} />
    </span>
  );
}

interface TagProps {
  children: React.ReactNode;
  tone?: "default" | "accent" | "solid";
  className?: string;
}

export function Tag({ children, tone = "default", className = "" }: TagProps) {
  const tones = {
    default: "border-[var(--line)] text-[var(--muted)]",
    accent: "border-[color:var(--accent-line)] text-[var(--accent)] bg-[color:var(--accent-soft)]",
    solid: "bg-[var(--accent)] text-black border-transparent",
  };
  return (
    <span
      className={`font-mono text-[10px] uppercase tracking-[0.18em] px-2 py-1 border rounded-sm ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

interface SectionHeadProps {
  index: number;
  kicker: string;
  title: React.ReactNode;
  sub?: string;
  alignLeft?: boolean;
}

export function SectionHead({ index, kicker, title, sub, alignLeft = true }: SectionHeadProps) {
  return (
    <div className={`mb-10 lg:mb-14 ${alignLeft ? "" : "text-center"}`}>
      <div className={`flex items-center gap-3 mb-5 ${alignLeft ? "" : "justify-center"}`}>
        <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.22em]">
          §{String(index).padStart(2, "0")}
        </span>
        <span className="ribbed flex-1 max-w-[120px]" />
        <span className="font-mono text-[11px] text-[var(--muted)] uppercase tracking-[0.22em]">{kicker}</span>
      </div>
      <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.02] max-w-4xl">{title}</h2>
      {sub && <p className="mt-5 text-[var(--muted)] max-w-2xl text-[15px] leading-relaxed">{sub}</p>}
    </div>
  );
}

interface CTAButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "lg";
  className?: string;
  icon?: string | null;
  href?: string;
}

export function CTAButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon = "arrow-right",
  href = "#interesse",
}: CTAButtonProps) {
  const base = "inline-flex items-center gap-2 font-medium transition-colors";
  const sizes = { md: "px-5 py-3 text-sm", lg: "px-6 py-3.5 text-[15px]" };
  const variants = {
    primary: "bg-[var(--accent)] text-black hover:bg-yellow-300",
    ghost: "border border-[var(--line-strong)] text-white hover:bg-white/5",
  };
  return (
    <a href={href} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
      <span>{children}</span>
      {icon && <Icon name={icon} className="w-4 h-4" />}
    </a>
  );
}
