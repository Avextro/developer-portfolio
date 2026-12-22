import type { ReactNode } from "react";
import { borderTraceHandlers } from "../utils/borderTrace";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingStyles = {
  none: "p-0",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

function Card({ children, className = "", padding = "md" }: CardProps) {
  return (
    <article
      {...borderTraceHandlers}
      className={`border-trace rounded-xl bg-surface [--trace-width:2px] ${paddingStyles[padding]} ${className}`}
    >
      {children}
    </article>
  );
}

export default Card;
