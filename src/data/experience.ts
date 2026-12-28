export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  summary: string;
  contributions: string[];
  stack: string[];
};

export const experience: ExperienceEntry[] = [
  {
    id: "calip",
    company: "Calip.io",
    role: "Developer",
    summary: "Frontend and backend work on the company's web platform.",
    contributions: [
      "Built Next.js and React frontend components for the company website and platform UI.",
      "Worked on enquiry and join flows.",
      "Handled backend and API integration.",
      "Contributed deployment-related changes.",
    ],
    stack: ["Next.js", "React"],
  },
  {
    id: "sat",
    company: "Sri Amulya Technologies (SAT Pvt. Ltd.)",
    role: "Developer",
    summary: "New product development and maintenance of existing projects.",
    contributions: [
      "Worked on new product development.",
      "Maintained existing projects.",
      "Main stack: MERN and Next.js.",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Next.js"],
  },
];
