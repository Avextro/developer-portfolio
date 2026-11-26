import ContactTile from "../components/bento/ContactTile";
import EducationTile from "../components/bento/EducationTile";
import ExperienceTile from "../components/bento/ExperienceTile";
import SkillsTile from "../components/bento/SkillsTile";
import Section from "../components/Section";

function BackgroundSection() {
  return (
    <Section id="background" eyebrow="A bit about me" title="Background">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
        <ExperienceTile className="md:col-span-2 lg:col-span-4" />
        <EducationTile className="md:col-span-2 lg:col-span-2" />
        <ContactTile className="md:col-span-2 lg:col-span-2" />
        <SkillsTile className="md:col-span-2 lg:col-span-4" />
      </div>
    </Section>
  );
}

export default BackgroundSection;
