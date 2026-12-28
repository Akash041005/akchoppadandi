export type SocialLink = {
  id: string;
  label: string;
  handle: string;
  href: string;
  group: "primary" | "secondary";
};

/**
 * Instagram handle confirmed by the user on 2026-12-29 as `_akash0410_`.
 * The master plan stored it with asterisks around the name, which looked
 * like a lost underscore handle.
 */
export const socialLinks: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    handle: "workforak04@gmail.com",
    href: "mailto:workforak04@gmail.com",
    group: "primary",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "@Akash041005",
    href: "https://github.com/Akash041005",
    group: "primary",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Akash Choppadandi",
    href: "https://www.linkedin.com/in/akash-choppadandi-86598a348/",
    group: "primary",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@_akash0410_",
    href: "https://www.instagram.com/_akash0410_/",
    group: "secondary",
  },
  {
    id: "x",
    label: "X",
    handle: "@Akash041005",
    href: "https://x.com/Akash041005",
    group: "secondary",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@AkashChoppadandi",
    href: "https://www.youtube.com/@AkashChoppadandi",
    group: "secondary",
  },
];

export const primarySocialLinks = socialLinks.filter(
  (link) => link.group === "primary",
);
export const secondarySocialLinks = socialLinks.filter(
  (link) => link.group === "secondary",
);
