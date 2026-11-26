import { HiOutlineAcademicCap } from "react-icons/hi";
import { educationList } from "../../data/educationData";
import Tag from "../Tag";
import BentoTile from "./BentoTile";

function EducationTile({ className = "" }: { className?: string }) {
  return (
    <BentoTile
      id="education"
      label="Education"
      icon={HiOutlineAcademicCap}
      className={className}
    >
      <ul className="flex flex-col divide-y divide-border">
        {educationList.map((education) => (
          <li
            key={education.qualification}
            className="flex flex-col gap-1.5 py-4 first:pt-0 last:pb-0"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-text-muted">
                {education.startDate} — {education.endDate ?? "Present"}
              </span>
              {!education.completed && <Tag variant="muted">Not completed</Tag>}
            </div>

            <h3 className="text-base leading-snug">
              {education.qualification}
            </h3>
            <p className="text-sm text-text-muted">{education.institution}</p>

            <p className="text-sm">
              {education.major}
              {education.minors.length > 0 && (
                <span className="text-text-muted">
                  {" "}
                  · {education.minors.join(", ")}
                </span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </BentoTile>
  );
}

export default EducationTile;
