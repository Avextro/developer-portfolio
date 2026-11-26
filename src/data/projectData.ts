import vexelImage from "../assets/images/projects/double_gradient.gif";
import type { Project } from "../types/project";
import { parseMonthYear } from "../utils/dateUtils";

// TODO: add tech and extra projects
import {
  assembly,
  cloudFirestore,
  cloudFunctions,
  cpp,
  csharp,
  dart,
  firebaseAnalytics,
  firebaseAuthentication,
  flutter,
  googleCloud,
  python,
  react,
  revenueCat,
  typescript,
} from "./technologyData";

const goatTradieApp: Project = {
  id: "goat-tradie-app",
  name: "GOAT Tradie Business App",
  dateCompleted: "ongoing",
  context: "Professional",
  description: "",
  role: "Full Stack Developer & Technical Project Manager",
  technologies: [
    flutter,
    dart,
    firebaseAuthentication,
    firebaseAnalytics,
    cloudFirestore,
    cloudFunctions,
    revenueCat,
    googleCloud,
  ],
  liveUrl: "https://goattradie.app",
};

const goatTradieAdmin: Project = {
  id: "goat-tradie-admin",
  name: "GOAT Tradie Admin Tools",
  dateCompleted: "ongoing",
  context: "Professional",
  description: "",
  role: "Sole Developer",
  technologies: [
    react,
    typescript,
    firebaseAuthentication,
    cloudFirestore,
    firebaseAnalytics,
    cloudFunctions,
    googleCloud,
  ],
};

const goatTradieEstimatingTool: Project = {
  id: "goat-tradie-estimating-tool",
  name: "GOAT Tradie Estimating Tool",
  dateCompleted: "ongoing",
  context: "Professional",
  description: "",
  role: "Technical Project Manager",
  technologies: [],
};

const vexelDisplay: Project = {
  id: "vexel-display",
  name: "Vexel Display",
  dateCompleted: "in-development",
  context: "Personal",
  description: "",
  role: "Sole Full Stack Developer",
  technologies: [cpp, react],
  githubUrl: "https://github.com/Avextro/Vexel-Display",
  image: vexelImage,
};

const cab202: Project = {
  id: "cab-202",
  name: "Microprocessor Simon Says",
  dateCompleted: parseMonthYear("11-2023"),
  context: "University",
  description: "",
  role: "Sole Developer",
  technologies: [cpp, assembly],
  githubUrl: "https://github.com/Avextro/CAB202-Microprocessors",
};

// const cab301: Project = {
//   id: "cab-301",
//   name: "Inventory Management System",
// dateCompleted: parseMonthYear(""),
//   context: "University",
//   description: "",
//   role: "Sole Developer",
//   technologies: [csharp],
// };

// const cab320: Project = {
//   id: "cab-320",
//   name: "AI Image Classification",
// dateCompleted: parseMonthYear("05-24"),
//   context: "University",
//   description: "",
//   role: "Sole Developer",
//   technologies: [python],
// };

const egb339: Project = {
  id: "egb-339",
  name: "Robotic Kinematics & Vision",
  dateCompleted: parseMonthYear("11-2024"),
  context: "University",
  description: "",
  role: "Sole Developer",
  technologies: [python],
};

const cab401: Project = {
  id: "cab-401",
  name: "Parallel Processing of Genome Data",
  dateCompleted: parseMonthYear("11-2024"),
  context: "University",
  description: "",
  role: "Sole Developer",
  technologies: [cpp],
};

const cab302: Project = {
  id: "cab-302",
  name: "Pet Manager",

  dateCompleted: parseMonthYear("11-2024"),
  context: "University",
  description: "",
  role: "Front End Developer",
  technologies: [csharp],
};

export const projects: Project[] = [
  goatTradieApp,
  goatTradieAdmin,
  goatTradieEstimatingTool,
  vexelDisplay,
  cab202, // microprocessor
  //cab301,   // C# inventory
  //cab320,   // ai
  egb339, // robotics
  cab401, // parallel
  cab302, // pet manager
];
