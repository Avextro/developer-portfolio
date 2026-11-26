import { HiOutlineCode } from "react-icons/hi";
import { skillGroups } from "../../data/skillGroupData";
import Tag from "../Tag";
import BentoTile from "./BentoTile";

function SkillsTile({ className = "" }: { className?: string }) {
  return (
    <BentoTile
      id="skills"
      label="Skills"
      icon={HiOutlineCode}
      className={className}
    >
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.name} className="flex flex-col gap-2.5">
            <h3 className="text-sm font-semibold">{group.name}</h3>

            {group.technologies && (
              <ul className="flex flex-wrap gap-1.5">
                {group.technologies.map((technology) => (
                  <li key={technology.name}>
                    <Tag>
                      {technology.icon && (
                        <technology.icon
                          aria-hidden="true"
                          className="h-3 w-3 shrink-0 text-icon"
                        />
                      )}
                      {technology.name}
                    </Tag>
                  </li>
                ))}
              </ul>
            )}

            {group.skills && (
              <ul className="flex flex-col gap-1 text-sm">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex items-baseline gap-2">
                    {skill.name}
                    {skill.level && (
                      <span className="text-xs text-text-muted">
                        {skill.level}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </BentoTile>
  );
}

export default SkillsTile;
