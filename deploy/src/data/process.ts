/**
 * The process section: a label, a heading with nothing under it, and the
 * four steps in order. The homepage pins this section and shows one step at a
 * time; interior pages list the same steps between hairlines.
 */
export type Step = { title: string; text: string };

export const processEyebrow = "Our process";
export const processTitle = "Steps taken to get your roof replacement or repair done right.";

export const processSteps: Step[] = [
  {
    title: "Free inspection",
    text: "We look over the entire roof, not just the spot that is bothering you, and photograph every finding so you can see what we see.",
  },
  {
    title: "Written report and confirmation of how you would like to move forward",
    text: "You get a written report of what we found, photos included. Then you choose the route: a claim through your insurance if the damage calls for it, or a straightforward repair or replacement you pay for directly. Either way, the decision is yours.",
  },
  {
    title: "Written estimate or claim documentation",
    text: "Paying directly, you get an itemized estimate with every line explained before anything starts. Going through insurance, we document the damage the way adjusters expect, meet your adjuster on the roof and keep you informed at every step, while the claim stays in your hands.",
  },
  {
    title: "Precision install",
    text: "Build day. The crew tears off the old roof, checks the decking, installs to manufacturer spec, protects your landscaping and cleans up every scrap. Most homes are finished in a single day.",
  },
];
