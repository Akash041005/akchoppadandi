"use client";

import { useId, useState } from "react";
import { skillCategories } from "@/data/skills";

/**
 * Category picker for the Develop page. The first category renders on the
 * server; the full index below the board lists every item without JS.
 */
export function SkillExplorer() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const panelId = useId();
  const active = skillCategories.find((category) => category.id === activeId) ?? skillCategories[0];
  const total = String(skillCategories.length).padStart(2, "0");

  return (
    <div className="skills-board">
      <div className="skills-tabs" role="group" aria-label="Skill categories">
        {skillCategories.map((category) => {
          const selected = category.id === active.id;
          return (
            <button
              key={category.id}
              type="button"
              className="skills-tab"
              aria-pressed={selected}
              aria-controls={panelId}
              onClick={() => setActiveId(category.id)}
            >
              <span>{category.label}</span>
              <span className="skills-tab__code">{category.code}</span>
            </button>
          );
        })}
      </div>

      <div
        className="skills-panel"
        id={panelId}
        role="region"
        aria-live="polite"
        aria-label={`${active.label} skills`}
      >
        <p className="skills-panel__code">{active.code}</p>
        <h3 className="skills-panel__title">{active.label}</h3>
        <p className="skills-panel__summary">{active.summary}</p>
        <ul className="skills-panel__chips">
          {active.skills.map((skill) => (
            <li className="chip" key={skill}>
              {skill}
            </li>
          ))}
        </ul>
        <p className="skills-panel__foot">
          {active.skills.length} {active.skills.length === 1 ? "item" : "items"} · {active.code} of{" "}
          {`SYS-${total}`}
        </p>
      </div>
    </div>
  );
}
