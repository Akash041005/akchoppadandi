"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { getProject } from "@/data/projects";
import { ProjectEmblem } from "@/components/art/ProjectEmblem";
import { CustomCursor } from "@/components/chrome/CustomCursor";

type ProjectDialogValue = {
  openProject: (id: string) => void;
};

const ProjectDialogContext = createContext<ProjectDialogValue | null>(null);

export function useProjectDialog(): ProjectDialogValue {
  const value = useContext(ProjectDialogContext);
  if (!value) {
    throw new Error("useProjectDialog must be used inside ProjectsProvider");
  }
  return value;
}

/**
 * Hosts one native <dialog> for every case study on the site. Cards, rails
 * and ledger rows ask the context to open a project by id, so no extra
 * routes are needed and the browser handles focus trapping and Escape.
 */
export function ProjectsProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const project = openId ? getProject(openId) : undefined;

  const openProject = useCallback((id: string) => {
    setOpenId(id);
  }, []);

  const close = useCallback(() => {
    setOpenId(null);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const root = document.documentElement;
    if (!dialog) return;

    if (openId) {
      if (!dialog.open) {
        if (typeof dialog.showModal === "function") {
          dialog.showModal();
        } else {
          dialog.setAttribute("open", "");
        }
      }
      root.classList.add("dialog-open");
    } else {
      if (dialog.open) dialog.close();
      root.classList.remove("dialog-open");
    }

    return () => {
      root.classList.remove("dialog-open");
    };
  }, [openId]);

  function handleBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) close();
  }

  const contextValue = useMemo(() => ({ openProject }), [openProject]);

  return (
    <ProjectDialogContext.Provider value={contextValue}>
      {children}

      {!openId && <CustomCursor />}

      <dialog
        ref={dialogRef}
        className="deck-dialog"
        aria-labelledby={project ? "case-title" : undefined}
        onClose={close}
        onClick={handleBackdrop}
      >
        {project ? (
          <div className="case">
            <ProjectEmblem art={project.art} className="case__art" />

            <div className="case__intro">
              <button type="button" className="l-plaque case__close" onClick={close}>
                Close
              </button>
              <p className="case__kind">{project.kind}</p>
              <h2 className="case__name" id="case-title">
                {project.name}
              </h2>
              <p className="case__tagline">{project.tagline}</p>
              {project.id === "findwho" && (
                <button type="button" className="l-plaque case__summary" onClick={close}>
                  Summary
                </button>
              )}
              <div className="case__meta">
                {project.flagship ? <span className="tag tag--signal">Flagship</span> : null}
                <span className="tag">{project.status}</span>
                {project.tier === "experiment" ? <span className="tag">Experiment</span> : null}
              </div>
            </div>

            <div className="case__body">
              <div>
                <div className="case__block">
                  <h3 className="case__label">Summary</h3>
                  <p className="case__text">{project.summary}</p>
                </div>
                <div className="case__block">
                  <h3 className="case__label">Problem</h3>
                  <p className="case__text">{project.problem}</p>
                </div>
                <div className="case__block">
                  <h3 className="case__label">What I built</h3>
                  <p className="case__text">{project.contribution}</p>
                </div>
                <div className="case__block">
                  <h3 className="case__label">Features</h3>
                  <ul className="case__list">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside>
                <div className="case__block">
                  <h3 className="case__label">Stack</h3>
                  <div className="case__chips">
                    {project.stack.map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="case__block">
                  <h3 className="case__label">Links</h3>
                  {project.links.length > 0 ? (
                    <div className="case__links">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          className="l-plaque"
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="case__text">
                      No public link for this project. The case study is the full record.
                    </p>
                  )}
                </div>

                <p className="case__note">{project.note}</p>
              </aside>
            </div>
          </div>
        ) : null}

        {openId && <CustomCursor />}
      </dialog>
    </ProjectDialogContext.Provider>
  );
}
