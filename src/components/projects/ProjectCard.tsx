"use client";

import type { Project } from "@/data/projects";
import { ProjectEmblem } from "@/components/art/ProjectEmblem";
import { useProjectDialog } from "./ProjectsProvider";

/**
 * A project tile. The whole tile is one button that opens the case-study
 * dialog, so the heading and description stay readable on the page.
 */
export function ProjectCard({ project }: { project: Project }) {
  const { openProject } = useProjectDialog();

  return (
    <article className="tile">
      <ProjectEmblem art={project.art} className="tile__art" />
      <p className="tile__kind">{project.kind}</p>
      <h3 className="tile__name">{project.name}</h3>
      <p className="tile__desc">{project.tagline}</p>
      <div className="tile__foot">
        <span className="tile__state" data-tone={project.statusTone}>
          {project.status}
        </span>
        <span className="tile__open" aria-hidden="true">
          Case study →
        </span>
      </div>
      <button
        type="button"
        className="card-hit"
        onClick={() => openProject(project.id)}
        aria-label={`Open ${project.name} case study`}
      />
    </article>
  );
}
