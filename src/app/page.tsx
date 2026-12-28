import Link from "next/link";
import { Engraving } from "@/components/art/Engraving";
import { HeroCanvas } from "@/components/art/HeroCanvas";
import { HeroLens } from "@/components/art/HeroLens";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CopyCommand } from "@/components/ui/CopyCommand";
import { experience } from "@/data/experience";
import { featuredProjects } from "@/data/projects";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";

const tickerFacts = [
  ...profile.focusAreas,
  `Based in ${profile.location}`,
  "NeuronixLearn · ESC Code · FarmPhilo AI · BlindWatch · AirSteer · HandPilot",
];

const taglineLines = profile.tagline.split(/(?<=\.)\s+/);

export default function HomePage() {
  return (
    <>
      <section className="cover" id="top" aria-labelledby="cover-title">
        <div className="cover__art">
          <Engraving variant="home" />
          <HeroCanvas />
          <HeroLens />
        </div>

        <div className="cover__in">
          <p className="mono cover__eyebrow">
            {profile.title} · {profile.location}
          </p>
          <h1 className="cover__title hero-title" id="cover-title">
            <span className="cover__line">Akash</span>
            <span className="cover__line">Choppadandi</span>
          </h1>
          <p className="cover__lead">{profile.intro}</p>
          <div className="acts">
            <Link className="l-plaque" href="/showroom">
              Enter the showroom
            </Link>
            <Link className="l-link" href="/apps">
              Browse all apps
            </Link>
          </div>
        </div>

        <div className="cover__found" aria-label="Focus areas and projects">
          <div className="found-track">
            {[0, 1].map((copy) => (
              <ul
                className="found-list"
                key={copy}
                aria-hidden={copy === 1 ? "true" : undefined}
              >
                {tickerFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="about-title">
        <div className="wrap-wide band__grid">
          <div>
            <p className="mono kicker">About</p>
            <h2 className="band__title band__title--tagline" id="about-title">
              {taglineLines.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </h2>
            <p className="band__lead">{profile.about[1]}</p>

            <div className="band__blocks">
              <div>
                <h3 className="band__h">Beyond web and AI</h3>
                <p className="band__p">{profile.about[2]}</p>
              </div>
              <div>
                <h3 className="band__h">Focus areas</h3>
                <p className="band__p">{profile.focusAreas.join(", ")}.</p>
              </div>
            </div>

            <div className="band__command">
              <CopyCommand text={profile.email} />
            </div>
          </div>

          <div className="band__plate plate">
            <div className="plate__inner">
              <Engraving variant="orbit" />
              <span className="plate-tag">Orbit study</span>
              <span className="plate-caption">Procedural plate · 02</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="work-title">
        <div className="wrap-wide">
          <div className="sec-head">
            <div>
              <p className="mono kicker">Selected work</p>
              <h2 className="sec-title" id="work-title">
                Six projects in the showroom.
              </h2>
            </div>
            <Link className="l-link" href="/apps">
              All eight apps
            </Link>
          </div>

          <div className="tiles tiles--two">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="spread" aria-labelledby="toolbox-title">
        <div className="wrap-wide spread__grid">
          <div>
            <p className="mono kicker">Toolbox</p>
            <h2 className="spread__title" id="toolbox-title">
              Nine systems I work in.
            </h2>
            <p className="spread__lead">
              Languages, frameworks, infrastructure and hardware, grouped the way I use them.
            </p>
            <p className="spread__more">
              <Link className="l-link" href="/develop">
                Open Develop
              </Link>
            </p>
          </div>

          <ul className="tool-grid">
            {skillCategories.map((category) => (
              <li key={category.id}>
                <Link className="tool" href="/develop">
                  <span className="tool__code">{category.code}</span>
                  <span className="tool__name">{category.label}</span>
                  <span className="tool__items">{category.skills.join(" · ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="roles-title">
        <div className="wrap-wide">
          <div className="sec-head">
            <div>
              <p className="mono kicker">Experience</p>
              <h2 className="sec-title" id="roles-title">
                Where I have worked.
              </h2>
            </div>
            <Link className="l-link" href="/changelog">
              Read the changelog
            </Link>
          </div>

          <div className="roles">
            {experience.map((entry) => (
              <article className="role-card" key={entry.id}>
                <h3 className="role-card__co">{entry.company}</h3>
                <p className="role-card__role">{entry.role}</p>
                <p className="role-card__p">{entry.summary}</p>
                <p className="role-card__stack">{entry.stack.join(" · ")}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta" aria-labelledby="cta-title">
        <div className="wrap-wide">
          <p className="mono kicker">Contact</p>
          <h2 className="cta__title" id="cta-title">
            Have a product in mind?
          </h2>
          <p className="cta__lead">
            Send a note about the work, the stack or the question you have. Email is the best place
            to start.
          </p>
          <div className="acts">
            <a className="l-plaque" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <Link className="l-link" href="/verify">
              All contact links
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
