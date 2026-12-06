export type NavLink = { label: string; href: string };
export type NavItem =
  | { kind: "link"; label: string; href: string }
  | { kind: "menu"; label: string; href: string; items: NavLink[] };

/**
 * The header: the logo on the left is the home link; these four links sit on
 * the right. Services, Service areas, Financing, the phone number and the
 * inspection button were taken out of the header on the owner's request, and
 * the footer repeats these same four links. The service and area pages are
 * reached from the homepage rail and stepper, the services and service-area
 * index pages and the sitemap; on phones the fixed call bar keeps the call
 * and inspection actions on screen. `NavItem` still allows a dropdown
 * (`kind: "menu"`) if one is wanted back.
 */
export const headerNav: NavItem[] = [
  { kind: "link", label: "Home", href: "/" },
  { kind: "link", label: "Work", href: "/projects" },
  { kind: "link", label: "About", href: "/about" },
  { kind: "link", label: "Contact", href: "/contact" },
];

/** The policies in the footer's legal line. The footer's navigation is `headerNav`. */
export const footerNav = {
  legal: [
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms of use", href: "/terms" },
  ],
} satisfies Record<string, NavLink[]>;
