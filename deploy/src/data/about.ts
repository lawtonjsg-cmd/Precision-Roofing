import { business } from "./business";
import { owners, photo } from "@/media";

/**
 * The About page, top to bottom: the hero line, the aerial under it, the text columns, the values
 * (read one at a time on the homepage's pinned stepper), the two owners and
 * the credentials. Every fact here is already published by the company; see
 * PRODUCT.md before adding a number, a year or a claim.
 */

export const aboutHero = {
  /** Two lines on wide screens, one sentence on phones. */
  title: ["A roofing company", "based in Opelika, Alabama"],
  /** The branded aerial under the headline ("ABOUT PAGE.png" from the owner, December 2026). */
  still: photo("about-aerial-logo-gray-roof"),
};

export type AboutColumn = { heading: string; paragraphs: string[] };

/** The two columns under the photograph. */
export const aboutColumns: [AboutColumn, AboutColumn] = [
  {
    heading: "Who we are",
    paragraphs: [
      `${business.legalName} is a locally owned and operated roofing company based in Opelika and licensed to work across the entire State of Alabama. Co-owners ${business.owners[0].name} and ${business.owners[1].name} run every job themselves, from the first free inspection to the final walkthrough.`,
      "We replace and repair roofs for homeowners, churches and small businesses: architectural shingle systems, metal roofing, leak repair and storm damage restoration, installed to the manufacturer's specification by our own crews.",
    ],
  },
  {
    heading: "How we work",
    paragraphs: [
      "Every job begins with a free, no-pressure inspection. We photograph what we find, explain it in plain English, and tell you honestly whether the roof needs a repair, a replacement, or nothing yet.",
      "The estimate is itemized with a clear scope of work and no hidden fees. The crew shows up when we said they would, the job site is left clean, and we do not leave until the final walkthrough meets our standard and yours.",
    ],
  },
];

/** The two columns after the credentials. */
export const aboutColumnsMore: [AboutColumn, AboutColumn] = [
  {
    heading: "After a storm",
    paragraphs: [
      "Hail and wind damage is where a roofer's honesty matters most. We document everything we find, with photographs, and meet your adjuster on the roof so the claim is decided on complete evidence rather than a quick look from the driveway.",
      "The claim stays in your hands. Alabama law does not allow a contractor to negotiate an insurance claim on a homeowner's behalf, and we do not. Our part is complete documentation and work done right.",
    ],
  },
  {
    heading: "What we install",
    paragraphs: [
      "We are a CertainTeed certified contractor and install CertainTeed architectural shingle systems to the manufacturer's specification, which keeps your material warranty intact.",
      "We also install standing seam metal roofing and, where it fits the home, high-wind systems such as the TAMKO Titan XT FORTIFIED roof we completed in Fairhope.",
    ],
  },
];

export const aboutValues = [
  { lead: "Honest communication", text: "No surprises and no hidden costs. Clear estimates, detailed scopes of work, and you are kept informed from start to finish." },
  { lead: "Free, no-pressure inspections", text: "Complimentary roof inspections with honest findings and clear photos, so you know exactly what your roof needs and what it does not." },
  { lead: "Financing options", text: "Payment plans for a range of budgets so a needed roof can fit your finances. Ask about current plans and terms during your free estimate." },
  { lead: "Your home, treated like our own", text: "Clean job sites, respectful crews, protected landscaping, and attention to the details you would never see from the street." },
];

export const aboutOwners = [
  {
    photo: owners.cary,
    name: business.owners[0].name,
    role: business.owners[0].role,
    paragraphs: [
      "Every roof starts with a conversation, and for most of our customers that conversation starts with Cary. He is the one who shows up for the free inspection, explains the process in plain English, and stays with the job through the final walkthrough.",
      "Homeowners keep using the same words for him in their reviews: helpful, down to earth, easy to talk to. He is just as comfortable on a roof as he is walking an insurance adjuster across one, which is how the company built its reputation for storm damage work without the runaround.",
    ],
  },
  {
    photo: owners.will,
    name: business.owners[1].name,
    role: business.owners[1].role,
    paragraphs: [
      "Every successful company needs two things: a head for business and a real foundation of experience in the trade. Will is where those two meet. He brings over seven years of hands-on construction experience, and there is not a job on a roof he has not done himself before asking a crew to do it.",
      "Being his own boss lets him build a business that goes above and beyond for its clients, its employees and its community. In practice that means crews that show up when they said they would, details that do not get skipped, and a homeowner who gets a straight answer even when the answer is that the roof can wait.",
    ],
  },
];

export const aboutCredentials = {
  heading: "Licensed, insured and CertainTeed certified",
  paragraphs: [
    `We hold ${business.license.label} ${business.license.number}, which lets a company based in ${business.address.locality} work anywhere in ${business.address.regionLong}, and we carry liability and workers' compensation coverage, so the people on your roof and the property under it are covered while we work. Ask any roofer for proof of both before work begins. We bring ours to the inspection.`,
    "We are a CertainTeed certified contractor and install CertainTeed shingle systems to the manufacturer's specification, which keeps your material warranty intact. The same standard applies to the metal and high-wind systems we install: the manufacturer's method, our own crews, and a final walkthrough before we call the job done.",
  ],
};
