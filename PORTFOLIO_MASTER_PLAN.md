# AKASH CHOPPADANDI --- CINEMATIC 3D PORTFOLIO

## Master Blueprint, Visual Direction, Asset Research & Phase-by-Phase AI Implementation Guide

**Document purpose:** A complete build specification for a cinematic,
game-like personal portfolio.\
**Target AI workflow:** Low-context / low-compute coding models,
including the user's available DeepSeek Flash and Nemotron Super VL
variants.\
**Primary rule:** Build in small, verifiable phases. Never ask the model
to generate the entire application in one response.

------------------------------------------------------------------------

# 0. HOW TO USE THIS DOCUMENT

This is the source of truth for the portfolio build. Give the AI coding
model **one phase at a time**. Do not paste the entire document and ask
it to build everything at once.

## 0.1 Low-end model operating protocol

The coding model must follow these rules:

1.  **Inspect before editing.** Read the existing repository structure,
    `package.json`, framework configuration, routes, components, styles,
    and current Git status before proposing changes.
2.  **Do not assume an empty repository.** Preserve working code and
    existing conventions unless a change is justified.
3.  **One phase per task.** Implement only the phase named by the user.
    Do not silently start future phases.
4.  **Plan first, code second.** For each phase, return:
    -   files inspected;
    -   intended files to create/change;
    -   implementation plan;
    -   risks and dependencies;
    -   acceptance checklist.
5.  **Wait for approval when requested.** Do not make broad
    architectural changes before the user approves the plan.
6.  **Small files and small patches.** Avoid dumping thousands of lines
    into one file. Split components by responsibility.
7.  **No fake completion.** Never claim a feature works unless it was
    run and checked. Distinguish implemented, partially implemented,
    mocked, and not implemented.
8.  **Run checks after each phase.** Run the available lint, typecheck,
    build, and relevant tests. Report exact commands and results.
9.  **Do not invent dependencies or APIs.** Check installed package
    versions and official documentation before using an API.
10. **Do not rewrite the whole project to fix one bug.** Make the
    smallest safe change.
11. **Keep a progress log.** Update `IMPLEMENTATION_STATUS.md` after
    every completed phase with files changed, checks run, known issues,
    and the next phase.
12. **If context is running low:** stop at a clean checkpoint, update
    the status file, and provide a short handoff summary for a fresh
    model session.
13. **Ask only when blocked.** Make sensible implementation decisions
    for minor details. Ask the user only when a missing fact materially
    affects the result.
14. **Never fabricate portfolio facts.** Use only the verified content
    in this document. Mark missing facts as TODO rather than guessing.
15. **Never use a giant one-shot code generation.** Build, run, inspect,
    correct, and continue.

### Required response format after every phase

``` text
PHASE:
REPOSITORY FINDINGS:
FILES CREATED:
FILES MODIFIED:
IMPLEMENTATION SUMMARY:
COMMANDS RUN:
CHECK RESULTS:
KNOWN ISSUES:
NEXT PHASE:
```

### Model handoff prompt

When starting a new chat/session, paste:

> Read `PORTFOLIO_MASTER_PLAN.md` and `IMPLEMENTATION_STATUS.md` first.
> Inspect the repository before editing. Continue only the next
> incomplete phase. This is a low-context model workflow: work in small
> steps, do not regenerate the entire project, do not invent facts, run
> checks, and update the status file. First report what you understand
> and your proposed plan; do not edit until I approve.

------------------------------------------------------------------------

# 1. PRODUCT IDENTITY --- LOCKED CONTENT

## 1.1 Personal brand

**Name:** Akash Choppadandi\
**Professional title:** Full-Stack & AI Developer

**Hero tagline:**

# BEYOND CODE. BEYOND SCREENS. BEYOND LIMITS.

Use the tagline as the central visual statement in the opening identity
reveal and the final homepage. Do not replace it with generic marketing
copy.

## 1.2 Portfolio purpose

The portfolio must communicate that Akash builds across: - full-stack
web applications; - AI-enabled products and workflows; - desktop
applications; - mobile applications; - computer vision and gesture
interaction; - hardware, robotics, and IoT.

The site should feel like an interactive cinematic experience, but it
must remain a useful professional portfolio. A visitor must be able to
reach projects, experience, skills, and contact details without being
forced to finish a long animation.

## 1.3 Tone

-   Confident, technical, creative, and direct.
-   Cinematic, not childish.
-   Premium, not cluttered.
-   No fake metrics, fake awards, fake client logos, fake testimonials,
    or invented achievements.
-   Avoid generic phrases such as "passionate developer" unless the user
    later explicitly asks for them.
-   Do not make the website read like a résumé pasted over a 3D
    background.

## 1.4 Public contact information

-   Location: India
-   GitHub: https://github.com/Akash041005
-   LinkedIn: https://www.linkedin.com/in/akash-choppadandi-86598a348/
-   Email: workforak04@gmail.com
-   Instagram: https://www.instagram.com/*akash0410*/
-   X: https://x.com/Akash041005
-   YouTube: https://www.youtube.com/@AkashChoppadandi

Primary contact actions: **Email, GitHub, LinkedIn**.\
Secondary social links: Instagram, X, YouTube.\
Do not display the old portfolio URL as the new portfolio's main
destination unless the user requests it.

------------------------------------------------------------------------

# 2. CREATIVE DIRECTION

## 2.1 Core concept

An immersive **spaceship mission** that begins inside a spacecraft
cockpit, moves through the ship and its exterior, launches into space,
and lands on the Moon. After landing, the visitor enters a conventional
but premium portfolio homepage on the lunar surface.

This is not a cyberpunk-city website and not a snowy-world website. The
main story is **spaceship → deep space → Moon landing → professional
portfolio**.

## 2.2 Visual style: HYBRID

The selected direction is a hybrid of photorealistic cinematic
spacecraft design and restrained futuristic interface design.

### Realistic elements

-   physically believable spacecraft proportions;
-   detailed metal and composite surfaces;
-   panel seams, bolts, vents, glass, seats, switches, rails and
    mechanical details;
-   realistic lunar regolith and crater shapes;
-   cinematic key/fill/rim lighting;
-   believable shadows and reflections;
-   Earth with restrained atmospheric limb and cloud detail;
-   depth, scale, and atmospheric composition.

### Futuristic elements

-   restrained cyan/ice-blue holographic UI;
-   subtle amber warning indicators;
-   glass cockpit displays;
-   mission telemetry;
-   thin technical lines and restrained HUD graphics;
-   subtle emissive strips and status lights.

### Avoid

-   excessive neon;
-   random floating code;
-   giant unreadable HUD overlays;
-   generic cyberpunk city backgrounds;
-   cartoon spacecraft;
-   toy-like proportions;
-   constant camera shaking;
-   excessive lens flare;
-   visual noise behind important text;
-   a game UI that makes the portfolio difficult to read.

## 2.3 Visual hierarchy

1.  The spacecraft and cinematic environment create the first
    impression.
2.  The visitor's name and tagline are immediately readable.
3.  Portfolio content remains the primary information.
4.  HUD details are decorative/supporting, never more important than
    text.
5.  The final Moon homepage must look like a professional portfolio, not
    a game menu.

## 2.4 Color and material direction

Suggested palette: - deep space: near-black navy; - cockpit interior:
graphite, dark titanium, brushed aluminum; - interface accent:
restrained cyan; - secondary warning: warm amber; - success/status:
muted green; - lunar terrain: neutral grey, charcoal, subtle silver; -
typography: off-white and cool grey.

Do not hard-code every color before a visual prototype. Define tokens in
one theme file so the palette can be tuned globally.

------------------------------------------------------------------------

# 3. ORIGINAL VISUAL REFERENCES AND KEYWORD TRANSLATION

The user previously supplied visual references at the beginning of the
planning conversation. The earlier discussion described a cyberpunk-city
reference and a snowy environment reference. Those screenshots are **not
attached to this document**, so do not pretend to inspect their exact
pixels. If they are available in the coding workspace/chat, inspect
them. If they are not available, ask the user to reattach them before
claiming a pixel-accurate match.

The user specifically wanted the visual/technical keywords from those
references incorporated where appropriate. Translate them into the
spaceship and Moon environment selectively:

  -----------------------------------------------------------------------
  Original visual keyword             How to use it in this portfolio
  ----------------------------------- -----------------------------------
  Procedural modeling                 Use for modular cockpit panels,
                                      cables, vents, terrain variation,
                                      craters, rocks and distant surface
                                      detail.

  Procedural textures                 Use for subtle metal roughness,
                                      painted surfaces, lunar regolith
                                      variation and wear.

  Emissive materials                  Use for cockpit controls, status
                                      strips, engine elements and
                                      restrained HUD accents.

  Baked lighting                      Bake lighting for static
                                      cockpit/background assets where
                                      practical; retain dynamic lights
                                      only for key animated moments.

  Fog                                 Use subtle depth fog in space
                                      scenes only when it improves scale;
                                      avoid thick fog that hides the
                                      ship.

  Reflections                         Use carefully on cockpit glass and
                                      polished metal; avoid expensive
                                      real-time reflections everywhere.

  GPU instancing                      Use for repeated stars, particles,
                                      rocks, small debris and repeated
                                      environmental elements.

  Bloom                               Restrained bloom on emissive
                                      engine/HUD elements only. Keep text
                                      crisp.

  Motion blur                         Use sparingly in launch/camera
                                      transitions; avoid permanent blur
                                      and avoid blurring text.

  Color grading                       Apply a consistent cinematic grade
                                      across cockpit, space and lunar
                                      scenes.

  Normal maps                         Use on metal panels, suit-like
                                      materials, lunar ground and surface
                                      imperfections.

  Particles                           Stars, dust, engine exhaust, subtle
                                      floating particles and lunar dust
                                      during landing.

  Subsurface scattering (SSS)         Optional and only where physically
                                      useful; do not spend performance on
                                      unnecessary SSS.

  Volumetric lighting                 Use selectively for engine glow,
                                      cockpit beams or landing dust if
                                      performance allows.

  Ambient occlusion (AO)              Use baked or low-cost AO to ground
                                      objects and define panel seams;
                                      avoid expensive full-resolution AO
                                      on weak devices.
  -----------------------------------------------------------------------

**Important:** These are a toolbox, not a checklist that must all be
enabled. The model must choose the lowest-cost technique that achieves
the desired visual result.

## 3.1 Visual reference links

Use these as visual/asset research starting points. They are not
permission to copy another artist's work. Check each asset's individual
license and attribution requirements before shipping.

-   NASA 3D Resources --- spacecraft, lunar, planetary and mission
    models: https://science.nasa.gov/3d-resources/
-   NASA 3D Resources GitHub collection:
    https://github.com/nasa/NASA-3D-Resources
-   Poly Haven --- CC0 HDRIs, PBR textures and models:
    https://polyhaven.com/
-   Poly Haven HDRIs: https://polyhaven.com/hdris
-   Poly Haven textures: https://polyhaven.com/textures
-   Poly Haven models: https://polyhaven.com/models
-   Free spacecraft and sci-fi model collection (verify each asset's
    listed license):
    https://mint.gg/free-3d-models/collection/spacecraft-rockets-and-sci-fi-ships
-   Free spacecraft/cockpit model collection (verify each asset's listed
    license):
    https://mint.gg/free-3d-models/collection/spaceships-rockets-satellites

## 3.2 Reference image search prompts

Use these search phrases when collecting visual references or generating
original concept art:

### Cockpit

-   `photorealistic spacecraft cockpit interior, wide panoramic windshield, dark titanium panels, subtle cyan mission displays, realistic switches, cinematic lighting, no text`
-   `realistic deep space exploration vessel cockpit, pilot seat foreground, Earth visible through glass, premium science fiction film production design`
-   `spaceship cockpit closeup control panels brushed metal emissive indicators realistic PBR`

### Spaceship exterior

-   `photorealistic deep space exploration spacecraft exterior, industrial aerospace engineering, detailed hull panels, engine nacelles, cinematic three-quarter view`
-   `realistic spacecraft silhouette against star field, hard surface modeling, restrained blue engine glow`
-   `large exploration ship exterior with visible cockpit window and believable mechanical construction`

### Space travel and launch

-   `cinematic spacecraft engine ignition in deep space, controlled exhaust glow, volumetric particles, wide shot`
-   `spaceship flying through deep space, cinematic tracking camera, realistic scale, restrained motion blur`
-   `planetary approach from spacecraft window, slow camera dolly, deep black space`

### Moon landing

-   `photorealistic lunar surface, detailed regolith, rocks and craters, black sky, Earth on horizon, cinematic wide shot`
-   `lunar lander touching down on Moon, dust plume illuminated by spacecraft lights, realistic low gravity`
-   `moon landscape with Earth rising over horizon, premium cinematic science fiction environment`

### Final homepage

-   `minimal professional portfolio website on photorealistic moon landscape, Earth on horizon, silver typography, dark premium UI, restrained cyan accent`
-   `cinematic lunar base horizon, dark charcoal interface, elegant editorial typography, generous negative space`

### Technical reference images

-   `PBR brushed titanium material roughness normal map reference`
-   `lunar regolith PBR texture albedo normal roughness`
-   `spacecraft cockpit emissive instrument panel closeup`
-   `volumetric engine light dust particles cinematic`

## 3.3 Image and asset handling rules

-   Prefer GLB/GLTF for browser delivery.
-   Use KTX2/Basis texture compression when the chosen pipeline supports
    it.
-   Use Draco or Meshopt geometry compression where supported and
    tested.
-   Generate multiple LODs for large hero assets if practical.
-   Use 1K/2K textures first; only use 4K where clearly justified.
-   Use WebP/AVIF for raster images when browser support and pipeline
    allow.
-   Do not ship huge source textures or Blender project files to the
    browser.
-   Keep source assets in a documented asset directory and optimized
    runtime assets in the public assets directory.
-   Maintain `ASSET_CREDITS.md` with source URL, creator, license,
    attribution and modifications.
-   Never hotlink random images from search results in production.
-   Do not use copyrighted movie/game screenshots, logos, or spacecraft
    designs as if they were original assets.
-   If original reference screenshots are missing, do not invent their
    contents. Keep the written keyword translation above and request the
    screenshots if exact matching becomes necessary.

------------------------------------------------------------------------

# 4. USER CONTENT --- PROJECTS, EXPERIENCE AND SKILLS

Use this section as factual source material. Do not invent extra
features, user counts, dates, awards, clients or performance numbers.

## 4.1 Featured projects

### A. NeuronixLearn

**Type:** AI-powered adaptive learning platform\
**Ownership:** User's own product; user says it was built
independently.\
**Open source:** User says it is open source.\
**Repositories:** - Backend:
https://github.com/Akash041005/nueronixlearn-bn - Frontend:
https://github.com/Akash041005/nueronixlearn-fn

User-reported capabilities: - adaptive learning; - automatic weak-topic
identification; - personalized learning roadmap; - automatic video
suggestions; - video generation when needed; - student and tutor
progress tracking; - Gemini and Groq as main AI engines; - user reports
250+ active users (do not state as independently verified; either omit
the number or label it as user-reported until evidence is supplied).

Presentation guidance: - Make this a flagship project. - Show a strong
product preview, feature breakdown and repository links. - Do not claim
every route/dependency in the source code is a fully working feature
without testing. - Use screenshots/video supplied by the user or a
working deployed product; do not invent product screenshots.

### B. ESC Code

**Type:** Commercial Windows desktop application\
**Source:** Closed source; do not claim open source.\
**Website:** https://esccode.cv/\
**GitHub/support:** https://github.com/Akash041005/esccode

README-described workflow: - Reads supported coding-problem URLs; -
drafts a solution through its backend; - allows the user to review/edit
the generated code; - types code into the focused editor at a human pace
through a keyboard shortcut; - user reviews and submits manually; - app
does not press Submit for the user; - supports Google or email/password
sign-in; - Windows Credential Manager is used for secure sign-in
tokens; - Windows 10/11 64-bit; - trial and paid plan details may
change; do not hard-code prices or plan limits without checking the live
product.

Presentation guidance: - Describe as an AI-assisted coding workflow /
desktop productivity tool. - Keep the user-in-control workflow
explicit. - Do not market it as cheating or as an auto-submission
tool. - Do not claim the exact desktop framework until verified from the
source/package configuration. - Use actual screenshots of the desktop
app if available.

### C. FindWho

**Type:** Data-search web application / API integration case study\
**Live URL:** https://findwho.org/

User-described architecture: - Next.js frontend; - separate Node.js +
Express backend; - backend connects to an external hosted dataset/search
source; - no MongoDB by design; - API key held in environment
variables; - validation, loading/error states, invalid-number
handling; - CORS, rate limiting and timeout handling; - initially
deployed on Railway, later moved to AWS EC2; - user personally handled
EC2 setup, SSH, Node installation, backend deployment, security
groups/inbound ports, DNS/domain and SSL/HTTPS.

**Privacy and safety presentation requirements:** - The user previously
described the source dataset as containing highly sensitive personal
data. Do not show, reproduce, link to, or demonstrate personal records
such as Aadhaar numbers, home addresses, bank information or identity
data. - Do not include screenshots that expose personal data, API
endpoints that enable lookups, search instructions, or sample records. -
Do not promote access to leaked or unlawfully obtained personal data. -
If the project is included, present it only as a privacy-safe, sanitized
engineering case study: Next.js frontend, Express API, external data
integration, validation, rate limiting, timeouts and AWS EC2
deployment. - Prefer a non-functional mock/demo dataset with fictional
records if a UI demo is required. - The portfolio should not encourage
visitors to look up other people's private information. - If the project
cannot be presented safely, omit the public demo link and show a
sanitized architecture card instead.

### D. BlindWatch

**Type:** Online streaming platform\
**Live URL:** https://blindaid.in/

User-described categories: - movies; - TV shows and series; - anime; -
live IPTV.

Presentation guidance: - Use the project name **BlindWatch** in the
portfolio. - Do not rename it to BlindAid. - The domain name is
`blindaid.in`; preserve the exact URL. - Present it as a streaming
platform and describe only features that can be verified from the live
product or user-provided screenshots. - Do not claim content is
licensed, public-domain or authorized unless verified. - Do not promote
leaked or unauthorized copyrighted content. Use only content the user
has rights to distribute in public screenshots/demos. - If public
content rights are unclear, showcase the platform's UI/engineering with
safe placeholder artwork rather than copyrighted playback content.

## 4.2 Engineering experiments / secondary projects

### E. AirSteer

**Type:** Gesture-controlled physical robotic car\
**Repository:** https://github.com/Akash041005/airsteer

Documented architecture: - PC webcam; - Python gesture-detection
application; - Flask API; - serial communication over HC-05 Bluetooth; -
Raspberry Pi on the robotic car; - motor control through L298N; -
Raspberry Pi camera stream; - Electron UI.

Documented gesture commands include stop, forward, backward, left, right
and horn.

User-confirmed status: - physically built and operated at college; -
other students tried it; - built during 3rd semester; - hardware was
later dismantled; - it is a completed academic prototype, not currently
assembled or maintained as a live product.

Presentation guidance: - Show it as a real physical robotics
prototype. - Be honest that it was demonstrated but is not currently
assembled. - Do not describe it as a currently operating product. - Add
actual photos/video if the user has them.

### F. HandPilot

**Type:** Electron desktop application for hands-free computer control\
**Repository:** https://github.com/Akash041005/Hand-Pilot

Specification describes: - always-on-top semi-transparent camera
overlay; - draggable/resizable camera preview; - settings window and
system tray; - MediaPipe Hands with 21 landmarks; - cursor movement,
pinch click, pinch-hold drag, scroll, screenshot, window switching,
two-hand zoom and split-screen gesture; - RobotJS for OS actions; -
camera failure handling, gesture debounce and cursor smoothing.

Presentation guidance: - Describe the features that are actually
implemented and tested. - Do not assume every acceptance criterion has
passed just because it appears in the README/spec. - Keep the
distinction between planned, implemented and verified features. - Use
actual screenshots/video if available.

### Excluded project

**BlindAid smart stick is excluded from this portfolio** because the
user does not have a preview and explicitly asked to remove it. Do not
add it back or mention its patent in the portfolio.

## 4.3 Experience

### Calip.io --- Developer

-   Developer role.
-   User worked on Next.js/React frontend and backend/API-related work.
-   Work included company website/platform UI, enquiry and join flows,
    frontend components, backend/API integration and deployment-related
    changes.
-   Use the company name as work experience, never as a personal
    project.
-   Do not invent employment dates. User explicitly does not want dates
    displayed.
-   Do not call the role Tech Lead unless the user later confirms that
    title for this portfolio.

### Sri Amulya Technologies (SAT Pvt. Ltd.) --- Developer

-   Developer role.
-   Registered Private Limited company.
-   User worked on both new product development and existing project
    maintenance.
-   Main stack: MERN and Next.js.
-   Do not invent dates or project names.

## 4.4 Skills --- concise main categories only

Do not create a giant logo wall or list every small library.

  Category           Main skills
  ------------------ ----------------------------------------------------
  Languages          JavaScript, TypeScript, Python, Java
  Frontend           React, Next.js
  Backend            Node.js, Express.js
  Databases          MongoDB, PostgreSQL, Redis
  AI / ML            Python, TensorFlow, Generative AI, Computer Vision
  Cloud              AWS, Azure
  DevOps             Docker, Kubernetes
  Desktop & Mobile   Electron, PySide6, PyQt6, Tkinter, React Native
  Hardware & IoT     Raspberry Pi, ESP32, Arduino, Wi-Fi Pineapple

Avoid HTML, CSS, Render, Railway and Vercel in the visible skills grid,
as the user explicitly asked to remove them. Framework sub-libraries
should not be added unless the user later asks.

------------------------------------------------------------------------

# 5. EXPERIENCE FLOW --- GAME-LIKE STORYBOARD

The visitor begins in a cockpit. Scroll is the primary cinematic
progression input. A floating mission-control navigation remains
available for direct jumps. The final landing transitions into a
conventional professional homepage.

## Scene 0 --- Preloader / mission initialization

**Goal:** Load the experience without a blank screen or fake progress.

Visual: - deep black/navy background; - subtle star field; - restrained
mission mark / wordmark; - asset loading progress based on actual
loading events; - short status messages such as `INITIALIZING SYSTEMS`,
`LOADING FLIGHT DECK`, `CALIBRATING NAVIGATION`.

Behavior: - preload only the first critical scene and essential
assets; - lazy-load later scenes; - show actual progress when
measurable; otherwise use indeterminate progress rather than fake
percentages; - allow a fallback if WebGL fails; - show Skip Intro once
the app can safely transition.

Acceptance: - no indefinite loading state; - graceful error/fallback; -
no huge all-assets preload.

## Scene 1 --- Cockpit wake-up

Visual: - visitor starts inside a detailed cockpit; - dark interior,
subtle standby lights; - screens activate in sequence; - camera settles
into a first-person pilot perspective; - Earth/star field may be visible
through the forward glass depending on composition.

Motion: - very subtle camera settle; - screen boot animations; -
restrained light activation; - no aggressive shake.

Text: - do not put the full résumé in the cockpit; - identity reveal
follows after the initial atmosphere.

## Scene 2 --- Identity reveal

Display: - `AKASH CHOPPADANDI` - `FULL-STACK & AI DEVELOPER` -
`BEYOND CODE. BEYOND SCREENS. BEYOND LIMITS.`

Visual: - name appears as a clean, premium title; - cockpit displays
remain secondary; - one clear CTA: `EXPLORE PORTFOLIO`; - secondary CTA:
`SKIP INTRO`.

The title must remain readable on small screens and not be hidden behind
the 3D ship.

## Scene 3 --- About / pilot profile

The camera moves to a second cockpit angle or nearby console. The
section shows a concise profile:

Suggested factual copy: \> I build across full-stack software,
AI-powered applications, desktop experiences and hardware projects ---
turning ideas into working products.

This is draft copy, not a claim of mastery in every field. Keep it
short. Do not invent personal background details.

Possible visual: - profile panel / mission log; - subtle map/coordinate
motif without fake exact coordinates; - no fake pilot rank or fictional
job title.

## Scene 4 --- Skills / systems console

Visual: - a holographic systems panel or cockpit diagnostic display; -
categories reveal as clean cards or panels; - each category has a small
number of major technologies; - subtle active states and restrained
motion.

Content must use the concise skill list in Section 4.4.

Interaction: - keyboard accessible; - click/tap category to reveal
skills; - no fake skill percentages; - no progress bars pretending to
measure expertise; - avoid tiny text inside HUD.

## Scene 5 --- Project bay / mission archive

This is the most important content scene. The spaceship's mission
archive or cargo bay opens into a set of project displays.

Featured project order: 1. NeuronixLearn 2. ESC Code 3. FindWho 4.
BlindWatch

Secondary engineering experiments: 5. AirSteer 6. HandPilot

Each project card must include: - project name; - category; - concise
problem/purpose; - actual contribution; - verified technology stack; -
project status; - live demo/repository links where safe; -
screenshots/video supplied by the user or verified source.

Interaction: - hover/tap opens a project panel; - `View Details` opens a
readable case study/modal/page; - `Live Demo` and `Source Code` only
appear when valid and safe; - no autoplay sound; - no fake preview
videos; - use a consistent layout for all project cards.

FindWho safety: sanitized architecture case study only; no personal
data, no lookup examples, no exposed sensitive API. BlindWatch safety:
do not feature leaked/unauthorized content in screenshots or
descriptions. ESC Code: state that users review and submit manually.
AirSteer: state that it was a completed physical prototype and is no
longer assembled. HandPilot: show verified implemented features only.

## Scene 6 --- Experience / mission history

Visual: - a clean timeline or mission log panel; - company names and
role; - concise responsibilities; - no dates, because the user
explicitly does not want dates displayed.

Content: - Calip.io --- Developer - Sri Amulya Technologies (SAT Pvt.
Ltd.) --- Developer

Do not show Calip.io as a project. Do not include Synrev Studio. Do not
include internships. Do not invent employment dates or manager/lead
titles.

## Scene 7 --- Cockpit-to-exterior reveal

This is a major cinematic transition: - camera moves toward the cockpit
windshield; - passes through glass without a visible clipping glitch; -
camera pulls back to reveal the full ship; - ship silhouette, hull,
engines and cockpit must be visually coherent; - keep the visitor's
orientation clear; - transition should feel like a continuous camera
move, not a random cut.

The spaceship exterior should reuse the same ship model seen from
inside/outside. Do not create two visually unrelated ships.

## Scene 8 --- Deep-space traversal

-   ship moves through space;
-   subtle star parallax and environmental depth;
-   avoid excessive speed lines;
-   camera tracks the vessel;
-   music/sound optional and muted by default;
-   skip/direct navigation remains available.

## Scene 9 --- Launch / travel sequence

The launch sequence is an automatic cinematic moment after the story
sections have been revealed.

Important interaction rule: - temporarily lock scroll/click input only
during the short, clearly signaled cinematic transition; - provide a
visible `Skip sequence` option; - never trap the visitor; - restore
normal interaction immediately after the transition; - respect
reduced-motion settings by using a short fade/position transition
instead.

## Scene 10 --- Moon approach and landing

Visual: - Moon grows in frame; - surface detail becomes visible; - ship
descends at a controlled pace; - landing gear/engine behavior should
look physically coherent; - dust plume is restrained and low-gravity
inspired; - ship settles on lunar terrain; - Earth is visible on the
horizon in the final composition.

Do not overdo explosions, flames or arcade-style effects.

## Scene 11 --- Professional portfolio homepage

After landing, the cinematic story gives way to a proper portfolio.

Background: - realistic lunar terrain; - dark sky; - Earth on the
horizon; - subtle stars; - low-contrast atmospheric detail.

UI: - premium dark interface; - silver/off-white typography; -
restrained cyan accent; - clean navigation; - readable cards; - generous
spacing; - professional visual hierarchy.

Homepage sections: 1. Hero 2. About 3. Skills 4. Featured Projects 5.
Engineering Experiments 6. Experience 7. Contact

Navigation: - Home - About - Skills - Projects - Experience - Contact

Contact links: - Email - GitHub - LinkedIn - Instagram - X - YouTube

The final homepage must remain useful if all 3D effects are disabled.

------------------------------------------------------------------------

# 6. GAME-LIKE INTERACTION DESIGN

This is a portfolio with game-like presentation, not a full game. Avoid
adding complex gameplay that distracts from the content.

## Core interactions

-   scroll progresses through the mission;
-   floating mission-control navigation jumps to sections;
-   Skip Intro;
-   Skip Launch Sequence;
-   project cards open details;
-   subtle hover/focus states;
-   optional sound toggle, default OFF;
-   reduced-motion mode;
-   keyboard navigation;
-   mobile touch support.

## Mission-control navigation

-   small floating panel;
-   current section/mission step indicator;
-   clear active state;
-   can collapse on smaller screens;
-   never cover the main heading or project details;
-   direct section jumps should update the camera/scroll state safely.

## Input lock

Only lock input for a brief, explicitly signaled cinematic transition.
Do not disable all navigation for the entire experience. Restore scroll
and pointer input reliably even if animation is interrupted or the user
skips.

## Motion principles

-   use easing and deliberate timing;
-   no constant jitter;
-   no unnecessary camera shake;
-   no spinning text;
-   no long waits before content;
-   transitions should preserve spatial continuity;
-   avoid animating large amounts of DOM text on every frame.

------------------------------------------------------------------------

# 7. TECHNICAL ARCHITECTURE

## 7.1 Recommended stack

Use this stack only after auditing the existing repository. If the
repository already has a sound architecture, adapt rather than blindly
replacing it.

-   Next.js + React + TypeScript
-   Three.js
-   React Three Fiber
-   Drei helpers where needed
-   GSAP + ScrollTrigger for timeline choreography
-   Lenis only if smooth scrolling is necessary and compatible with
    ScrollTrigger
-   Framer Motion for lightweight DOM/UI transitions, not for every 3D
    object
-   Tailwind CSS or existing styling system
-   Blender for 3D asset preparation
-   GLB/GLTF runtime models

Avoid stacking multiple animation systems for the same element. Define
clear ownership: - GSAP/ScrollTrigger: long cinematic scroll timeline; -
React state: discrete UI state and navigation; - R3F/useFrame: real-time
3D motion; - Framer Motion: small DOM transitions only.

## 7.2 Suggested project structure

Adapt this to the existing repository; do not force this structure if it
conflicts with established conventions.

``` text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    shell/
      Preloader.tsx
      MissionNavigation.tsx
      SkipIntroButton.tsx
      SoundToggle.tsx
      PortfolioFallback.tsx
    scenes/
      SpaceExperience.tsx
      CockpitScene.tsx
      IdentityScene.tsx
      SkillsScene.tsx
      ProjectBayScene.tsx
      ExperienceScene.tsx
      ExteriorRevealScene.tsx
      SpaceTravelScene.tsx
      MoonLandingScene.tsx
      LunarHomepageScene.tsx
    three/
      CanvasRoot.tsx
      CameraRig.tsx
      Spacecraft.tsx
      Cockpit.tsx
      Earth.tsx
      Moon.tsx
      StarField.tsx
      EngineEffects.tsx
      DustParticles.tsx
      QualityController.tsx
    ui/
      Hero.tsx
      AboutSection.tsx
      SkillsSection.tsx
      ProjectsSection.tsx
      ProjectCard.tsx
      ProjectDetails.tsx
      ExperienceSection.tsx
      ContactSection.tsx
  data/
    projects.ts
    skills.ts
    experience.ts
    socialLinks.ts
  hooks/
    useReducedMotion.ts
    useQualityProfile.ts
    useMissionProgress.ts
  lib/
    animation/
    three/
    utils/
  styles/
    tokens.css
public/
  models/
  textures/
  images/
  videos/
  audio/
docs/
  PORTFOLIO_MASTER_PLAN.md
  IMPLEMENTATION_STATUS.md
  ASSET_CREDITS.md
```

## 7.3 Scene and UI separation

-   The 3D canvas is one layer.
-   The semantic HTML portfolio UI is a separate layer.
-   All important text, buttons, links and project content must be real
    DOM elements, not text baked into a 3D texture.
-   The 3D layer may be decorative or interactive, but the portfolio
    must remain usable if WebGL fails.
-   Do not render the entire site inside one Canvas.
-   Avoid mounting/unmounting expensive scene trees on every scroll
    step; prefer persistent scene objects and controlled
    visibility/animation.

## 7.4 Scroll architecture

-   Use one authoritative scroll progress source.
-   Map sections to normalized timeline ranges.
-   Avoid competing scroll listeners and duplicate scroll state.
-   Integrate Lenis and ScrollTrigger only if necessary; ensure
    ScrollTrigger receives updates correctly.
-   Provide direct navigation to sections.
-   When a visitor clicks a nav item, animate to the relevant timeline
    position.
-   On mobile/reduced-motion, use simpler section transitions rather
    than complex camera choreography.

## 7.5 Camera choreography

Create a named camera timeline with explicit keyframes: - cockpit
start; - cockpit detail; - identity reveal; - skills console; - project
bay; - experience panel; - windshield approach; - exterior reveal; -
deep-space travel; - Moon approach; - landing composition; - final
homepage composition.

Use smooth interpolation and controlled easing. Avoid abrupt camera
teleports unless intentionally hidden by a cut/fade. Keep text panels
readable during camera movement.

## 7.6 3D model requirements

Spaceship: - one coherent ship design; - recognizable cockpit glass; -
exterior hull with readable silhouette; - engines and landing gear; -
detailed but optimized surface panels; - interior cockpit compatible
with exterior cockpit placement; - origin/pivot and scale documented; -
materials named clearly; - GLB export tested in browser.

Moon: - large-scale terrain; - crater silhouettes; - near-ground detail
via normal/roughness maps; - a landing area with enough flat space; -
distant horizon and Earth composition.

Earth: - restrained scale and placement; - visible atmospheric edge; -
cloud detail only if performance allows; - avoid unrealistic
oversaturation.

Stars: - use instancing/point clouds; - avoid creating thousands of
individual React components.

------------------------------------------------------------------------

# 8. PERFORMANCE PLAN FOR LOW-END DEVICES

The user explicitly wants a visually impressive experience, but the site
must not require a high-end gaming PC.

## 8.1 Quality tiers

### High

-   higher model detail;
-   more particles;
-   richer shadowing;
-   higher render resolution;
-   selected post-processing;
-   more detailed terrain.

### Balanced (default)

-   medium geometry;
-   limited dynamic lights;
-   restrained particles;
-   optimized shadows;
-   reduced post-processing;
-   1K/2K textures.

### Low

-   low-poly/LOD models;
-   baked lighting;
-   fewer particles;
-   no expensive volumetric effects;
-   no heavy real-time reflections;
-   lower render resolution;
-   reduced shadow quality;
-   simplified or static environment.

### Fallback

-   static hero background/video poster or image;
-   normal HTML sections;
-   no WebGL requirement;
-   same content and navigation.

## 8.2 Performance techniques

-   lazy-load scene assets;
-   preload only the first scene;
-   dispose of unused GPU resources;
-   reuse geometries and materials;
-   use instancing for repeated objects;
-   use texture compression;
-   use geometry compression where supported;
-   use baked lighting for static scenes;
-   cap device pixel ratio;
-   use adaptive quality based on measured performance;
-   pause or reduce rendering when tab is hidden;
-   use demand rendering for static scenes;
-   avoid React state updates inside the frame loop;
-   avoid allocating new vectors/materials/geometries every frame;
-   avoid excessive post-processing passes;
-   limit dynamic lights and shadow-casting lights;
-   test on integrated graphics and mobile devices.

Do not blindly target a fixed FPS without measurement. Record actual
performance on available devices.

## 8.3 Accessibility and resilience

-   respect `prefers-reduced-motion`;
-   all key actions accessible by keyboard;
-   clear focus states;
-   semantic HTML;
-   sufficient text contrast;
-   do not convey status by color alone;
-   sound OFF by default;
-   WebGL unavailable → functional fallback;
-   context loss → show fallback/retry path;
-   no infinite animation blocking content;
-   no mandatory scroll trap.

------------------------------------------------------------------------

# 9. PHASE-BY-PHASE IMPLEMENTATION PLAN

**Do not combine these phases.** Each phase must be completed, tested
and recorded before starting the next.

## PHASE 0 --- Repository audit and feasibility

Goal: - understand the current codebase; - identify framework, package
manager, existing routes, dependencies and build state; - identify
whether this is an existing portfolio repo or a new app.

Tasks: 1. inspect all root files; 2. inspect `package.json` and
lockfile; 3. inspect app routes and layout; 4. inspect CSS/theme; 5.
inspect existing 3D/animation code; 6. inspect assets and image files;
7. inspect Git status; 8. run existing build/lint/typecheck if
available; 9. identify Node/package manager versions; 10. report risks
before changing anything.

Deliverables: - `docs/REPOSITORY_AUDIT.md`; - proposed implementation
architecture; - list of existing code to preserve; - exact dependency
gaps; - no destructive changes.

Acceptance: - the model can explain the current app structure; - no code
changed without approval; - baseline build status is recorded.

**Prompt to model:** \> Execute Phase 0 only. Inspect the repository and
report findings. Do not edit files or install packages yet. This is a
low-context model task: be concise but complete, and do not assume the
repo is empty.

## PHASE 1 --- Product skeleton and content model

Goal: - establish the semantic portfolio before 3D complexity.

Tasks: 1. create/confirm Next.js app structure; 2. set TypeScript and
styling conventions; 3. create data files for projects, skills,
experience and social links; 4. implement semantic sections with
placeholder visual treatment; 5. create responsive navigation; 6. add
metadata/title/description basics; 7. add accessible buttons and focus
states; 8. keep content exact and factual.

Deliverables: - functional non-3D portfolio shell; - data-driven
content; - `IMPLEMENTATION_STATUS.md`.

Acceptance: - all sections exist; - all contact links work; - mobile
layout is readable; - no fake content; - build passes.

**Prompt:** \> Execute Phase 1 only. Build the semantic portfolio
skeleton and data model. Do not add Three.js, GSAP or 3D assets yet. Use
the factual content from Sections 1 and 4. Run checks and update the
status file.

## PHASE 2 --- Visual system and static art direction

Goal: - establish the dark cinematic design system before animations.

Tasks: 1. define color, typography, spacing, border, surface and motion
tokens; 2. build the final lunar homepage visual layout as a static
composition; 3. build project cards and detail panels; 4. build skills,
experience and contact layouts; 5. create responsive states; 6. add
visual fallback background.

Deliverables: - theme tokens; - static homepage; - responsive layouts; -
no heavy 3D dependency yet.

Acceptance: - professional portfolio is already usable without 3D; -
hierarchy and readability are strong; - no visual clutter; - mobile and
desktop both work.

**Prompt:** \> Execute Phase 2 only. Create the premium dark lunar
visual system and static homepage. Do not add the spaceship journey yet.
Make the site look finished and usable even with WebGL disabled.

## PHASE 3 --- Asset research and 3D production pipeline

Goal: - gather/prepare assets before building the scene.

Tasks: 1. inspect NASA and Poly Haven resources; 2. shortlist
spacecraft, cockpit, Moon, Earth, HDRI and PBR materials; 3. record
license and attribution; 4. create asset quality budgets; 5. choose
GLB/GLTF format; 6. prepare a Blender workflow; 7. optimize one test
model and load it in a minimal R3F scene; 8. document source and runtime
asset locations.

Deliverables: - `docs/ASSET_CREDITS.md`; - `docs/ASSET_MANIFEST.md`; -
asset shortlist with license status; - one optimized GLB test scene.

Acceptance: - no unlicensed assets knowingly included; - test GLB loads
in browser; - file sizes and triangle counts recorded; - original
screenshots requested if exact matching is still required.

**Prompt:** \> Execute Phase 3 only. Research and prepare the 3D asset
pipeline. Do not build all scenes. Verify asset licenses, record sources
and test one optimized GLB in the app.

## PHASE 4 --- Core 3D environment

Goal: - create the core visual environment with no complex scroll
choreography.

Tasks: 1. add Canvas root and error boundary; 2. add camera and
lighting; 3. add star field; 4. load the spaceship model; 5. add cockpit
interior; 6. add Earth; 7. add Moon terrain; 8. create basic material
and environment settings; 9. implement quality tiers; 10. ensure
fallback works.

Deliverables: - static 3D cockpit scene; - static exterior scene; -
lunar scene; - quality controller; - fallback.

Acceptance: - models load; - camera framing works; - no major
clipping; - no console errors; - low-quality tier is usable; - fallback
is functional.

**Prompt:** \> Execute Phase 4 only. Build the core 3D environments as
static scenes. Do not add scroll-triggered timelines or cinematic
transitions yet. Focus on correct scale, model loading, camera
composition, performance and fallback.

## PHASE 5 --- Cockpit intro and identity reveal

Goal: - implement the opening experience.

Tasks: 1. preloader based on actual asset loading; 2. cockpit wake-up;
3. screen/light activation; 4. camera settle; 5. identity reveal; 6.
tagline reveal; 7. Explore and Skip Intro controls; 8. reduced-motion
behavior.

Deliverables: - complete intro; - skip behavior; - keyboard
accessibility; - preloader/failure fallback.

Acceptance: - intro does not block indefinitely; - skip works from every
intro substate; - identity text remains readable; - no sound plays
without consent; - reduced-motion path works.

**Prompt:** \> Execute Phase 5 only. Implement cockpit initialization
and identity reveal. Keep the animation concise and skippable. Do not
implement project scenes or launch sequence yet.

## PHASE 6 --- Scroll storytelling and mission navigation

Goal: - connect story sections with camera choreography.

Tasks: 1. define a single mission progress timeline; 2. integrate
ScrollTrigger; 3. add Lenis only if necessary and test synchronization;
4. map scroll ranges to camera keyframes; 5. implement floating
mission-control navigation; 6. support direct jumps; 7. support mobile
simplified progression; 8. prevent scroll traps.

Deliverables: - working cinematic scroll flow; - mission navigation; -
mobile/reduced-motion flow.

Acceptance: - scroll position and scene state remain synchronized; - nav
jumps to the correct section; - browser back/forward behavior remains
sensible; - no duplicate scroll controllers; - no input lock outside the
designated transition.

**Prompt:** \> Execute Phase 6 only. Connect existing scenes with a
single scroll-driven timeline and mission navigation. Do not add more 3D
assets. Test direct jumps, scroll restoration, mobile and reduced-motion
behavior.

## PHASE 7 --- Skills, projects and experience scenes

Goal: - present the real portfolio content inside the mission
environment.

Tasks: 1. build skills console; 2. build project bay/archive; 3. build
featured project panels; 4. build engineering experiment panels; 5.
build experience timeline; 6. add detail interactions; 7. connect data
files; 8. ensure all content is accessible as semantic HTML.

Deliverables: - skills scene; - project showcase; - experience scene; -
project detail interactions.

Acceptance: - all project descriptions are accurate; - project links
work; - no unsupported metrics; - FindWho is sanitized; - BlindWatch
public visuals use safe/authorized material; - AirSteer status is
accurately described; - HandPilot claims are verified.

**Prompt:** \> Execute Phase 7 only. Add the real skills, projects and
experience content to the mission scenes. Use the factual data in this
document. Do not invent features or metrics. Keep all text accessible in
the DOM.

## PHASE 8 --- Exterior reveal, space travel and Moon landing

Goal: - deliver the major cinematic payoff.

Tasks: 1. cockpit-to-exterior camera move; 2. reveal the coherent
spacecraft model; 3. space travel camera sequence; 4. engine activation;
5. Moon approach; 6. landing gear/landing motion; 7. restrained dust
particles; 8. landing composition with Earth on horizon; 9. short input
lock only during the cinematic transition; 10. skip and reduced-motion
alternatives.

Deliverables: - exterior reveal; - travel scene; - Moon landing; - input
restoration and skip logic.

Acceptance: - no visible camera clipping; - ship identity remains
consistent; - landing does not trap the visitor; - skip restores
interaction; - no excessive post-processing; - reduced-motion path is
immediate and understandable.

**Prompt:** \> Execute Phase 8 only. Implement the cinematic exterior
reveal, space travel and Moon landing. Keep the scene physically
coherent, skippable and performance-aware. Do not rebuild earlier
scenes.

## PHASE 9 --- Final lunar homepage integration

Goal: - transition from the game-like sequence into the professional
portfolio.

Tasks: 1. transition from landed ship to homepage; 2. compose lunar
terrain and Earth horizon; 3. reveal hero and navigation; 4. integrate
About, Skills, Projects, Experience and Contact; 5. add smooth but
restrained UI motion; 6. verify direct navigation from all sections; 7.
add SEO metadata and social preview metadata; 8. ensure all links are
correct.

Deliverables: - complete final homepage; - working section navigation; -
SEO basics; - social metadata.

Acceptance: - homepage is professional and readable; - no 3D element
obscures content; - all sections work independently; - the site remains
useful with 3D disabled.

**Prompt:** \> Execute Phase 9 only. Integrate the final lunar portfolio
homepage. Prioritize professional usability, accessibility, SEO and
responsive layout. Do not add new story scenes.

## PHASE 10 --- Performance, accessibility, QA and deployment

Goal: - harden the whole experience.

Tasks: 1. run production build; 2. run lint/typecheck/tests; 3. inspect
browser console; 4. test desktop and mobile; 5. test low-quality and
fallback modes; 6. test WebGL failure/context loss; 7. test keyboard and
reduced motion; 8. measure load and scene performance; 9. compress
assets; 10. verify metadata and social previews; 11. verify all links
and forms; 12. prepare deployment configuration; 13. document
environment variables; 14. write final QA report.

Deliverables: - `docs/QA_REPORT.md`; - `docs/DEPLOYMENT.md`; - updated
`IMPLEMENTATION_STATUS.md`; - production-ready build.

Acceptance: - no critical console errors; - no broken routes or links; -
no exposed secrets; - no unsupported project claims; - mobile fallback
works; - reduced-motion path works; - production build succeeds; -
deployment instructions are documented.

**Prompt:** \> Execute Phase 10 only. Audit, optimize, test and prepare
deployment. Do not add new features. Report every failure honestly and
fix issues in small patches.

------------------------------------------------------------------------

# 10. VISUAL QUALITY CHECKLIST

## Cockpit

-   believable scale and depth;
-   detailed but not cluttered;
-   clear forward view;
-   readable screens;
-   realistic metal/glass;
-   subtle emissive controls;
-   no excessive bloom.

## Spaceship

-   consistent interior/exterior design;
-   readable silhouette;
-   believable hull construction;
-   visible cockpit location;
-   engines and landing gear make sense;
-   materials respond plausibly to light.

## Space

-   black/dark environment with restrained stars;
-   depth and scale;
-   no random colorful nebula clutter;
-   ship remains the focal point;
-   controlled motion.

## Moon

-   visible terrain scale;
-   crater and rock variation;
-   subtle normal/roughness detail;
-   Earth horizon composition;
-   landing dust restrained;
-   no cartoon texture.

## Typography and UI

-   strong readable hierarchy;
-   consistent font system;
-   no tiny HUD text;
-   no excessive all-caps paragraphs;
-   project details easy to scan;
-   keyboard focus visible;
-   touch targets comfortable.

------------------------------------------------------------------------

# 11. CONTENT AND LEGAL/PRIVACY GUARDRAILS

1.  Never expose personal records from FindWho.
2.  Never create fake sample Aadhaar, bank, address or identity records.
3.  Use fictional non-sensitive demo data only if a demo is required.
4.  Do not promote leaked or unauthorized copyrighted content in
    BlindWatch.
5.  Do not claim content licensing unless verified.
6.  Do not claim ESC Code automatically submits solutions; the described
    workflow leaves review/submission to the user.
7.  Do not claim AirSteer is currently assembled; it was dismantled
    after the college demonstration.
8.  Do not claim all HandPilot acceptance criteria passed unless tested.
9.  Do not show BlindAid smart stick.
10. Do not show Synrev Studio.
11. Do not show Calip.io as a personal project.
12. Do not display experience dates.
13. Do not invent patent claims, awards, client names or user counts.
14. Do not fabricate project screenshots. Use real captures or clearly
    marked placeholders.

------------------------------------------------------------------------

# 12. REQUIRED PROJECT DOCUMENTATION

The AI must maintain these files:

## `IMPLEMENTATION_STATUS.md`

Contains: - current phase; - completed phases; - pending phases; - files
changed; - commands run; - test/build results; - known bugs; - next
exact task.

## `ASSET_CREDITS.md`

For every third-party asset: - asset name; - source URL; - creator; -
license; - attribution required; - modification notes; - local filename.

## `ASSET_MANIFEST.md`

For every runtime asset: - file path; - format; - file size; -
dimensions/triangle count if known; - compression; - scene usage; -
quality tier.

## `REPOSITORY_AUDIT.md`

Contains initial repository state and architecture.

## `QA_REPORT.md`

Contains test matrix and known limitations.

## `DEPLOYMENT.md`

Contains deployment steps, environment variables (names only, never
secret values), build commands and rollback notes.

------------------------------------------------------------------------

# 13. FINAL MASTER INSTRUCTION TO THE CODING MODEL

Copy this prompt when starting implementation:

> You are the implementation engineer for Akash Choppadandi's cinematic
> 3D portfolio.
>
> Read `PORTFOLIO_MASTER_PLAN.md` fully and follow it as the source of
> truth. The user is working with limited/low-end coding models, so your
> output and implementation must be phase-based, context-efficient and
> verifiable.
>
> **Do not build the entire website in one response. Do not skip
> phases.**
>
> Start with Phase 0 only: 1. inspect the repository; 2. inspect package
> files, routes, components, styles and assets; 3. inspect current Git
> status; 4. run baseline checks if possible; 5. write a concise audit
> report; 6. propose the smallest safe next steps.
>
> Do not edit code, install packages, delete files or replace
> architecture during Phase 0. Wait for approval.
>
> After approval, implement one phase at a time. Before each phase,
> summarize the intended changes. After each phase, run checks and
> update `IMPLEMENTATION_STATUS.md`.
>
> Keep the portfolio visually ambitious but technically realistic.
> Prioritize a polished static portfolio and graceful fallback before
> advanced 3D. Keep all essential text and controls in semantic HTML.
> Optimize the 3D experience for weak GPUs and mobile devices.
>
> Use the content and project facts exactly as recorded in this plan.
> Never invent metrics, project features, dates, awards, employment
> titles or claims. Never expose sensitive personal data from FindWho.
> Do not promote unauthorized content in BlindWatch. Do not add excluded
> projects.
>
> If a requirement is unclear, inspect the repository and this document
> first. Ask the user only when blocked by a material missing fact.
>
> At the end of each phase, report: - files created/modified; - exact
> commands run; - test/build results; - remaining issues; - next phase.
>
> If context is low, stop at a clean checkpoint and update the status
> file. Never attempt a massive rewrite to save tokens.
>
> Begin with Phase 0 only.

------------------------------------------------------------------------

# 14. OFFICIAL DOCUMENTATION AND REFERENCE LINKS

Use official documentation for API details. Check the installed versions
before copying examples.

## Core 3D and animation

-   React Three Fiber docs: https://r3f.docs.pmnd.rs/
-   R3F performance pitfalls: https://r3f.docs.pmnd.rs/advanced/pitfalls
-   R3F scaling performance:
    https://r3f.docs.pmnd.rs/advanced/scaling-performance
-   Three.js docs: https://threejs.org/docs/
-   Three.js examples: https://threejs.org/examples/
-   Drei docs/source: https://github.com/pmndrs/drei
-   GSAP docs: https://gsap.com/docs/v3/
-   GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
-   Lenis: https://lenis.darkroom.engineering/
-   Framer Motion: https://motion.dev/

## Framework and accessibility

-   Next.js docs: https://nextjs.org/docs
-   React docs: https://react.dev/
-   TypeScript docs: https://www.typescriptlang.org/docs/
-   Tailwind CSS docs: https://tailwindcss.com/docs
-   MDN WebGL:
    https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API
-   MDN prefers-reduced-motion:
    https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
-   MDN WebGL best practices:
    https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices

## 3D creation and assets

-   Blender manual: https://docs.blender.org/manual/en/latest/
-   Khronos glTF: https://www.khronos.org/gltf/
-   glTF sample assets:
    https://github.com/KhronosGroup/glTF-Sample-Assets
-   NASA 3D resources: https://science.nasa.gov/3d-resources/
-   NASA 3D Resources GitHub: https://github.com/nasa/NASA-3D-Resources
-   Poly Haven: https://polyhaven.com/
-   Poly Haven HDRIs: https://polyhaven.com/hdris
-   Poly Haven textures: https://polyhaven.com/textures
-   Poly Haven models: https://polyhaven.com/models

## Asset license rule

The existence of a download button or a search result does not prove
that an asset is safe to use. Check the license for each individual
model, texture, HDRI, image, video and sound effect. Keep a copy of the
license/source details in `ASSET_CREDITS.md`.

------------------------------------------------------------------------

# 15. DEFINITION OF DONE

The portfolio is complete only when:

-   [ ] The intro loads reliably and can be skipped.
-   [ ] The cockpit is visually coherent and readable.
-   [ ] The name, title and tagline are correct.
-   [ ] The cinematic scroll journey works.
-   [ ] Mission navigation can jump to all key sections.
-   [ ] Skills are accurate and concise.
-   [ ] Projects are accurate, with working links where appropriate.
-   [ ] FindWho is presented without exposing personal data.
-   [ ] BlindWatch is presented without promoting unauthorized content.
-   [ ] AirSteer is described as a completed, dismantled physical
    prototype.
-   [ ] HandPilot claims match tested functionality.
-   [ ] Calip.io and SAT Pvt. Ltd. appear only in Experience.
-   [ ] No experience dates are displayed.
-   [ ] No excluded projects are added.
-   [ ] The exterior reveal and Moon landing work.
-   [ ] The final lunar homepage is professional and usable.
-   [ ] Mobile layout works.
-   [ ] Reduced-motion mode works.
-   [ ] WebGL fallback works.
-   [ ] Keyboard navigation works.
-   [ ] No fake metrics, testimonials, awards or claims exist.
-   [ ] Asset credits are recorded.
-   [ ] Production build succeeds.
-   [ ] Deployment instructions are complete.

**Final creative principle:** Make the visitor feel like they entered a
beautifully directed space mission --- then make sure they leave knowing
exactly what Akash builds.

------------------------------------------------------------------------

# 16. ADDITIONAL VISUAL REFERENCE --- RYOKU.DEV (added by request)

Reference site: <https://ryoku.dev/> (Ryoku 2.1 Hyperion landing page,
GPL-3.0 project site). Use it as a reference for craft and interaction
patterns only. Do not copy its text, imagery, logo, fonts, color scheme or
code.

What is worth borrowing:

-   **Sticky stage with a page scrolling over it.** A full-viewport
    `<canvas>` sits in a sticky/fixed stage, and the readable page content
    scrolls above it in normal document flow. Callout boxes and labels
    are plain DOM positioned over the canvas, never baked into textures.
-   **Technical annotation callouts.** Small boxed labels with corner
    ticks, a solid tag above the box and a mono readout below it point at
    parts of the 3D scene. The labels are decorative, short and never
    cover the main heading.
-   **Intro gating with a safety net.** An inline script in `<head>`
    sets an intro state before first paint, skips it for reduced motion,
    and CSS reveals the page on its own after a timeout so a failed
    script can never leave a blank screen.
-   **Graceful canvas failure.** When the WebGL stage fails, it is
    swapped for a static painted image with a gradient scrim and the page
    keeps working.
-   **Cut-corner plaque CTAs.** Primary buttons use a clipped corner
    silhouette with a restrained hover fill instead of glow-heavy
    effects.
-   **Restrained page chrome.** A thin top bar, generous gutters, strong
    display type, small mono labels, hairline separators and almost no
    ornament. Motion is slow, eased and honest.

How this maps onto this portfolio:

-   The mission stage stays a fixed 3D canvas behind real DOM overlays;
    the homepage is the "page" that scrolls above the same canvas once
    the ship has landed.
-   Mission chapters may carry a small number of `.hud-callout` labels
    (corner ticks, tag, mono readout) that point at cockpit or console
    detail. They stay decorative and are hidden on small screens and in
    reduced motion.
-   The boot script adds `journey-pending`; if the client runtime never
    clears it, a CSS fail-safe reveals the homepage after a few seconds.
-   Primary buttons keep the cut-corner treatment (see `.btn-primary`).
-   The static lunar SVG remains the fallback stage image.
