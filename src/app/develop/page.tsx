import type { Metadata } from "next";
import Link from "next/link";
import { Engraving } from "@/components/art/Engraving";
import { SkillExplorer } from "@/components/skills/SkillExplorer";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Develop",
  description:
    "Skills of Akash Choppadandi across nine categories: languages, frontend, backend, databases, AI/ML, cloud, DevOps, desktop and mobile, hardware and IoT.",
};

export default function DevelopPage() {
  const total = String(skillCategories.length).padStart(2, "0");

  return (
    <>
      <section className="bench" aria-labelledby="dev-title">
        <div className="wrap-wide bench__grid">
          <div>
            <p className="mono kicker">Stack</p>
            <h1 className="bench__title hero-title" id="dev-title">
              Develop
            </h1>
            <p className="bench__lead">Nine skill systems, from languages to hardware.</p>
            <p className="bench__fine">
              Pick a system to see the tools inside it. Every item comes from the same nine
              categories used across the site.
            </p>
          </div>

          <div className="bench__plate plate">
            <div className="plate__inner">
              <Engraving variant="armillary" />

              <div className="bench__widget">
                <p className="bench__num">{total}</p>
                <p className="bench__num-label">Skill systems</p>
                <div className="bench__meter" aria-hidden="true">
                  {skillCategories.map((category) => (
                    <span key={category.id} />
                  ))}
                </div>
                <p className="bench__widget-foot">SYS-01 → {`SYS-${total}`}</p>
              </div>

              <span className="plate-caption">Armillary study · procedural</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="systems-title">
        <div className="wrap-wide">
          <div className="sec-head">
            <div>
              <p className="mono kicker">Systems</p>
              <h2 className="sec-title" id="systems-title">
                Pick a category.
              </h2>
            </div>
            <p className="sec-lead">
              Each panel lists the tools inside that category. The full index stays visible below.
            </p>
          </div>

          <SkillExplorer />

          <p className="mono index-head">Full index</p>
          <ul className="skills-index">
            {skillCategories.map((category) => (
              <li className="skills-index__item" key={category.id}>
                <span className="skills-index__name">{category.label}</span>
                <span className="skills-index__items">{category.skills.join(" · ")}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="reel-title">
        <div className="wrap-wide">
          <div className="sec-head">
            <div>
              <p className="mono kicker">Applied</p>
              <h2 className="sec-title" id="reel-title">
                Where the stack shows up.
              </h2>
            </div>
            <p className="sec-lead">Each project, with the tools listed in its case study.</p>
          </div>

          <ul className="reel">
            {projects.map((project) => (
              <li key={project.id}>
                <div className="reel__row">
                  <h3 className="reel__name">{project.name}</h3>
                  <ul className="reel__stack">
                    {project.stack.map((item) => (
                      <li className="chip" key={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link className="l-link reel__link" href="/apps">
                    {project.tier === "featured" ? "Case study" : "Experiment"} →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
