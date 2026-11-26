import type { MonthYear } from "./date";
import type { Technology } from "./technology";

export interface Project {
  id: string;
  name: string;
  context: "Professional" | "University" | "Personal";
  description: string;
  role: string;
  technologies: Technology[];

  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  /**
   * Month the project finished, "ongoing" if it is live and still being
   * updated, or "in-development" if it has not been released yet.
   */
  dateCompleted?: MonthYear | "ongoing" | "in-development";
}
