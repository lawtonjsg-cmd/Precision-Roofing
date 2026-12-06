/**
 * Google reviews quoted verbatim, newest first, from the list the owner
 * copied off the Google Business Profile on 5 December 2026. Do not edit the
 * quotes. Add new reviews only when copied exactly from Google, and leave out
 * any review Google shows truncated until the full text is in hand. The
 * profile's own rating and count live in `business.rating`.
 */

export type Review = {
  id: string;
  author: string;
  /** What the reviewer hired the company for, when they said so. */
  service?: "Roof Replacement" | "Insurance Claim" | "Roofing Project";
  quote: string;
  source: "Google";
  rating: 5;
};

export const reviews: Review[] = [
  {
    id: "cade-crow",
    author: "Cade Crow",
    quote:
      "First class business. Great people to work with who are transparent and honest. Will definitely be hiring them again if I ever have a roofing problem!",
    source: "Google",
    rating: 5,
  },
  {
    id: "theo-goodin",
    author: "Theo Goodin",
    service: "Roof Replacement",
    quote:
      "Very professional team! Great communication all along the way. Highly recommended for being professional and affordable roof replacement.",
    source: "Google",
    rating: 5,
  },
  {
    id: "saundra-brown",
    author: "Saundra Brown",
    quote: "Great service and education. Reasonable and understanding.",
    source: "Google",
    rating: 5,
  },
  {
    id: "phyllis-lewis-trosper",
    author: "Phyllis Lewis-Trosper",
    service: "Roof Replacement",
    quote:
      "This roofing company did an excellent job on replacing my roof. They were also so helpful with the insurance process. I would highly recommend them.",
    source: "Google",
    rating: 5,
  },
  {
    id: "corey-martin",
    author: "Corey Martin",
    quote:
      "Very professional service with transparency at all times. Clean up and job done with care and efficiency. Communication was terrific and the roof looks amazing, most important it passed a third party inspection for fortification. Really good experience with this project",
    source: "Google",
    rating: 5,
  },
  {
    id: "laura-ligon",
    author: "Laura Ligon",
    service: "Roofing Project",
    quote:
      "Will and Precision Roofing Alabama provided relief for a long overdue project. Excellent customer service and support. We are pleased. Laura Ligon @Fresh Oil Full Gospel Church.",
    source: "Google",
    rating: 5,
  },
  {
    id: "shane-wagoner",
    author: "Shane Wagoner",
    quote:
      "Will Thornton was a pleasure to speak with. Very professional and knowledgeable. Also like that they are a local company.",
    source: "Google",
    rating: 5,
  },
  {
    id: "andrew-dawson",
    author: "Andrew Dawson",
    service: "Insurance Claim",
    quote:
      "Enough positive things can't be said about Precision Roofing Alabama. Will is excellent with customer service and follow up. Hands on from the FREE estimate all the way to completion of the product. PRA handled everything for me as well. Even dealt with my insurance company on my behalf. 5 star service and I recommend to anyone!!",
    source: "Google",
    rating: 5,
  },
  {
    id: "george-wingfield",
    author: "George Wingfield",
    service: "Roof Replacement",
    quote: "Did a fantastic job in the heat of summer.",
    source: "Google",
    rating: 5,
  },
  {
    id: "patty-cooper-liverance",
    author: "Patty Cooper Liverance",
    service: "Roof Replacement",
    quote:
      "My roof was replaced by Precision Roofing Alabama and they did a beautiful job. The owners were clear and helpful.",
    source: "Google",
    rating: 5,
  },
  {
    id: "tommy-jointner",
    author: "Tommy Jointner",
    quote: "Cary Dean and his company Precision Roofing Alabama did an excellent job!",
    source: "Google",
    rating: 5,
  },
  {
    id: "j-r-nash",
    author: "J R Nash",
    service: "Roofing Project",
    quote:
      "Cary Dean and his crew at Precision Roofing of Alabama were fantastic!!! The roofing project was done quickly, on time, and exactly as promised.",
    source: "Google",
    rating: 5,
  },
  {
    id: "reagan-halbrook",
    author: "Reagan Halbrook",
    quote:
      "Precision roofing is a great company with professional, clear communication! I would recommend them to anyone needing a roof.",
    source: "Google",
    rating: 5,
  },
  {
    id: "laura",
    author: "Laura",
    service: "Insurance Claim",
    quote:
      "Great company to work with as they have done several homes in my neighborhood! Easy to work with and they took care of everything! Insurance covered roof! Thanks!!",
    source: "Google",
    rating: 5,
  },
  {
    id: "ann-marie-dean",
    author: "Ann Marie Dean",
    quote: "Cary and his team are excellent! Highly recommend their services!",
    source: "Google",
    rating: 5,
  },
  {
    id: "richard",
    author: "Richard",
    quote: "This is a very good company, and I highly recommend them.",
    source: "Google",
    rating: 5,
  },
  {
    id: "kate-mcgee",
    author: "Kate McGee",
    service: "Roof Replacement",
    quote:
      "We recently had our roof replaced and had a wonderful experience from start to finish. The communication throughout the entire process was excellent.",
    source: "Google",
    rating: 5,
  },
];
