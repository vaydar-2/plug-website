import React from "react";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

const variants = {
  primary:
    "bg-[#A3E635] text-[#171717] hover:bg-[#b5f04b] shadow-sm shadow-[#A3E635]/20",
  secondary:
    "bg-white dark:bg-neutral-900 text-[#171717] dark:text-neutral-200 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700",
  ghost:
    "text-[#525252] dark:text-neutral-300 hover:text-[#171717] dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900",
};

const sizes = {
  sm: "px-3.5 py-1.5 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-sm",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
  icon,
}: ButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-offset-[#171717] ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {icon}
    </a>
  );
}
