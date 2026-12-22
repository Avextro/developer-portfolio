import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Project } from "../types/project";
import Card from "./Card";
import Tag from "./Tag";
import { formatMonthYear } from "../utils/dateUtils";

interface ProjectCardProps {
  project: Project;
}

/**
 * Clamps a paragraph to however many whole lines fit in its container,
 * recalculating whenever the container is resized.
 */
function useFitLineClamp() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [fit, setFit] = useState<{ lines: number; lineHeight: number }>();

  useLayoutEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    if (!container || !text) return;

    const update = () => {
      const style = getComputedStyle(text);
      const lineHeight =
        parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
      // Fractional height, so rounding can never let a partial line in.
      // 0 means not even one line fits, so the paragraph is hidden entirely
      const lines = Math.floor(
        container.getBoundingClientRect().height / lineHeight,
      );
      setFit({ lines, lineHeight });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    // A late-loading webfont can change the line height without resizing
    document.fonts?.ready.then(update);
    return () => observer.disconnect();
  }, []);

  // Explicit height as a whole number of lines, so a browser whose
  // line-clamp doesn't size the box still can't show a half-cut line
  const style: CSSProperties | undefined = !fit
    ? undefined
    : fit.lines === 0
      ? { display: "none" }
      : {
          display: "-webkit-box",
          WebkitBoxOrient: "vertical",
          WebkitLineClamp: fit.lines,
          maxHeight: fit.lines * fit.lineHeight,
        };

  return { containerRef, textRef, style };
}

function ProjectCard({ project }: ProjectCardProps) {
  const {
    containerRef: descriptionContainerRef,
    textRef: descriptionRef,
    style: descriptionStyle,
  } = useFitLineClamp();

  return (
    <Card
      padding="none"
      className="project-card flex h-140 w-100 shrink-0 flex-col overflow-hidden"
    >
      <div className="relative shrink-0">
        <img
          className="aspect-video w-full select-none object-cover"
          draggable={false}
          src={
            project.image ??
            `https://via.placeholder.com/400x225?text=${encodeURIComponent(project.name)}`
          }
          alt={project.name}
        />
        <Tag
          variant="accent"
          className="absolute left-3 top-3 max-w-[calc(50%-1rem)] shadow-md"
        >
          <span className="truncate">{project.context}</span>
        </Tag>
        {project.dateCompleted && (
          <Tag className="absolute right-3 top-3 max-w-[calc(50%-1rem)] bg-surface shadow-md backdrop-blur-sm">
            <span className="truncate">
              {project.dateCompleted === "ongoing"
                ? "Ongoing"
                : project.dateCompleted === "in-development"
                  ? "In development"
                  : formatMonthYear(project.dateCompleted)}
            </span>
          </Tag>
        )}
      </div>

      {/* min-h-0 lets the body shrink to the space left in the fixed-height
          card, so the description absorbs any overflow instead of the buttons */}
      <div className="flex min-h-0 flex-1 flex-col gap-2 p-4">
        {/* Hierarchy: bold white title, small teal role label, muted body
            copy, then the tech stack as icon chips so it reads as metadata */}
        <div className="flex shrink-0 flex-col gap-1">
          <h3
            className="line-clamp-2 text-xl leading-tight font-bold"
            title={project.name}
          >
            {project.name}
          </h3>
          <p
            className="truncate text-xs font-semibold uppercase tracking-wider text-secondary"
            title={project.role}
          >
            {project.role}
          </p>
        </div>

        {project.description && (
          <div
            ref={descriptionContainerRef}
            className="min-h-0 flex-1 overflow-hidden"
          >
            <p
              ref={descriptionRef}
              className="overflow-hidden text-sm text-text-muted"
              title={project.description}
              style={descriptionStyle}
            >
              {project.description}
            </p>
          </div>
        )}

        <div className="mt-auto flex shrink-0 flex-col gap-2">
          <ul className="project-card-technologies flex flex-wrap gap-1.5 text-base text-icon">
            {project.technologies.map((technology) => (
              <li
                key={technology.name}
                title={technology.name}
                className="rounded-md border border-border/60 bg-primary-900/60 p-1"
              >
                {technology.icon && (
                  <technology.icon aria-label={technology.name} />
                )}
              </li>
            ))}
          </ul>

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex gap-2 border-t border-border pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  className="flex-1 rounded-lg bg-secondary px-3 py-2 text-center text-sm font-semibold text-on-secondary transition-colors hover:bg-secondary-hover"
                >
                  View Live
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  className="flex-1 rounded-lg border border-border px-3 py-2 text-center text-sm font-semibold transition-colors hover:bg-surface-hover"
                >
                  View Code
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

export default ProjectCard;
