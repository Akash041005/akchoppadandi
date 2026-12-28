"use client";

import type { Project } from "@/data/projects";
import { useProjectDialog } from "./ProjectsProvider";

/**
 * Numbered project ledger used on the changelog page. Each row opens the
 * same case-study dialog as the project cards.
 */
export function LedgerList({ projects }: { projects: Project[] }) {
  const { openProject } = useProjectDialog();

  return (
    <ol className="names">
      {projects.map((project, index) => (
        <li key={project.id}>
          <button type="button" className="names__row" onClick={() => openProject(project.id)}>
            <span className="names__no">{String(index + 1).padStart(2, "0")}</span>
            <span className="names__name">{project.name}</span>
            <span className="names__state">{project.status}</span>
            <span className="names__desc">{project.tagline}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}
