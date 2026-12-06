/**
 * The five metro areas the company works in most, plus the towns it lists for each.
 * Town lists and local notes come from the company's current service-area pages.
 * The company serves the entire State of Alabama; these are the hubs, not a boundary.
 */

import type { PhotoKey } from "@/media";

export type AreaSlug = "montgomery" | "birmingham" | "huntsville" | "auburn-opelika" | "baldwin-county";

export type ServiceArea = {
  slug: AreaSlug;
  href: `/${AreaSlug}`;
  /** Short name used in navigation and on the map. */
  name: string;
  /** Region label, e.g. "River Region". */
  region: string;
  counties: string[];
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** Two short paragraphs written for this metro. */
  intro: [string, string];
  /** What we check most here: one sentence for the homepage map. */
  note: string;
  towns: string[];
  /** Key into the media index. The photo is the company's own work; it is not claimed to be in this metro unless the alt text says so. */
  image: PhotoKey;
  /** Slate caption under the opening photo. Only published facts. */
  caption: string;
  /** True for the metro the company is based in. */
  home?: boolean;
  /** How the map and the homepage name this area when it differs from `name`. */
  mapName?: string;
};

export const serviceAreas: ServiceArea[] = [
  {
    slug: "montgomery",
    href: "/montgomery",
    name: "Montgomery",
    region: "River Region",
    counties: ["Montgomery", "Autauga", "Elmore"],
    h1: "Roofing contractor in Montgomery, AL",
    metaTitle: "Roofing Contractor in Montgomery, AL | Precision Roofing",
    metaDescription:
      "Licensed, insured roofing contractor for Montgomery and the River Region. Roof replacement, repair and storm damage claims. Free inspections: (334) 318-7255.",
    intro: [
      "Montgomery homeowners get a crew that knows these neighborhoods, these homes and these storms. When a spring hail line rolls through Pike Road or a summer thunderstorm strips shingles in Millbrook, you want a roofer who knows the difference between cosmetic wear and real damage. That is what the free inspection is for.",
      "Montgomery roofs face a tough combination: long stretches of heat and humidity that age asphalt shingles early, plus the severe spring storms and hail that track through Central Alabama every year. We inspect for both, document everything with photos, and give you an honest recommendation.",
    ],
    note: "From Cloverdale's older homes to the new builds in Pike Road, we know the River Region's heat and its spring hail lines.",
    towns: ["Montgomery", "Prattville", "Wetumpka", "Millbrook", "Pike Road", "Elmore"],
    image: "city-montgomery",
    caption: "A completed shingle roof replacement by Precision Roofing Alabama.",
  },
  {
    slug: "birmingham",
    href: "/birmingham",
    name: "Birmingham",
    region: "Birmingham Metro",
    counties: ["Jefferson", "Shelby"],
    h1: "Roofing contractor in Birmingham, AL",
    metaTitle: "Roofing Contractor in Birmingham, AL | Precision Roofing",
    metaDescription:
      "Roof replacement, repairs and hail and wind claims across Birmingham, Hoover, Vestavia Hills, Mountain Brook and Homewood. Free inspections: (334) 318-7255.",
    intro: [
      "Birmingham sits in the heart of Dixie Alley, one of the most active severe-weather corridors in the country. Hail, straight-line winds and tornado-spawning storms hit Jefferson and Shelby County hard, and the damage is rarely something you can spot from the driveway.",
      "We give Birmingham homeowners a free, no-pressure inspection with photo documentation of every finding, so you know whether you are looking at a repair, a full replacement or a legitimate insurance claim. Over-the-mountain neighborhoods also bring heavy tree cover: impact damage, clogged valleys and shaded slopes are things we check every time.",
    ],
    note: "Hail and straight-line wind damage here is rarely visible from the driveway, so we document every finding with photos.",
    towns: [
      "Birmingham",
      "Hoover",
      "Vestavia Hills",
      "Mountain Brook",
      "Homewood",
      "Trussville",
      "Chelsea",
      "Pelham",
      "Alabaster",
      "Gardendale",
      "Helena",
      "Leeds",
      "Pinson",
    ],
    image: "city-birmingham",
    caption: "A finished roof replacement among mature trees, Alabama.",
  },
  {
    slug: "huntsville",
    href: "/huntsville",
    name: "Huntsville",
    region: "North Alabama",
    counties: ["Madison", "Limestone", "Morgan"],
    h1: "Roofing contractor in Huntsville, AL",
    metaTitle: "Roofing Contractor in Huntsville, AL | Precision Roofing",
    metaDescription:
      "Licensed, insured roofing contractor in Huntsville and Madison. Roof replacement, repair and hail or wind claims across North Alabama. Free inspections.",
    intro: [
      "Huntsville is growing fast, and roofs here range from mid-century homes in Five Points and Blossomwood to brand-new builds across Madison and Harvest. Each one needs a different eye, and we bring one that is not trying to sell every homeowner the same job.",
      "North Alabama gets its share of hail and high straight-line winds through the spring severe-weather season. Wind damage is especially easy to miss: creased shingles look fine from the ground but have already lost their seal, and the leak shows up months later. Our inspection catches it and documents it properly.",
    ],
    note: "Mid-century homes in Five Points and new builds across Madison need different eyes. Wind-creased shingles are what we catch most here.",
    towns: [
      "Huntsville",
      "Madison",
      "Decatur",
      "Athens",
      "Harvest",
      "Meridianville",
      "New Market",
      "Owens Cross Roads",
      "Hazel Green",
      "Gurley",
      "Triana",
      "Toney",
    ],
    image: "proj-charcoal-newbuild-aerial",
    caption: "Charcoal architectural shingles on a new-construction home, Alabama.",
  },
  {
    slug: "auburn-opelika",
    href: "/auburn-opelika",
    name: "Auburn and Opelika",
    region: "Lee County",
    counties: ["Lee", "Russell", "Chambers", "Macon"],
    h1: "Roofing contractor in Auburn and Opelika, AL",
    metaTitle: "Roofing Contractor in Auburn and Opelika, AL | Precision Roofing",
    metaDescription:
      "Opelika-based, licensed and insured roofer for Auburn, Opelika and Lee County. Roof replacement, repair and storm claims. Free inspections: (334) 318-7255.",
    intro: [
      "Precision Roofing Alabama is based in Opelika, so Lee County is home. We serve Auburn, Opelika and the surrounding communities with the same crew and the same standard we bring everywhere else in the state: no subcontracted strangers, no vanishing act after the deposit.",
      "Lee County roofs deal with long humid summers that drive algae streaking and decking moisture, plus the hail and wind events that track through east Alabama each spring. We inspect the full system, shingles, flashing, valleys, boots and ventilation, because roofs that fail early usually fail at a detail, not in the field.",
    ],
    note: "Our home base. Long humid summers drive algae streaking and decking moisture across Lee County, so we inspect the whole system.",
    towns: [
      "Auburn",
      "Opelika",
      "Phenix City",
      "Smiths Station",
      "Salem",
      "Notasulga",
      "Waverly",
      "Beauregard",
      "Loachapoka",
      "Valley",
      "Lanett",
      "Tuskegee",
    ],
    image: "proj-church-brown-topdown",
    caption: "CertainTeed Landmark, Burnt Sienna, on Fresh Oil Full Gospel Church, Opelika.",
    home: true,
    mapName: "Lee County",
  },
  {
    slug: "baldwin-county",
    href: "/baldwin-county",
    name: "Baldwin County",
    region: "Gulf Coast",
    counties: ["Baldwin"],
    h1: "Roofing contractor in Baldwin County, AL",
    metaTitle: "Roofing Contractor in Baldwin County, AL | Precision Roofing",
    metaDescription:
      "Hurricane-ready roof replacement, repairs and storm claims in Daphne, Fairhope, Foley, Spanish Fort and Gulf Shores. FORTIFIED installs. Free inspections.",
    intro: [
      "Roofing on the Gulf Coast is its own discipline. Baldwin County homes face hurricane-force wind uplift, wind-driven rain and constant salt air, conditions that find every shortcut a cheap installer took, usually at the worst possible moment.",
      "We install for those conditions: correct nailing patterns and fastener counts, sealed edges and starter strips, upgraded underlayment, and high-wind shingle systems. We have completed a FORTIFIED Roof certified replacement in Fairhope, and when a named storm comes through we are the crew that shows up after and documents your roof for the adjuster.",
    ],
    note: "Hurricane wind uplift and salt air find every shortcut, so we install high-wind systems built for the coast, including FORTIFIED.",
    towns: [
      "Daphne",
      "Fairhope",
      "Foley",
      "Spanish Fort",
      "Gulf Shores",
      "Orange Beach",
      "Robertsdale",
      "Bay Minette",
      "Loxley",
      "Silverhill",
      "Summerdale",
      "Elberta",
    ],
    image: "proj-fairhope-fortified-tamko-desert-sand",
    caption: "FORTIFIED roof replacement in Fairhope. TAMKO Titan XT, Desert Sand.",
  },
];

export const areaBySlug = (slug: string) => serviceAreas.find((a) => a.slug === slug);
