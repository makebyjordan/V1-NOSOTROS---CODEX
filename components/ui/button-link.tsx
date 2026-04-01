import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variantStyles = {
  primary:
    "bg-gradient-to-r from-ember to-flame text-white shadow-glow hover:scale-[1.01]",
  secondary:
    "border border-white/15 bg-white/6 text-mist hover:border-white/30 hover:bg-white/10",
  ghost: "text-mist/80 hover:text-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-[0.08em] uppercase transition duration-300",
        variantStyles[variant],
        className,
      )}
    >
      <span>{children}</span>
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
