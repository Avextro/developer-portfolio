import type { Project } from "../types/project";
import Card from "./Card";
import Tag from "./Tag";
import { formatMonthYear } from "../utils/dateUtils";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card
      padding="none"
      className="project-card flex h-140 w-100 shrink-0 flex-col overflow-hidden"
    >
      <div className="relative">
        <img
          className="aspect-video w-full select-none object-cover"
          draggable={false}
          src={
            project.image ??
            `https://via.placeholder.com/400x225?text=${encodeURIComponent(project.name)}`
          }
          alt={project.name}
        />
        <Tag variant="accent" className="absolute left-3 top-3 shadow-md">
          {project.context}
        </Tag>
        {project.dateCompleted && (
          <Tag className="absolute right-3 top-3 bg-surface shadow-md backdrop-blur-sm">
            {project.dateCompleted === "ongoing"
              ? "Ongoing"
              : project.dateCompleted === "in-development"
                ? "In development"
                : formatMonthYear(project.dateCompleted)}
          </Tag>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="leading-tight">{project.name}</h3>
          <p className="text-sm text-text-muted">{project.role}</p>
        </div>

        {project.description && (
          <p className="line-clamp-4 text-sm">{project.description}</p>
        )}

        <div className="mt-auto flex flex-col gap-3">
          <ul className="project-card-technologies flex flex-wrap gap-2 text-xl text-icon">
            {project.technologies.map((technology) => (
              <li key={technology.name} title={technology.name}>
                {technology.icon && (
                  <technology.icon aria-label={technology.name} />
                )}
              </li>
            ))}
          </ul>

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex gap-2 border-t border-border pt-3">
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
