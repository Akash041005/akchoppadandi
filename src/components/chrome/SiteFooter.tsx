import Link from "next/link";
import { FooterLens } from "@/components/chrome/FooterLens";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/socialLinks";
import { siteNavItems } from "@/data/navigation";

const footerPages = siteNavItems.map(({ id, label, href }) => ({ id, label, href }));
const footLinks = socialLinks;
const featured = projects.filter((project) => project.tier === "featured");
const experiments = projects.filter((project) => project.tier === "experiment");

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="foot" id="index">
      <div className="wrap-wide foot-in">
        <div className="foot-lead">
          <p className="foot-motto">
            <span>Akash</span>
            <span>Choppadandi</span>
          </p>
          <p className="foot-tagline">{profile.tagline}</p>
          <p className="foot-makers">
            <strong>{profile.name}</strong> is a {profile.title} based in {profile.location}. I build
            full-stack software, AI products, desktop apps and hardware projects.
          </p>
        </div>

        <nav className="foot-nav" aria-label="Footer">
          <div>
            <h2 className="foot-group">Index</h2>
            <ul>
              {footerPages.map((item) => (
                <li key={item.id}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="foot-group">Work</h2>
            <ul>
              {featured.map((project) => (
                <li key={project.id}>
                  <Link href="/apps">{project.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="foot-group">Experiments</h2>
            <ul>
              {experiments.map((project) => (
                <li key={project.id}>
                  <Link href="/apps">{project.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="foot-group">Elsewhere</h2>
            <ul>
              {footLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer noopener" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <FooterLens />

      <div className="wrap-wide foot-end">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
        <p className="foot-end__links">
          <a href={`mailto:${profile.email}`}>Email</a>
          <span aria-hidden="true">·</span>
          <a href="https://github.com/Akash041005" target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="https://www.linkedin.com/in/akash-choppadandi-86598a348/"
            target="_blank"
            rel="noreferrer noopener"
          >
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <span>Drawn and built in code</span>
        </p>
      </div>
    </footer>
  );
}
