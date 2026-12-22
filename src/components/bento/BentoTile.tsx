import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { borderTraceHandlers } from "../../utils/borderTrace";

interface BentoTileProps {
  id?: string;
  label: string;
  icon: IconType;
  children: ReactNode;
  className?: string;
  /** Filled teal tile, used for the call to action. */
  accent?: boolean;
}

function BentoTile({
  id,
  label,
  icon: Icon,
  children,
  className = "",
  accent = false,
}: BentoTileProps) {
  const headingId = id ? `${id}-title` : undefined;

  return (
    <article
      id={id}
      aria-labelledby={headingId}
      {...(accent ? {} : borderTraceHandlers)}
      className={`group relative flex scroll-mt-24 flex-col gap-5 overflow-hidden rounded-2xl p-6 ${
        accent
          ? "border border-secondary bg-secondary text-on-secondary"
          : "border-trace bg-primary-800/60"
      } ${className}`}
    >
      {/* Oversized watermark icon gives each tile its own identity */}
      <Icon
        aria-hidden="true"
        className={`pointer-events-none absolute -right-6 -top-6 h-36 w-36 rotate-12 transition-transform duration-500 group-hover:rotate-0 ${
          // Fade via opacity (not colour alpha) so overlapping strokes
          // composite once instead of stacking into darker patches
          accent ? "text-primary-900 opacity-10" : "text-primary-600 opacity-25"
        }`}
      />

      <header className="relative flex items-center gap-2">
        <Icon
          aria-hidden="true"
          className={`h-4 w-4 ${accent ? "" : "text-secondary"}`}
        />
        <h2
          id={headingId}
          className={`text-xs font-semibold uppercase tracking-widest ${
            accent ? "" : "text-text-muted"
          }`}
        >
          {label}
        </h2>
      </header>

      <div className="relative flex flex-1 flex-col">{children}</div>
    </article>
  );
}

export default BentoTile;
