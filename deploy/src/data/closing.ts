import { photo } from "@/media";

/**
 * The closing invitation on the homepage, the About page, the project pages
 * and (with their own question and line) the service pages and guides: one
 * question and one line over a full-bleed photograph under the hero's dim, and
 * one translucent pill to the contact page. The inspection form lives on the
 * contact pages, the Services index and the area pages' closing section, not here.
 */
export const closingInvite = {
  heading: "Have a roofing project in mind?",
  line: "We welcome the right conversations. Reach out and tell us about your project.",
  action: { label: "Start a conversation", href: "/contact" },
  /** A finished roof the company has published. */
  still: photo("proj-brown-multigable-topdown-truck"),
};
