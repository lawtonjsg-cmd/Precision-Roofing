import type { PhotoKey } from "@/media";
import type { AreaSlug } from "./service-areas";

/**
 * Project showcase data. The projects below are documented by the company
 * with manufacturer, color and location; they are the only ones with full pages.
 * Every other finished roof appears in the gallery with the company's own
 * caption and no invented specification.
 *
 * To add a build: drop the photos in src/media/photos, register them in
 * src/media/index.ts, then add an entry here. See README-CONTENT.md.
 * Privacy: no customer names, street addresses or license plates. Insurance
 * carrier names are published only when `insurance.published` is true.
 */

export type ProjectService =
  | "Roof replacement"
  | "Roof repair"
  | "Storm & hail damage"
  | "Metal roofing";

export type Project = {
  slug: string;
  title: string;
  /** Short title for cards and the hero slate. */
  shortTitle: string;
  /** Display name on the Work page, where the town sits on its own line under it. Falls back to shortTitle. */
  name?: string;
  city: string;
  county: string;
  region: AreaSlug;
  /** ISO month, e.g. "2026-09". Omit when the company has not published a date. */
  completed?: string;
  service: ProjectService;
  propertyType: "Home" | "Church" | "Commercial";
  manufacturer?: string;
  /** Product line, e.g. "Landmark". */
  shingleLine?: string;
  color?: string;
  roofType: string;
  summary: string;
  description: string[];
  heroImage: PhotoKey;
  /** Poster for the project video; defaults to heroImage when absent. */
  poster?: PhotoKey;
  /** MP4 URL (public/ path or CDN). Optional until the company supplies footage. */
  videoUrl?: string;
  gallery: PhotoKey[];
  beforeImage?: PhotoKey;
  certifications?: string[];
  /** How the work reads in spec rows, when the service plus certifications would read awkwardly. */
  work?: string;
  insurance?: { carrier: string; published: boolean };
  featured: boolean;
  /** Search title, under 60 characters. Defaults to the service and the town, e.g. "Roof Replacement in Pinson, AL | Precision Roofing". */
  metaTitle?: string;
  metaDescription: string;
};

export const projects: Project[] = [
  {
    slug: "fairhope-fortified-roof-replacement",
    title: "FORTIFIED certified roof replacement in Fairhope, AL",
    shortTitle: "FORTIFIED roof, Fairhope",
    name: "FORTIFIED roof replacement",
    city: "Fairhope",
    county: "Baldwin County",
    region: "baldwin-county",
    service: "Roof replacement",
    propertyType: "Home",
    manufacturer: "TAMKO",
    shingleLine: "Titan XT",
    color: "Desert Sand",
    roofType: "Architectural shingle, FORTIFIED Roof",
    summary:
      "A full roof replacement installed to FORTIFIED Roof standards and finished with TAMKO Titan XT architectural shingles in Desert Sand.",
    description: [
      "This two-story Fairhope home received a complete roof replacement built to earn FORTIFIED Roof certification, the IBHS standard for roofs engineered to stand up to the high winds and wind-driven rain that Baldwin County sees every hurricane season. Precision Roofing Alabama handled the project from inspection through final installation.",
      "The new roofing system was finished with TAMKO Titan XT shingles in Desert Sand, a warm, neutral color that complements the home's red brick and cream board-and-batten exterior. Titan XT is a high-wind architectural shingle, and the FORTIFIED installation adds a sealed roof deck, upgraded fastening and reinforced edges, so the protection goes well beyond a standard re-roof.",
      "For Gulf Coast homeowners, a FORTIFIED Roof is also one of the most practical upgrades available. Alabama insurers recognize it for wind mitigation discounts, which is part of why more Baldwin County families are choosing it when the time comes to replace.",
    ],
    heroImage: "proj-fairhope-fortified-tamko-desert-sand",
    gallery: ["proj-fairhope-fortified-tamko-desert-sand"],
    certifications: ["FORTIFIED Roof certified"],
    work: "FORTIFIED certified roof replacement",
    insurance: { carrier: "Alfa Insurance", published: true },
    featured: true,
    metaTitle: "Fairhope, AL FORTIFIED Roof Replacement | Precision Roofing",
    metaDescription:
      "A FORTIFIED Roof certified replacement in Fairhope, AL, finished with TAMKO Titan XT shingles in Desert Sand by Precision Roofing Alabama.",
  },
  {
    slug: "pike-road-certainteed-weathered-wood",
    title: "CertainTeed Weathered Wood roof replacement in Pike Road, AL",
    shortTitle: "Weathered Wood, Pike Road",
    name: "Weathered Wood roof replacement",
    city: "Pike Road",
    county: "Montgomery County",
    region: "montgomery",
    service: "Roof replacement",
    propertyType: "Home",
    manufacturer: "CertainTeed",
    shingleLine: "Architectural",
    color: "Weathered Wood",
    roofType: "Architectural shingle, five-dormer gable",
    summary:
      "A full roof replacement on a dormered Pike Road home, finished with CertainTeed architectural shingles in Weathered Wood and installed by a CertainTeed certified contractor.",
    description: [
      "This Pike Road home, with its long gable roofline, five front dormers and full-length covered porch, received a complete roof replacement. A dormered roof has far more valleys, sidewalls and flashing points than a simple gable, and every one of them is a place water can find its way in if the details are rushed. Our crew tore off the old roof, inspected the decking, and rebuilt the system with new underlayment and flashing at each dormer and the chimney before the first shingle went down.",
      "The homeowner chose CertainTeed architectural shingles in Weathered Wood, a soft gray-brown blend that suits the home's white siding and black shutters and sits naturally against the surrounding pasture and tree line. As a CertainTeed certified contractor, we install to the manufacturer's specification, which protects the material warranty and gives the roof the best chance of reaching its full rated life through Alabama heat, humidity and storm seasons.",
      "Pike Road is one of the fastest-growing communities in the Montgomery area, and we are glad to serve homeowners here and throughout the River Region.",
    ],
    heroImage: "proj-pike-road-certainteed-weathered-wood",
    gallery: ["proj-pike-road-certainteed-weathered-wood"],
    featured: true,
    metaDescription:
      "A CertainTeed Weathered Wood roof replacement on a five-dormer home in Pike Road, AL, installed by Precision Roofing Alabama.",
  },
  {
    slug: "opelika-church-certainteed-landmark",
    title: "New CertainTeed Landmark roof for Fresh Oil Full Gospel Church in Opelika, AL",
    shortTitle: "Church roof, Opelika",
    name: "Church roof replacement",
    city: "Opelika",
    county: "Lee County",
    region: "auburn-opelika",
    service: "Roof replacement",
    propertyType: "Church",
    manufacturer: "CertainTeed",
    shingleLine: "Landmark",
    color: "Burnt Sienna",
    roofType: "Architectural shingle, multi-section",
    summary:
      "A complete roof replacement for a local Opelika church, finished with CertainTeed Landmark architectural shingles in Burnt Sienna.",
    description: [
      "Precision Roofing Alabama is based in Opelika, so a project like this one is close to home. Fresh Oil Full Gospel Church trusted us with a complete roof replacement for its sanctuary and fellowship building, a broad, multi-section roofline that shelters a congregation every week. Our crew staged the job to keep the grounds clean and the entrances clear, tore off the old roof, inspected the decking, and installed a new roof system from the deck up.",
      "The church chose CertainTeed Landmark shingles in Burnt Sienna, a rich brown blend that warms up the building's cream exterior and deep red doors and trim. Landmark is CertainTeed's flagship architectural shingle, built in two layers for dimension and durability with strong wind and algae resistance, and we install it to manufacturer specification as a CertainTeed certified contractor so the church's investment is backed by the full material warranty.",
      "Churches, small businesses and community buildings have the same roofing needs as a home, only at a larger scale, and the same honest process applies: a free inspection, a written estimate, and a crew that treats the property with respect.",
    ],
    heroImage: "proj-opelika-church-burnt-sienna-aerial",
    gallery: [
      "proj-opelika-church-burnt-sienna-aerial",
      "proj-opelika-church-front-road",
      "proj-opelika-church-rear-aerial",
      "proj-opelika-church-front-corner-aerial",
      "proj-opelika-church-road-side-aerial",
    ],
    featured: true,
    metaTitle: "Church Roof Replacement in Opelika, AL | Precision Roofing",
    metaDescription:
      "A CertainTeed Landmark Burnt Sienna roof replacement for Fresh Oil Full Gospel Church in Opelika, AL, by Precision Roofing Alabama.",
  },
  {
    slug: "prattville-certainteed-weathered-wood",
    title: "CertainTeed Weathered Wood roof replacement in Prattville, AL",
    shortTitle: "Weathered Wood, Prattville",
    name: "Weathered Wood roof replacement",
    city: "Prattville",
    county: "Autauga County",
    region: "montgomery",
    service: "Roof replacement",
    propertyType: "Home",
    manufacturer: "CertainTeed",
    shingleLine: "Architectural",
    color: "Weathered Wood",
    roofType: "Architectural shingle; home, garage and detached building",
    summary:
      "A full roof replacement across the home, the garage and the detached building, finished with CertainTeed architectural shingles in Weathered Wood and completed through the homeowner's State Farm insurance.",
    description: [
      "This Prattville home received a complete roof replacement, and so did its garage and the detached building behind it, so every roof on the property now matches. Our crew installed CertainTeed architectural shingles in Weathered Wood, a soft gray-brown blend that sits well against the home's red siding and white trim, to the manufacturer's specification as a CertainTeed certified contractor, which keeps the material warranty intact.",
      "The project was completed through the homeowner's State Farm insurance. On insurance work our part is the documentation and the roof; the claim itself stays in the homeowner's hands, as Alabama law requires.",
      "Prattville sits just across the river from Montgomery, and we serve homeowners there and throughout Central Alabama with roof replacements, storm damage assessments and free inspections.",
    ],
    heroImage: "proj-prattville-red-home-weathered-wood-aerial",
    gallery: [
      "proj-prattville-red-home-weathered-wood-aerial",
      "proj-prattville-red-home-rear-aerial",
      "proj-prattville-red-home-topdown",
      "proj-prattville-red-home-drive-aerial",
    ],
    work: "Insurance Restoration",
    insurance: { carrier: "State Farm", published: true },
    featured: false,
    metaDescription:
      "A CertainTeed Weathered Wood roof replacement across a home, garage and detached building in Prattville, AL, completed through State Farm insurance.",
  },
  {
    slug: "fairhope-fortified-certainteed-landmark-pewter",
    title: "FORTIFIED certified CertainTeed Landmark Pewter roof replacement in Fairhope, AL",
    shortTitle: "Landmark Pewter, Fairhope",
    name: "FORTIFIED roof replacement",
    city: "Fairhope",
    county: "Baldwin County",
    region: "baldwin-county",
    service: "Roof replacement",
    propertyType: "Home",
    manufacturer: "CertainTeed",
    shingleLine: "Landmark",
    color: "Pewter",
    roofType: "Architectural shingle, FORTIFIED Roof",
    summary:
      "Eight months of persistence paid off: a FORTIFIED certified roof replacement finished with CertainTeed Landmark shingles in Pewter, completed through the homeowner's State Farm insurance and coordinated with the city to meet local code.",
    description: [
      "Eight months of persistence paid off in Fairhope. This roof wasn't a simple approval: the homeowner's State Farm claim took eight months to come through, and we stayed with the homeowner from start to finish. Along the way we coordinated with city employees to make sure every part of the project met local code requirements, and in the end delivered a FORTIFIED certified roof, the IBHS standard for roofs built to stand up to the high winds and wind-driven rain Baldwin County sees every hurricane season.",
      "The home was finished with CertainTeed Landmark shingles in Pewter, a cool mid-gray that gives the roof a clean look, installed to FORTIFIED standards: a sealed roof deck, upgraded fastening and reinforced edges, so the roofing system is built to a higher standard than a conventional re-roof. As a CertainTeed certified contractor we install Landmark to the manufacturer's specification, which keeps the material warranty intact.",
      "On insurance work our part is the documentation and the roof; the claim itself stays in the homeowner's hands, as Alabama law requires. We're glad we got this one across the finish line, and grateful to the homeowner for trusting us to see the process through. We serve Fairhope and the rest of Baldwin County with roof replacements, FORTIFIED installations, storm damage assessments and free inspections.",
    ],
    heroImage: "proj-fairhope-landmark-pewter-fortified-topdown",
    gallery: [
      "proj-fairhope-landmark-pewter-fortified-topdown",
      "proj-fairhope-pewter-front-aerial",
      "proj-fairhope-pewter-topdown-walk",
      "proj-fairhope-pewter-topdown-trees",
      "proj-fairhope-pewter-before-after",
    ],
    certifications: ["FORTIFIED Roof certified"],
    work: "Insurance Restoration",
    insurance: { carrier: "State Farm", published: true },
    featured: false,
    metaTitle: "Fairhope FORTIFIED Roof, Landmark Pewter | Precision Roofing",
    metaDescription:
      "A FORTIFIED certified roof replacement in Fairhope, AL, with CertainTeed Landmark Pewter shingles, completed through State Farm after an eight-month claim.",
  },
  {
    slug: "montgomery-certainteed-landmark-charcoal-black",
    title: "CertainTeed Landmark Charcoal Black roof replacement in Montgomery, AL",
    shortTitle: "Charcoal Black, Montgomery",
    name: "Charcoal Black roof replacement",
    city: "Montgomery",
    county: "Montgomery County",
    region: "montgomery",
    service: "Roof replacement",
    propertyType: "Home",
    manufacturer: "CertainTeed",
    shingleLine: "Landmark",
    color: "Charcoal Black",
    roofType: "Architectural shingle",
    summary:
      "A sharp new look in Montgomery: a full roof replacement finished with CertainTeed Landmark shingles in Charcoal Black and completed through the homeowner's Allstate insurance.",
    description: [
      "A sharp new look in Montgomery. This roof was finished with CertainTeed Landmark shingles in Charcoal Black, giving the home a bold, clean look while adding dependable protection for years to come. As a CertainTeed certified contractor we install Landmark to the manufacturer's specification, which keeps the material warranty intact.",
      "The project was completed through the homeowner's Allstate insurance. On insurance work our part is the documentation and the roof; the claim itself stays in the homeowner's hands, as Alabama law requires. We're proud to have helped another Montgomery homeowner get their roof taken care of the right way.",
      "If you think your roof may have storm damage, or it's simply time for a replacement, we serve Montgomery and the River Region with free inspections, storm damage assessments and roof replacements.",
    ],
    heroImage: "proj-montgomery-landmark-charcoal-black-topdown",
    gallery: [
      "proj-montgomery-landmark-charcoal-black-topdown",
      "proj-montgomery-charcoal-front-aerial",
      "proj-montgomery-charcoal-topdown-rear",
      "proj-montgomery-charcoal-front-corner-aerial",
    ],
    work: "Insurance Restoration",
    insurance: { carrier: "Allstate", published: true },
    featured: false,
    metaDescription:
      "A CertainTeed Landmark Charcoal Black roof replacement in Montgomery, AL, completed through Allstate insurance by Precision Roofing Alabama.",
  },
  {
    slug: "chelsea-certainteed-weathered-wood",
    title: "CertainTeed Weathered Wood roof replacement in Chelsea, AL",
    shortTitle: "Weathered Wood, Chelsea",
    name: "Weathered Wood roof replacement",
    city: "Chelsea",
    county: "Shelby County",
    region: "birmingham",
    service: "Roof replacement",
    propertyType: "Home",
    manufacturer: "CertainTeed",
    shingleLine: "Architectural",
    color: "Weathered Wood",
    roofType: "Architectural shingle",
    summary:
      "Fresh look in Chelsea with a roof built for the long haul: a full replacement finished with CertainTeed architectural shingles in Weathered Wood and completed through the homeowner's Auto-Owners insurance.",
    description: [
      "Fresh look in Chelsea with a roof built for the long haul. After the homeowner's claim was approved through Auto-Owners Insurance, our team got to work replacing this roof with CertainTeed architectural shingles in Weathered Wood. The new color gives the home a sharp, natural look that suits its tan siding and white porch, while adding the protection it needs moving forward.",
      "As a CertainTeed certified contractor we install to the manufacturer's specification, which keeps the material warranty intact. On insurance work our part is the documentation and the roof; the claim itself stays in the homeowner's hands, as Alabama law requires.",
      "Chelsea sits in Shelby County on the south side of the Birmingham area, and we serve homeowners there with free inspections, storm damage assessments and roof replacements.",
    ],
    heroImage: "proj-chelsea-weathered-wood-porch-aerial",
    gallery: [
      "proj-chelsea-weathered-wood-porch-aerial",
      "proj-chelsea-weathered-wood-side-aerial",
      "proj-chelsea-weathered-wood-topdown-front",
      "proj-chelsea-weathered-wood-topdown-rear",
    ],
    work: "Insurance Restoration",
    insurance: { carrier: "Auto-Owners Insurance", published: true },
    featured: false,
    metaDescription:
      "A CertainTeed Weathered Wood roof replacement in Chelsea, AL, completed through Auto-Owners insurance by Precision Roofing Alabama.",
  },
  {
    slug: "pinson-certainteed-landmark-weathered-wood",
    title: "CertainTeed Landmark Weathered Wood roof replacement in Pinson, AL",
    shortTitle: "Weathered Wood, Pinson",
    name: "Weathered Wood roof replacement",
    city: "Pinson",
    county: "Jefferson County",
    region: "birmingham",
    service: "Roof replacement",
    propertyType: "Home",
    manufacturer: "CertainTeed",
    shingleLine: "Landmark",
    color: "Weathered Wood",
    roofType: "Architectural shingle",
    summary:
      "A full roof replacement in Pinson finished with CertainTeed Landmark shingles in Weathered Wood, a soft gray-brown blend that suits the home's red brick and tan shake gables.",
    description: [
      "This Pinson home received a complete roof replacement finished with CertainTeed Landmark shingles in Weathered Wood. The soft gray-brown blend sits well against the home's red brick and tan shake gables, and Landmark is CertainTeed's dual-layer architectural shingle, a dependable choice for the heat, wind and hail that Jefferson County sees every year.",
      "As a CertainTeed certified contractor we install Landmark to the manufacturer's specification, which keeps the material warranty intact.",
      "Pinson sits on the northeast side of the Birmingham area, and we serve homeowners there with free inspections, storm damage assessments and roof replacements.",
    ],
    heroImage: "proj-pinson-landmark-weathered-wood-brick-aerial",
    gallery: [
      "proj-pinson-landmark-weathered-wood-brick-aerial",
      "proj-pinson-brick-home-front-aerial",
      "proj-pinson-brick-home-topdown",
      "proj-pinson-brick-home-rear-aerial",
      "proj-pinson-brick-home-side-aerial",
    ],
    featured: false,
    metaDescription:
      "A CertainTeed Landmark Weathered Wood roof replacement on a brick home in Pinson, AL, by Precision Roofing Alabama.",
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
/** Documented projects in one metro, in the order listed above. The metro pages and the project pages link them. */
export const projectsInRegion = (region: AreaSlug) => projects.filter((p) => p.region === region);
export const featuredProjects = projects.filter((p) => p.featured);

/** The one project shown on the homepage: the Fairhope FORTIFIED roof the hero opens on. Change the slug to feature another documented project. */
export const homepageProject = projects.find((p) => p.slug === "fairhope-fortified-roof-replacement") ?? projects[0];

/**
 * Finished roofs without a published specification. They appear in the gallery
 * with the company's own caption only. `region` is set only where the company
 * named the place.
 */
export type GalleryItem = { image: PhotoKey; region?: AreaSlug; service: ProjectService };

export const gallery: GalleryItem[] = [
  { image: "proj-big-gray-topdown", service: "Roof replacement" },
  { image: "proj-weathered-wood-topdown-deck", service: "Roof replacement" },
  { image: "proj-brick-twostory-aerial", service: "Roof replacement" },
  { image: "proj-brick-pool", service: "Roof replacement" },
  { image: "proj-brick-ranch-charcoal-aerial", service: "Roof replacement" },
  { image: "proj-charcoal-newbuild-aerial", service: "Roof replacement" },
  { image: "proj-white-cottage-gray-aerial", service: "Roof replacement" },
  { image: "proj-twostory-brick-driftwood-aerial", service: "Roof replacement" },
  { image: "proj-brick-ranch-gray", service: "Roof replacement" },
  { image: "gal8", region: "montgomery", service: "Roof replacement" },
  { image: "proj-big-topdown-truck", service: "Roof replacement" },
  { image: "proj-big-brick-twostory", service: "Roof replacement" },
  { image: "proj-dormer-ranch-aerial", service: "Roof replacement" },
  { image: "proj-brick-gable-gray-aerial", service: "Roof replacement" },
  { image: "proj-gray-topdown-1", service: "Roof replacement" },
  { image: "proj-gray-topdown-2", service: "Roof replacement" },
  { image: "proj-gray-hip-metal-breezeway-topdown", service: "Metal roofing" },
  { image: "proj-gray-ranch-aerial", service: "Roof replacement" },
  { image: "proj-brick-ranch-tan-aerial", service: "Roof replacement" },
  { image: "proj-brown-brick-front", service: "Roof replacement" },
  { image: "proj-gray-topdown-boat", service: "Roof replacement" },
  { image: "svc-insurance-photo2", service: "Storm & hail damage" },
  { image: "proj-big-hiproof-crew", service: "Roof replacement" },
  { image: "proj-crew-tearoff-aerial", service: "Roof replacement" },
  { image: "gal7", service: "Roof replacement" },
];
