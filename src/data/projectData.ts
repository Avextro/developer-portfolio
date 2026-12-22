import vexelImage from "../assets/images/projects/double_gradient.gif";
import type { Project } from "../types/project";
import { parseMonthYear } from "../utils/dateUtils";

// TODO: add tech and extra projects
import {
  assembly,
  cloudFirestore,
  cloudFunctions,
  cpp,
  dart,
  firebaseAnalytics,
  firebaseAuthentication,
  flutter,
  googleCloud,
  java,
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
  description:
    "A mobile app that teaches tradies how to run their business, with tools for their day-to-day operations. I started it from scratch as Team Lead of a university capstone and stayed on after graduating as Project Manager and full stack developer. I own every technical decision, from the initial architecture to App Store and Play Store releases, and I lead capstone teams, mentor students and manage the client roadmap and partnerships.",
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
  description:
    "admin web dashboard for goat tradie app and a1 click estimator. features include analytics, remote feature toggles, admin user management, beta access management, gift code management and more.",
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

const a1ClickEstimatorWebapp: Project = {
  id: "a1-click-estimator-webapp",
  name: "A1 Click Estimator Web App",
  dateCompleted: "ongoing",
  context: "Professional",
  description:
    "assisted with feature planning with client, technical project management & mentoring of capstone team, move to full stack dev post capstone. key dev contributions: beta access, deployment pipeline, exported UI package, Xero integration. currently in beta testing",
  role: "Technical Project Manager",
  technologies: [],
};

const a1ClickEstimatorWebsite: Project = {
  id: "a1-click-estimator-website",
  name: "A1 Click Estimator Website",
  dateCompleted: "ongoing",
  context: "Professional",
  description:
    "marketing website for A1 click. developed v1 then setup a CI/CD pipeline with guardrails to allow non technical client to make trivial changes, while more complex changes require my review. ",
  role: "Technical Project Manager",
  technologies: [],
  liveUrl: "https://a1clickestimator.com.au",
};

const vexelDisplay: Project = {
  id: "vexel-display",
  name: "Vexel Display",
  dateCompleted: "in-development",
  context: "Personal",
  description:
    "A multi-platform project for displaying pixel art and text on a LED matrix board, controlled via a mobile app. The project currently emulates and renders the LED matrix in a windows application, controlled via keyboard inputs. Currently in development is implementation of my communication protocol to allow a React Native mobile app to control the LED matrix.",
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
  description:
    "C++ and Assembly implementation of a Simon Says Memory Game on a QUTy microprocessor board. The game is implemented with a state machine and uses interrupts to handle button presses and LED outputs. The game is played by  using the duel digit seven segment display to light up 4 columns along with matching sounds in sequence,. the user must then repeat the sequence by pressing corresponding buttons, with the series getting longer each time. Upon fail the score is displayed.",
  role: "Sole Developer",
  technologies: [cpp, assembly],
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
  name: "Virtual Pet Simulator",

  dateCompleted: parseMonthYear("11-2024"),
  context: "University",
  description:
    "Introduction to Software Development in a team environment. Java Application with GUI using JavaFX, a SLQlite database and authentication. Basica pet care and management systems. CI/CD pipeline, unit testing, user stories, agile development, sprints. Documentation wiki. ",
  role: "Front End Developer",
  technologies: [java],
};

export const projects: Project[] = [
  goatTradieApp,
  goatTradieAdmin,
  a1ClickEstimatorWebapp,
  a1ClickEstimatorWebsite,
  vexelDisplay,
  cab202, // microprocessor
  //cab301,   // C# inventory
  //cab320,   // ai
  egb339, // robotics
  cab401, // parallel
  cab302, // pet manager
];
