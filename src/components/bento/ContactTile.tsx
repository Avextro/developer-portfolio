import { FaLinkedinIn } from "react-icons/fa6";
import { HiArrowRight, HiOutlineMail } from "react-icons/hi";
import { SiGithub } from "react-icons/si";
import BentoTile from "./BentoTile";

const email = "leightoncookdev@gmail.com";
const linkedInUrl = "https://www.linkedin.com/in/leighton-cook-b98650219/";
const githubUrl = "https://github.com/avextro";

function ContactTile({ className = "" }: { className?: string }) {
  return (
    <BentoTile
      id="contact"
      label="Get in touch"
      icon={HiOutlineMail}
      className={className}
      accent
    >
      <div className="flex flex-1 flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl leading-tight">
            Let's build something together
          </h3>
          <p className="text-sm text-on-secondary/80">
            I'm open to new roles, freelance work and collaborations. The
            fastest way to reach me is by LinkedIn.
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-3">
          <a
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cta flex items-center justify-between rounded-xl bg-primary-900 px-4 py-3 text-sm font-semibold transition-colors hover:bg-primary-800"
          >
            <span className="flex items-center gap-2 text-text-muted">
              <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
              Message me on LinkedIn
            </span>
            <HiArrowRight
              className="h-4 w-4 transition-transform group-hover/cta:translate-x-1"
              aria-hidden="true"
            />
          </a>

          <div className="flex items-center gap-4 text-sm font-medium">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-1.5 underline-offset-4 hover:underline"
            >
              <HiOutlineMail className="h-4 w-4" aria-hidden="true" />
              Email
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 underline-offset-4 hover:underline"
            >
              <SiGithub className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </BentoTile>
  );
}

export default ContactTile;
