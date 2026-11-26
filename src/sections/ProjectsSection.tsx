import Carousel from "../components/Carousel";
import ProjectCard from "../components/ProjectCard";
import Section from "../components/Section";
import { projects } from "../data/projectData";

function ProjectsSection() {
  return (
    <Section id="projects" eyebrow="What I've built" title="Projects">
      <Carousel>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Carousel>
    </Section>
  );
}

export default ProjectsSection;
