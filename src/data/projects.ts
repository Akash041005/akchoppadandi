export type ProjectTier = "featured" | "experiment";

export type ProjectLinkKind = "live" | "source" | "website" | "support";

export type ProjectLink = {
  label: string;
  href: string;
  kind: ProjectLinkKind;
};

export type ProjectArt =
  | "neuronix"
  | "esc"
  | "farmphilo"
  | "findwho"
  | "blindwatch"
  | "airsteer"
  | "handpilot";

export type ProjectStatusTone = "live" | "source" | "prototype" | "case-study";

export type Project = {
  id: string;
  name: string;
  tier: ProjectTier;
  flagship?: boolean;
  kind: string;
  tagline: string;
  summary: string;
  problem: string;
  contribution: string;
  features: string[];
  stack: string[];
  status: string;
  statusTone: ProjectStatusTone;
  links: ProjectLink[];
  note: string;
  art: ProjectArt;
};

export const projects: Project[] = [
  {
    id: "neuronixlearn",
    name: "NeuronixLearn",
    tier: "featured",
    flagship: true,
    kind: "AI-powered adaptive learning platform",
    tagline:
      "An adaptive learning platform that finds weak topics and turns them into a personal study roadmap.",
    summary:
      "NeuronixLearn tracks how students perform, finds the topics they are weak in, and builds a personalized roadmap with video suggestions. It can generate a video when a topic needs one, and it gives students and tutors a view of progress. Gemini and Groq power the main AI workflows.",
    problem:
      "Students often practice without knowing which topics are holding them back. NeuronixLearn detects weak topics automatically and turns them into a learning plan.",
    contribution:
      "Built the product independently, including the frontend, backend, AI workflows and progress tracking for students and tutors.",
    features: [
      "Adaptive learning paths",
      "Automatic weak-topic detection",
      "Personalized learning roadmap",
      "Automatic video suggestions",
      "Video generation when a topic needs one",
      "Student and tutor progress tracking",
    ],
    stack: ["Gemini", "Groq", "Generative AI", "Video generation"],
    status: "Open source · Built independently",
    statusTone: "source",
    links: [
      {
        label: "Frontend repository",
        href: "https://github.com/Akash041005/nueronixlearn-fn",
        kind: "source",
      },
      {
        label: "Backend repository",
        href: "https://github.com/Akash041005/nueronixlearn-bn",
        kind: "source",
      },
      {
        label: "Live at neuronixlearn.com",
        href: "https://neuronixlearn.com/",
        kind: "live",
      },
    ],
    note: "Both repositories are public. The live app is at neuronixlearn.com.",
    art: "neuronix",
  },
  {
    id: "esc-code",
    name: "ESC Code",
    tier: "featured",
    kind: "Commercial Windows desktop app",
    tagline:
      "An AI-assisted coding workflow for Windows that keeps review and submission in your hands.",
    summary:
      "ESC Code reads a supported coding-problem URL, drafts a solution through its backend, and lets you review and edit the code. A global shortcut then types the code into your focused editor at a human pace. You decide when to submit.",
    problem:
      "Typing draft solutions by hand slows down practice. ESC Code drafts the code and types it into the editor while keeping the review step manual.",
    contribution:
      "Built and ships ESC Code as a commercial desktop application for Windows 10 and 11. The desktop source is closed.",
    features: [
      "Reads problem URLs from LeetCode, CodeChef, Codeforces, CampusTrack and SmartInterviews",
      "Drafts solutions through the ESC Code backend",
      "Lets the user review and edit the code before typing",
      "Types into the focused editor at a human pace, around 20 to 25 WPM",
      "Global shortcut to start typing (Ctrl + Alt + Shift + P by default)",
      "Google sign-in or email and password",
      "Stores sign-in tokens in Windows Credential Manager",
      "Never presses Submit; the user reviews and submits manually",
    ],
    stack: ["Windows 10/11 (64-bit)", "Windows Credential Manager", "Google sign-in"],
    status: "Commercial · Closed source",
    statusTone: "live",
    links: [
      { label: "Website", href: "https://esccode.cv/", kind: "website" },
      {
        label: "Support repository",
        href: "https://github.com/Akash041005/esccode",
        kind: "support",
      },
    ],
    note: "ESC Code does not submit solutions. Prices and plan limits change over time, so they are not hard-coded here.",
    art: "esc",
  },
  {
    id: "farmphilo-ai",
    name: "FarmPhilo AI",
    tier: "featured",
    kind: "AI farming companion · Crop health and advisory",
    tagline:
      "A farming companion that reads crop photos, checks weather and soil data, and answers farm questions by voice or text.",
    summary:
      "FarmPhilo AI puts a crop disease scanner, a voice assistant and daily advisory tools in one app. A farmer can photograph a leaf for a diagnosis, get a crop or fertilizer recommendation from soil and climate inputs, read a seven-day weather forecast and check a regional sowing calendar. The interface supports multiple Indian languages for voice and text, and keeps scan and advisory history for each account.",
    problem:
      "Crop advice is usually split across separate apps, helplines and weather sites. FarmPhilo AI brings the scan, the advisory and the voice assistant together in one place and answers in the farmer's language.",
    contribution:
      "Built the platform end to end: a React frontend for the scanner, advisories, voice assistant and account history, plus a separate API backend that stores farmer accounts, scans and advisory records.",
    features: [
      "Crop disease scanner with leaf photo upload and AI diagnosis",
      "Confidence score, visible symptoms, treatment steps and prevention notes",
      "Voice and text assistant with answers read aloud",
      "Multiple Indian languages for voice input and text",
      "Soil-based crop recommendation from N-P-K and climate inputs",
      "Fertilizer advisor with dosage and market pricing",
      "Seven-day agro weather forecast and disease risk level",
      "Regional crop calendar by Indian state",
      "Scan, advisory and fertilizer history",
    ],
    stack: ["React", "i18next", "Speech recognition and synthesis", "REST API"],
    status: "Live · AI farming platform",
    statusTone: "live",
    links: [
      {
        label: "Open FarmPhilo AI",
        href: "https://farm-philo-ai-fn.vercel.app/",
        kind: "live",
      },
    ],
    note: "The live site opens on a sign-in screen. Feature details on this page come from the deployed frontend.",
    art: "farmphilo",
  },
  {
    id: "findwho",
    name: "FindWho",
    tier: "featured",
    kind: "Data-search web app · API integration case study",
    tagline:
      "A Next.js frontend and an Express API that queries an external hosted dataset, deployed on AWS EC2.",
    summary:
      "A Next.js frontend and an Express API that queries an external hosted dataset, deployed on AWS EC2.",
    problem:
      "A reliable interface in front of an external search source, without tying the frontend to it directly.",
    contribution:
      "Built the Next.js frontend and the Express API. Handles validation, loading and error states, CORS, rate limiting and timeouts. Deployed on AWS EC2 after moving from Railway.",
    features: [
      "Next.js frontend with loading and error states",
      "Express backend querying an external hosted dataset",
      "Validation and invalid-input handling",
      "CORS, rate limiting and request timeouts",
      "API key stored in environment variables",
      "No database by design",
      "Deployed on AWS EC2",
    ],
    stack: ["Next.js", "Node.js", "Express", "AWS EC2"],
    status: "Live · Sanitized case study",
    statusTone: "case-study",
    links: [
      { label: "Live at findwho.org", href: "https://findwho.org/", kind: "live" },
    ],
    note: "FindWho works with sensitive personal data, so this page shows no records, sample lookups, API endpoints or screenshots.",
    art: "findwho",
  },
  {
    id: "blindwatch",
    name: "BlindWatch",
    tier: "featured",
    kind: "Online streaming platform",
    tagline:
      "A streaming platform that brings movies, TV shows, series, anime and live IPTV into one place.",
    summary:
      "BlindWatch is a live streaming platform at blindaid.in. It organizes four content categories into one web interface: movies, TV shows and series, anime, and live IPTV.",
    problem:
      "BlindWatch gives viewers one web interface for four kinds of video content: movies, TV shows and series, anime, and live IPTV.",
    contribution:
      "Built the BlindWatch streaming platform and its web interface, live at blindaid.in.",
    features: [
      "Movies",
      "TV shows and series",
      "Anime",
      "Live IPTV",
      "Single web interface for all four categories",
    ],
    stack: ["Next.js"],
    status: "Live · Streaming platform",
    statusTone: "live",
    links: [{ label: "Visit BlindWatch", href: "https://blindaid.in/", kind: "live" }],
    note: "Artwork on this site is original. No film, series or broadcast content is reproduced here, and no licensing claims are made.",
    art: "blindwatch",
  },
  {
    id: "airsteer",
    name: "AirSteer",
    tier: "experiment",
    kind: "Gesture-controlled robotic car",
    tagline:
      "A physical robotic car steered by hand gestures through a webcam.",
    summary:
      "AirSteer turned webcam hand gestures into movement commands for a real robotic car. A Python app detected gestures on a PC, a Flask API sent them over HC-05 Bluetooth to a Raspberry Pi on the car, and an Electron UI showed the live camera stream.",
    problem:
      "Built in the 3rd semester to connect computer vision to physical hardware and test how far a gesture interface could go with off-the-shelf parts.",
    contribution:
      "Built the full system: gesture detection, Flask API, serial Bluetooth link, Raspberry Pi motor control, camera stream and the Electron interface.",
    features: [
      "Gestures: stop, forward, backward, left, right and horn",
      "Webcam gesture detection in Python on a PC",
      "Flask API for commands and status",
      "HC-05 Bluetooth serial link to the car",
      "Raspberry Pi on the car with L298N motor control",
      "Raspberry Pi camera stream",
      "Electron desktop UI",
    ],
    stack: ["Python", "Flask", "Electron", "Raspberry Pi", "HC-05 Bluetooth", "L298N"],
    status: "Completed prototype · Dismantled",
    statusTone: "prototype",
    links: [
      {
        label: "Source code",
        href: "https://github.com/Akash041005/airsteer",
        kind: "source",
      },
    ],
    note: "AirSteer was built and demonstrated at college, where other students tried it. The hardware has since been dismantled, so it is not currently assembled or operating.",
    art: "airsteer",
  },
  {
    id: "handpilot",
    name: "HandPilot",
    tier: "experiment",
    kind: "Electron desktop app for hands-free control",
    tagline: "Control a Windows desktop with hand gestures read through a webcam.",
    summary:
      "HandPilot uses MediaPipe Hands to track 21 landmarks per hand and turns gestures into cursor and keyboard actions. The Electron main process sends those actions to Windows through PowerShell and Win32 user32 calls.",
    problem:
      "An experiment in hands-free desktop control, aimed at accessibility and presentation use.",
    contribution:
      "Built the Electron app: always-on-top camera overlay, MediaPipe hand tracking, gesture recognition with cooldowns and smoothing, and the Windows system controller.",
    features: [
      "MediaPipe Hands tracking with 21 landmarks per hand",
      "Cursor movement with smoothing",
      "Pinch to click and pinch-hold to drag",
      "Scroll gesture for vertical scrolling",
      "Open-palm gesture for a screenshot",
      "Hand wave for window switching with Alt+Tab and Alt+Shift+Tab",
      "Two-hand pinch for zoom in and out",
      "Frameless, transparent, always-on-top camera overlay",
      "System tray keeps the app running in the background",
    ],
    stack: ["Electron", "MediaPipe Hands", "TensorFlow.js", "JavaScript"],
    status: "Source available · Repository feature set",
    statusTone: "source",
    links: [
      {
        label: "Source code",
        href: "https://github.com/Akash041005/Hand-Pilot",
        kind: "source",
      },
    ],
    note: "The feature list is based on the repository source and specification. The app was not run as part of building this portfolio.",
    art: "handpilot",
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const experimentProjects = projects.filter((p) => p.tier === "experiment");

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
