import type { Metadata } from "next";
import { Engraving } from "@/components/art/Engraving";
import { CopyCommand } from "@/components/ui/CopyCommand";
import { profile } from "@/data/profile";
import { primarySocialLinks, secondarySocialLinks } from "@/data/socialLinks";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Akash Choppadandi by email, GitHub or LinkedIn, with Instagram, X and YouTube as secondary channels.",
};

function externalProps(href: string) {
  return href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {};
}

export default function ContactPage() {
  return (
    <>
      <section className="wrap-wide check" aria-labelledby="contact-title">
        <div className="check__words">
          <p className="mono kicker">Contact</p>
          <h1 className="check__title hero-title" id="contact-title">
            Contact
          </h1>
          <p className="check__lead">Three ways to reach me, with the primary channels first.</p>

          <ol className="steps">
            <li className="step">
              <h2 className="step__h">Start with email</h2>
              <p className="step__p">
                Email is the primary channel for work, project questions and follow-ups. Copy the
                address or open your mail app.
              </p>
              <CopyCommand text={profile.email} />
              <div className="acts">
                <a className="l-plaque" href={`mailto:${profile.email}`}>
                  Write to me
                </a>
              </div>
            </li>

            <li className="step">
              <h2 className="step__h">Primary channels</h2>
              <p className="step__p">
                Email, GitHub and LinkedIn are the three places to reach me about work.
              </p>
              <ul className="reach">
                {primarySocialLinks.map((link) => (
                  <li key={link.id}>
                    <a href={link.href} {...externalProps(link.href)}>
                      <span>{link.label}</span>
                      <span className="reach__handle">{link.handle}</span>
                      <span className="reach__arrow" aria-hidden="true">
                        {link.href.startsWith("http") ? "↗" : "→"}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </li>

            <li className="step">
              <h2 className="step__h">Elsewhere</h2>
              <p className="step__p">Social profiles where I post and follow along.</p>
              <ul className="reach reach--secondary">
                {secondarySocialLinks.map((link) => (
                  <li key={link.id}>
                    <a href={link.href} {...externalProps(link.href)}>
                      <span>{link.label}</span>
                      <span className="reach__handle">{link.handle}</span>
                      <span className="reach__arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          </ol>

          <p className="check__print">{profile.tagline}</p>
        </div>

        <div className="check__seal">
          <div className="plate">
            <div className="plate__inner">
              <Engraving variant="seal" />
            </div>
          </div>
        </div>
      </section>

      <section className="wrap-wide pair" aria-label="Before you write">
        <div>
          <h2 className="pair__h">What to send</h2>
          <p className="pair__p">
            Tell me what you want to build, the stack you have in mind and the timeline. Include a
            link to an existing repo or site if one exists.
          </p>
        </div>
        <div>
          <h2 className="pair__h">Where I work</h2>
          <p className="pair__p">
            Based in {profile.location}. Focus areas: {profile.focusAreas.join(", ")}.
          </p>
        </div>
      </section>
    </>
  );
}
