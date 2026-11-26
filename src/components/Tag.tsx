import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  variant?: "default" | "accent" | "muted";
  size?: "sm" | "md";
  className?: string;
}

const sizeStyles = {
  sm: "gap-1 px-2.5 py-0.5 text-xs",
  md: "gap-1.5 px-3 py-1 text-sm",
};

const variantStyles = {
  default: "border border-border text-text-muted",
  accent: "bg-secondary text-on-secondary",
  muted: "border border-border-strong text-text-disabled",
};

function Tag({
  children,
  variant = "default",
  size = "sm",
  className = "",
}: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

export default Tag;
