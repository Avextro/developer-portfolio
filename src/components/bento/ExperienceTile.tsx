import { HiOutlineBriefcase } from "react-icons/hi";
import { experiences } from "../../data/experienceData";
import { formatMonthYear, monthYearToSortKey } from "../../utils/dateUtils";
import Tag from "../Tag";
import BentoTile from "./BentoTile";

// Newest first
const sortedExperiences = [...experiences].sort(
  (a, b) => monthYearToSortKey(b.startDate) - monthYearToSortKey(a.startDate),
);

function ExperienceTile({ className = "" }: { className?: string }) {
  return (
    <BentoTile
      id="experience"
      label="Experience"
      icon={HiOutlineBriefcase}
      className={className}
    >
      <ol className="flex flex-col">
        {sortedExperiences.map((experience, index) => {
          const isCurrent = !experience.endDate;
          const isLast = index === sortedExperiences.length - 1;

          return (
            <li
              key={`${experience.company}-${experience.startDate}`}
              className="relative grid grid-cols-[1rem_1fr] gap-x-4"
            >
              {/* Dot + connecting line */}
              <div className="flex flex-col items-center pt-1.5">
                <span
                  aria-hidden="true"
                  className={`h-3 w-3 shrink-0 rounded-full border-2 border-secondary ${
                    isCurrent
                      ? "bg-secondary ring-4 ring-secondary/20"
                      : "bg-primary-800"
                  }`}
                />
                {!isLast && (
                  <span aria-hidden="true" className="w-px flex-1 bg-border" />
                )}
              </div>

              <div className={`flex flex-col gap-2 ${isLast ? "" : "pb-8"}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg leading-snug">{experience.role}</h3>
                  <time className="font-mono text-xs text-text-muted">
                    {formatMonthYear(experience.startDate)} —{" "}
                    {experience.endDate ? (
                      formatMonthYear(experience.endDate)
                    ) : (
                      <span className="text-secondary">Present</span>
                    )}
                  </time>
                </div>

                <p className="flex flex-wrap items-center gap-2 text-sm text-text-muted">
                  {experience.company}
                  {experience.context && <Tag>{experience.context}</Tag>}
                </p>

                {experience.highlights.length > 0 && (
                  <ul className="flex list-disc flex-col gap-1 pl-4 text-sm marker:text-secondary">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </BentoTile>
  );
}

export default ExperienceTile;
