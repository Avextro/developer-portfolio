import Container from "../components/Container";

function HeroSection() {
  return (
    <section id="hero">
      <Container>
        <h1 className="text-secondary">Hi, I'm Leighton Cook</h1>

        <h2 id="hero-title">Full Stack Developer</h2>

        <p>
          I design, build and deliver software across applications, web
          platforms and backend systems.
        </p>

        <div className="hero-actions">
          <a href="#projects">View my projects</a>
          <a href="/assets/pdf/resume.pdf" download>
            Download Resume
          </a>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
