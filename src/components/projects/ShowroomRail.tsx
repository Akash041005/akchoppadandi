"use client";

import Link from "next/link";
import type { Project } from "@/data/projects";
import { useProjectDialog } from "./ProjectsProvider";

/**
 * The numbered rail at the foot of the showroom stage. Each entry opens the
 * matching case study; the last link moves to the full app grid.
 */
export function ShowroomRail({ projects }: { projects: Project[] }) {
  const { openProject } = useProjectDialog();

  return (
    <nav className="hall__rail" aria-label="Showroom index">
      {projects.map((project, index) => (
        <button key={project.id} type="button" onClick={() => openProject(project.id)}>
          <span className="hall__rail-no">{String(index + 1).padStart(2, "0")}</span>
          {project.name}
        </button>
      ))}
      <Link href="/apps">
        <span className="hall__rail-no">→</span>
        All apps
      </Link>
    </nav>
  );
}
