import type { Metadata } from "next";
import Link from "next/link";
import { Engraving } from "@/components/art/Engraving";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ShowroomRail } from "@/components/projects/ShowroomRail";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Showroom",
  description:
    "The showroom of Akash Choppadandi: featured projects and experiments, each with a case study.",
};

export default function ShowroomPage() {
  return (
    <>
      <section className="hall" aria-labelledby="hall-title">
        <div className="hall__art">
          <Engraving variant="showroom" />
        </div>

        <div className="hall__in">
          <p className="mono kicker">Selected work</p>
          <h1 className="hall__title hero-title" id="hall-title">
            Showroom
          </h1>
          <p className="hall__lead">
            Six featured projects and two experiments, hung side by side with their case studies.
          </p>
          <div className="acts">
            <Link className="l-link" href="#all">
              See them all at once
            </Link>
          </div>
        </div>

        <ShowroomRail projects={projects} />
      </section>

      <section className="sec" id="all" aria-labelledby="wall-title">
        <div className="wrap-wide">
          <div className="sec-head">
            <div>
              <p className="mono kicker">The wall</p>
              <h2 className="sec-title" id="wall-title">
                Eight projects on one wall.
              </h2>
            </div>
            <p className="sec-lead">
              Open any plate for the full case study: what it does, what I built and which links are
              public.
            </p>
          </div>

          <div className="tiles">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
