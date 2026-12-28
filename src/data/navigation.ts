export type NavItem = {
  id: string;
  label: string;
  href: string;
  /** Hidden on narrow viewports to keep the bar legible. */
  optional?: boolean;
};

/** Primary site navigation, in route order. */
export const siteNavItems: NavItem[] = [
  { id: "home", label: "Home", href: "/", optional: true },
  { id: "showroom", label: "Showroom", href: "/showroom" },
  { id: "apps", label: "Apps", href: "/apps" },
  { id: "changelog", label: "Changelog", href: "/changelog", optional: true },
  { id: "develop", label: "Develop", href: "/develop", optional: true },
  { id: "contact", label: "Contact", href: "/verify" },
];
