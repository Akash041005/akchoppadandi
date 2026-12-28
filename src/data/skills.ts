export type SkillCategory = {
  id: string;
  label: string;
  code: string;
  summary: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    code: "SYS-01",
    summary: "The languages I reach for across web, AI and systems work.",
    skills: ["JavaScript", "TypeScript", "Python", "Java"],
  },
  {
    id: "frontend",
    label: "Frontend",
    code: "SYS-02",
    summary: "Interfaces and web apps built with the React ecosystem.",
    skills: ["React", "Next.js"],
  },
  {
    id: "backend",
    label: "Backend",
    code: "SYS-03",
    summary: "APIs and server-side logic in Node.js.",
    skills: ["Node.js", "Express.js"],
  },
  {
    id: "databases",
    label: "Databases",
    code: "SYS-04",
    summary: "Storage choices for documents, relational data and caching.",
    skills: ["MongoDB", "PostgreSQL", "Redis"],
  },
  {
    id: "ai-ml",
    label: "AI / ML",
    code: "SYS-05",
    summary: "Applied AI work: generative systems, vision and TensorFlow models.",
    skills: ["Python", "TensorFlow", "Generative AI", "Computer Vision"],
  },
  {
    id: "cloud",
    label: "Cloud",
    code: "SYS-06",
    summary: "Deploying and running workloads on major cloud platforms.",
    skills: ["AWS", "Azure"],
  },
  {
    id: "devops",
    label: "DevOps",
    code: "SYS-07",
    summary: "Containers and orchestration for shipping software.",
    skills: ["Docker", "Kubernetes"],
  },
  {
    id: "desktop-mobile",
    label: "Desktop & Mobile",
    code: "SYS-08",
    summary: "Native-feeling desktop clients and cross-platform mobile apps.",
    skills: ["Electron", "PySide6", "PyQt6", "Tkinter", "React Native"],
  },
  {
    id: "hardware-iot",
    label: "Hardware & IoT",
    code: "SYS-09",
    summary: "Boards, radios and embedded hardware for physical builds.",
    skills: ["Raspberry Pi", "ESP32", "Arduino", "Wi-Fi Pineapple"],
  },
];
