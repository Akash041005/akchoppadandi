import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Apps",
  description:
    "Eight projects by Akash Choppadandi: NeuronixLearn, ESC Code, FarmPhilo AI, FindWho, BlindWatch, AirSteer and HandPilot.",
};

export default function AppsPage() {
  return (
    <section className="sheet" aria-labelledby="apps-title">
      <div className="wrap-wide">
        <div className="sheet-head">
          <div>
            <p className="mono kicker">Index</p>
            <h1 className="sheet-title" id="apps-title">
              Apps
            </h1>
          </div>
          <p className="sheet-lead">
            Seven projects across learning, developer tools, farming, streaming, computer vision
            and desktop control.
          </p>
        </div>

        <div className="tiles sheet-body">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <p className="sheet-foot">
          NeuronixLearn is open source and ESC Code is closed source. FarmPhilo AI is a live app,
          and its feature list comes from its deployed frontend. FindWho is a
          sanitized case study with no records or lookup demo. BlindWatch streams at blindaid.in and
          uses original artwork here. AirSteer is a completed prototype that was demonstrated at
          college and has since been dismantled. HandPilot is documented from its repository feature
          set.
        </p>
      </div>
    </section>
  );
}
