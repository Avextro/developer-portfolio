import type { SkillGroup } from "../types/skillGroup";
import {
  basecamp,
  cloudFirestore,
  cloudFunctions,
  cpp,
  csharp,
  dart,
  firebaseAnalytics,
  firebaseAuthentication,
  flutter,
  git,
  github,
  googleCloud,
  html,
  java,
  javascript,
  jira,
  lua,
  python,
  react,
  restApis,
  revenueCat,
  terraform,
  typescript,
  webhooks,
} from "./technologyData";

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    technologies: [
      dart,
      typescript,
      javascript,
      python,
      java,
      html,
      cpp,
      csharp,
      lua,
    ],
  },
  {
    name: "Frameworks & Libraries",
    technologies: [flutter, react],
  },
  {
    name: "Backend & Databases",
    technologies: [
      firebaseAuthentication,
      terraform,
      cloudFunctions,
      cloudFirestore,
      restApis,
      webhooks,
    ],
  },
  {
    name: "Cloud & Analytics",
    technologies: [googleCloud, firebaseAnalytics],
  },
  {
    name: "Integrations & Payments",
    technologies: [revenueCat],
  },
  {
    name: "Development Tools",
    technologies: [git, github, jira, basecamp],
  },
];
