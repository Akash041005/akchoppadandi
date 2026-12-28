import type { Metadata } from "next";
import Link from "next/link";
import { Engraving } from "@/components/art/Engraving";
import { LedgerList } from "@/components/projects/LedgerList";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Experience and project ledger for Akash Choppadandi: Calip.io, Sri Amulya Technologies and eight projects.",
};

const workingNotes = [
  {
    no: "01",
    title: "Full-stack web",
    body: "Next.js, React and Node.js, with AWS, Azure, Docker and Kubernetes when the deployment needs them.",
  },
  {
    no: "02",
    title: "Applied AI",
    body: "NeuronixLearn runs on Gemini and Groq. FarmPhilo AI pairs a crop scanner with a multilingual voice assistant. AirSteer and HandPilot use computer vision to read hand gestures.",
  },
  {
    no: "03",
    title: "Desktop and hardware",
    body: "ESC Code is a Windows desktop app, and HandPilot is built with Electron. AirSteer linked a PC to a Raspberry Pi car over HC-05 Bluetooth.",
  },
];

export default function ChangelogPage() {
  return (
    <>
      <section className="ahead" aria-labelledby="log-title">
        <div className="ahead__art">
          <Engraving variant="changelog" />
        </div>

        <div className="ahead__in">
          <p className="mono kicker">Track record</p>
          <h1 className="ahead__title hero-title" id="log-title">
            Changelog
          </h1>
          <p className="ahead__lead">
            Two developer roles, plus the project ledger that runs alongside them.
          </p>
          <div className="acts ahead__acts">
            <a className="l-plaque" href={`mailto:${profile.email}`}>
              Get in touch
            </a>
            <Link className="l-link" href="/apps">
              See the apps
            </Link>
          </div>
        </div>
      </section>

      <div className="wrap-wide tracks" aria-label="Work experience">
        {experience.map((entry) => (
          <article className="track" key={entry.id}>
            <h2 className="track__co">{entry.company}</h2>
            <p className="track__role">{entry.role}</p>
            <p className="track__p">{entry.summary}</p>
            <ul className="track__list">
              {entry.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="track__stack">{entry.stack.join(" · ")}</p>
          </article>
        ))}
      </div>

      <section className="sec" aria-labelledby="ledger-title">
        <div className="wrap-wide">
          <div className="sec-head">
            <div>
              <p className="mono kicker">Project ledger</p>
              <h2 className="sec-title" id="ledger-title">
                Everything in the index.
              </h2>
            </div>
            <Link className="l-link" href="/apps">
              Open the app grid
            </Link>
          </div>

          <LedgerList projects={projects} />
        </div>
      </section>

      <section className="sec" aria-labelledby="notes-title">
        <div className="wrap-wide">
          <div className="sec-head">
            <div>
              <p className="mono kicker">Practice</p>
              <h2 className="sec-title" id="notes-title">
                How the work gets made.
              </h2>
            </div>
          </div>

          <ol className="digits">
            {workingNotes.map((note) => (
              <li key={note.no}>
                <span className="digit">{note.no}</span>
                <h3 className="dig-h">{note.title}</h3>
                <p className="dig-p">{note.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
