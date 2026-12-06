/**
 * Media index. Every file here is the company's own photography, taken from the
 * current precisionroofingalabama.com site (see ASSET-REQUIREMENTS.md for
 * provenance and what to replace). Static imports give Next.js the intrinsic
 * size and a blur placeholder. Alt text describes the picture; it never claims
 * a location the company has not published.
 */
import type { StaticImageData } from "next/image";

import projBigBrickTwostory from "./photos/proj-big-brick-twostory.jpg";
import projBigGrayTopdown from "./photos/proj-big-gray-topdown.jpg";
import projBigHiproofCrew from "./photos/proj-big-hiproof-crew.jpg";
import projBigTopdownTruck from "./photos/proj-big-topdown-truck.jpg";
import projBrickGableGrayAerial from "./photos/proj-brick-gable-gray-aerial.jpg";
import projBrickPool from "./photos/proj-brick-pool.jpg";
import projBrickRanchCharcoalAerial from "./photos/proj-brick-ranch-charcoal-aerial.jpg";
import projBrickRanchGray from "./photos/proj-brick-ranch-gray.jpg";
import projBrickRanchTanAerial from "./photos/proj-brick-ranch-tan-aerial.jpg";
import projBrickTwostoryAerial from "./photos/proj-brick-twostory-aerial.jpg";
import projBrownBrickFront from "./photos/proj-brown-brick-front.jpg";
import projCharcoalNewbuildAerial from "./photos/proj-charcoal-newbuild-aerial.jpg";
import projChurchBrownTopdown from "./photos/proj-church-brown-topdown.jpg";
import projChurchFront from "./photos/proj-church-front.jpg";
import projCrewTearoffAerial from "./photos/proj-crew-tearoff-aerial.jpg";
import projDormerRanchAerial from "./photos/proj-dormer-ranch-aerial.jpg";
import projFairhope from "./photos/proj-fairhope-fortified-tamko-desert-sand.jpg";
import projGrayRanchAerial from "./photos/proj-gray-ranch-aerial.jpg";
import projGrayRearPatio from "./photos/proj-gray-rear-patio.jpg";
import projGrayTopdown1 from "./photos/proj-gray-topdown-1.jpg";
import projGrayTopdown2 from "./photos/proj-gray-topdown-2.jpg";
import projGrayTopdownBoat from "./photos/proj-gray-topdown-boat.jpg";
import projHipMetalPorch from "./photos/proj-hip-metal-porch-topdown.jpg";
import projGrayHipMetalBreezeway from "./photos/proj-gray-hip-metal-breezeway-topdown.jpg";
import projBrownMultigableTruck from "./photos/proj-brown-multigable-topdown-truck.jpg";
import aboutAerialLogo from "./photos/about-aerial-logo-gray-roof.jpg";
import projPrattvilleRedHome from "./photos/proj-prattville-red-home-weathered-wood-aerial.jpg";
import projOpelikaChurchAerial from "./photos/proj-opelika-church-burnt-sienna-aerial.jpg";
import projOpelikaChurchFrontRoad from "./photos/proj-opelika-church-front-road.jpg";
import projOpelikaChurchRear from "./photos/proj-opelika-church-rear-aerial.jpg";
import projOpelikaChurchFrontCorner from "./photos/proj-opelika-church-front-corner-aerial.jpg";
import projOpelikaChurchRoadSide from "./photos/proj-opelika-church-road-side-aerial.jpg";
import projFairhopePewterTopdown from "./photos/proj-fairhope-landmark-pewter-fortified-topdown.jpg";
import projFairhopePewterFront from "./photos/proj-fairhope-pewter-front-aerial.jpg";
import projFairhopePewterTopdownWalk from "./photos/proj-fairhope-pewter-topdown-walk.jpg";
import projFairhopePewterTopdownTrees from "./photos/proj-fairhope-pewter-topdown-trees.jpg";
import projFairhopePewterBeforeAfter from "./photos/proj-fairhope-pewter-before-after.jpg";
import projMontgomeryCharcoalTopdown from "./photos/proj-montgomery-landmark-charcoal-black-topdown.jpg";
import projMontgomeryCharcoalFront from "./photos/proj-montgomery-charcoal-front-aerial.jpg";
import projMontgomeryCharcoalTopdownRear from "./photos/proj-montgomery-charcoal-topdown-rear.jpg";
import projMontgomeryCharcoalFrontCorner from "./photos/proj-montgomery-charcoal-front-corner-aerial.jpg";
import projChelseaWeatheredWood from "./photos/proj-chelsea-weathered-wood-porch-aerial.jpg";
import projChelseaSide from "./photos/proj-chelsea-weathered-wood-side-aerial.jpg";
import projChelseaTopdownFront from "./photos/proj-chelsea-weathered-wood-topdown-front.jpg";
import projChelseaTopdownRear from "./photos/proj-chelsea-weathered-wood-topdown-rear.jpg";
import projPinsonWeatheredWood from "./photos/proj-pinson-landmark-weathered-wood-brick-aerial.jpg";
import projPrattvilleRear from "./photos/proj-prattville-red-home-rear-aerial.jpg";
import projPrattvilleTopdown from "./photos/proj-prattville-red-home-topdown.jpg";
import projPrattvilleDrive from "./photos/proj-prattville-red-home-drive-aerial.jpg";
import projPinsonFront from "./photos/proj-pinson-brick-home-front-aerial.jpg";
import projPinsonTopdown from "./photos/proj-pinson-brick-home-topdown.jpg";
import projPinsonRear from "./photos/proj-pinson-brick-home-rear-aerial.jpg";
import projPinsonSide from "./photos/proj-pinson-brick-home-side-aerial.jpg";
import projPikeRoad from "./photos/proj-pike-road-certainteed-weathered-wood.jpg";
import projShingleCloseup from "./photos/proj-shingle-closeup.jpg";
import projTwostoryBrickDriftwood from "./photos/proj-twostory-brick-driftwood-aerial.jpg";
import projWeatheredWoodDeck from "./photos/proj-weathered-wood-topdown-deck.jpg";
import projWhiteCottageGray from "./photos/proj-white-cottage-gray-aerial.jpg";
import gal7 from "./photos/gal7.jpg";
import gal8 from "./photos/gal8.jpg";
import cityMontgomery from "./photos/city-montgomery.jpg";
import cityBirmingham from "./photos/city-birmingham.jpg";
import svcInsurancePhoto2 from "./photos/svc-insurance-photo2.jpg";

import ownerCary from "./owners/owner-cary.jpg";
import ownerWill from "./owners/owner-will.jpg";
import ownersTeam from "./owners/owners-team.jpg";

import logo from "./brand/logo.png";
import logoWhite from "./brand/logo-white.png";
import certainteedLogo from "./brand/certainteed-logo.png";
import heroStill from "./brand/hero.jpg";
import heroPoster from "./brand/roof-animation-poster.jpg";

export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  "proj-big-brick-twostory": {
    src: projBigBrickTwostory,
    alt: "Drone view of a new shingle roof on a two-story brick and board-and-batten home in Alabama",
  },
  "proj-big-gray-topdown": {
    src: projBigGrayTopdown,
    alt: "Aerial top-down view of a completed gray architectural shingle roof replacement in Alabama",
  },
  "proj-big-hiproof-crew": {
    src: projBigHiproofCrew,
    alt: "Drone view of a large hip roof replacement in progress with the Precision Roofing crew on the roof",
  },
  "proj-big-topdown-truck": {
    src: projBigTopdownTruck,
    alt: "Drone view of a large completed shingle roof replacement in Alabama",
  },
  "proj-brick-gable-gray-aerial": {
    src: projBrickGableGrayAerial,
    alt: "New gray architectural shingle roof on a brick home with an arched front entry in Alabama",
  },
  "proj-brick-pool": {
    src: projBrickPool,
    alt: "Aerial view of a new roof on an Alabama brick home with a backyard pool",
  },
  "proj-brick-ranch-charcoal-aerial": {
    src: projBrickRanchCharcoalAerial,
    alt: "Charcoal architectural shingle roof replacement on a brick ranch home in an Alabama neighborhood",
  },
  "proj-brick-ranch-gray": {
    src: projBrickRanchGray,
    alt: "Completed roof replacement on a brick ranch home in Alabama",
  },
  "proj-brick-ranch-tan-aerial": {
    src: projBrickRanchTanAerial,
    alt: "Aerial view of a tan shingle roof replacement on a brick ranch home in Alabama",
  },
  "proj-brick-twostory-aerial": {
    src: projBrickTwostoryAerial,
    alt: "Aerial view of a completed shingle roof replacement on a brick two-story home",
  },
  "proj-brown-brick-front": {
    src: projBrownBrickFront,
    alt: "Completed brown architectural shingle roof on a brick home in Alabama, seen from the street",
  },
  "proj-charcoal-newbuild-aerial": {
    src: projCharcoalNewbuildAerial,
    alt: "Charcoal architectural shingles installed on a new-construction two-story home in Alabama",
  },
  "proj-church-brown-topdown": {
    src: projChurchBrownTopdown,
    alt: "Top-down drone view of the finished CertainTeed Landmark Burnt Sienna roof on Fresh Oil Full Gospel Church in Opelika, Alabama, with the crew wrapping up",
  },
  "proj-church-front": {
    src: projChurchFront,
    alt: "Completed brown architectural shingle roof on Fresh Oil Full Gospel Church in Opelika, photographed from the front lawn",
  },
  "proj-crew-tearoff-aerial": {
    src: projCrewTearoffAerial,
    alt: "Aerial view of the Precision Roofing Alabama crew mid tear-off on an Alabama home",
  },
  "proj-dormer-ranch-aerial": {
    src: projDormerRanchAerial,
    alt: "Aerial view of a completed architectural shingle roof on a dormered ranch home in Alabama",
  },
  "proj-fairhope-fortified-tamko-desert-sand": {
    src: projFairhope,
    alt: "Drone view of a completed FORTIFIED certified roof replacement in Fairhope, Alabama, with TAMKO Titan XT shingles in Desert Sand on a two-story brick and board-and-batten home",
  },
  "proj-gray-ranch-aerial": {
    src: projGrayRanchAerial,
    alt: "Aerial view of a finished gray shingle roof on a brick ranch home in Alabama",
  },
  "proj-gray-rear-patio": {
    src: projGrayRearPatio,
    alt: "New gray shingle roof over a rear patio on an Alabama home",
  },
  "proj-gray-topdown-1": {
    src: projGrayTopdown1,
    alt: "Top-down drone view of a completed multi-gable shingle roof replacement in Alabama",
  },
  "proj-gray-topdown-2": {
    src: projGrayTopdown2,
    alt: "Top-down drone view of a finished gray shingle roof on a single-story Alabama home",
  },
  "proj-gray-topdown-boat": {
    src: projGrayTopdownBoat,
    alt: "Top-down drone view of a new gray shingle roof on an Alabama home",
  },
  "proj-hip-metal-porch-topdown": {
    src: projHipMetalPorch,
    alt: "Top-down view of a new shingle hip roof with a standing seam metal porch roof in Alabama",
  },
  "proj-gray-hip-metal-breezeway-topdown": {
    src: projGrayHipMetalBreezeway,
    alt: "Top-down drone view of a new gray architectural shingle hip roof on an Alabama home, with a standing seam metal breezeway roof to the garage",
  },
  "proj-brown-multigable-topdown-truck": {
    src: projBrownMultigableTruck,
    alt: "Top-down drone view of a completed brown architectural shingle roof on a large single-story home in Alabama",
  },
  "proj-prattville-red-home-weathered-wood-aerial": {
    src: projPrattvilleRedHome,
    alt: "Drone view of a new CertainTeed Weathered Wood architectural shingle roof on a red two-story home in Prattville, Alabama, with matching new roofs on the attached garage and the detached building behind it",
  },
  "proj-opelika-church-burnt-sienna-aerial": {
    src: projOpelikaChurchAerial,
    alt: "Top-down drone view of the finished CertainTeed Landmark Burnt Sienna shingle roof on Fresh Oil Full Gospel Church in Opelika, Alabama, with the crew's truck and trailer in the drive",
  },
  "proj-opelika-church-front-road": {
    src: projOpelikaChurchFrontRoad,
    alt: "Front view of Fresh Oil Full Gospel Church in Opelika, Alabama, its new CertainTeed Landmark Burnt Sienna roof over the cream block building, the red doors and the church sign by the road, as the crew finishes the clean-up",
  },
  "proj-opelika-church-rear-aerial": {
    src: projOpelikaChurchRear,
    alt: "Drone view of the back of Fresh Oil Full Gospel Church's new CertainTeed Landmark Burnt Sienna roof, with the crew's trucks on the drive and the ladders coming down",
  },
  "proj-opelika-church-front-corner-aerial": {
    src: projOpelikaChurchFrontCorner,
    alt: "Drone view over the front corner of Fresh Oil Full Gospel Church in Opelika, its new CertainTeed Landmark Burnt Sienna roof above the three crosses on the gable, with the crew's trucks parked at the back",
  },
  "proj-opelika-church-road-side-aerial": {
    src: projOpelikaChurchRoadSide,
    alt: "Drone view of Fresh Oil Full Gospel Church from the road side, the finished CertainTeed Landmark Burnt Sienna roof over the sanctuary and the side entrance, the church sign on the lawn and the crew's truck and trailer at the back",
  },
  "proj-fairhope-landmark-pewter-fortified-topdown": {
    src: projFairhopePewterTopdown,
    alt: "Top-down drone view of the finished CertainTeed Landmark Pewter shingle roof on a home in Fairhope, Alabama, its hip and gable sections meeting at the center, with a brick chimney, mature trees on every side, a brick front walk and the concrete driveway",
  },
  "proj-fairhope-pewter-front-aerial": {
    src: projFairhopePewterFront,
    alt: "Drone view of the Fairhope home from over the drive: the new CertainTeed Landmark Pewter roof above the white board-and-batten walls and the front porch, with mature trees closing in on both sides",
  },
  "proj-fairhope-pewter-topdown-walk": {
    src: projFairhopePewterTopdownWalk,
    alt: "Top-down drone view of the Fairhope home's new CertainTeed Landmark Pewter roof, the stone chimney, the brick front walk and the lawn, under the shade of the surrounding trees",
  },
  "proj-fairhope-pewter-topdown-trees": {
    src: projFairhopePewterTopdownTrees,
    alt: "Top-down drone view from higher up of the Fairhope home's new CertainTeed Landmark Pewter roof, its hips and ridges meeting over the house, almost enclosed by the tree canopy around it",
  },
  "proj-fairhope-pewter-before-after": {
    src: projFairhopePewterBeforeAfter,
    alt: "Before and after, top-down: the Fairhope home's worn brown roof above, and the same roof finished in CertainTeed Landmark Pewter below",
  },
  "proj-montgomery-landmark-charcoal-black-topdown": {
    src: projMontgomeryCharcoalTopdown,
    alt: "Top-down drone view of the finished CertainTeed Landmark Charcoal Black shingle roof on a single-story home in Montgomery, Alabama, with its hip and gable sections, a concrete driveway and a fenced back yard",
  },
  "proj-montgomery-charcoal-front-aerial": {
    src: projMontgomeryCharcoalFront,
    alt: "Front view of the Montgomery home from above: the new CertainTeed Landmark Charcoal Black roof over the tan brick, the columned front porch and the two-car garage, under a bright summer sky",
  },
  "proj-montgomery-charcoal-topdown-rear": {
    src: projMontgomeryCharcoalTopdownRear,
    alt: "Top-down drone view of the Montgomery home's new CertainTeed Landmark Charcoal Black roof from over the back yard, with the drive, the fenced yard and the crew's truck on the street",
  },
  "proj-montgomery-charcoal-front-corner-aerial": {
    src: projMontgomeryCharcoalFrontCorner,
    alt: "Drone view over the front corner of the Montgomery home, its new CertainTeed Landmark Charcoal Black roof above the brick walls and the garage, with the neighbors' yards and homes beyond",
  },
  "proj-chelsea-weathered-wood-porch-aerial": {
    src: projChelseaWeatheredWood,
    alt: "Drone view of a new CertainTeed Weathered Wood architectural shingle roof on a tan home with a deep front porch and white railings in Chelsea, Alabama, with woods behind it",
  },
  "proj-chelsea-weathered-wood-side-aerial": {
    src: projChelseaSide,
    alt: "Drone view down the side of the Chelsea home's new CertainTeed Weathered Wood roof, the gables stepping along it, the back deck with its outdoor rug below, and the crew's truck on the street",
  },
  "proj-chelsea-weathered-wood-topdown-front": {
    src: projChelseaTopdownFront,
    alt: "Top-down drone view of the Chelsea home's new CertainTeed Weathered Wood roof from over the front yard, the front gables catching the sun, with the curved walk and the drive beside it",
  },
  "proj-chelsea-weathered-wood-topdown-rear": {
    src: projChelseaTopdownRear,
    alt: "Top-down drone view of the Chelsea home's new CertainTeed Weathered Wood roof from over the back yard, with the deck and its outdoor rug at the bottom edge",
  },
  "proj-pinson-landmark-weathered-wood-brick-aerial": {
    src: projPinsonWeatheredWood,
    alt: "Drone view of a new CertainTeed Landmark Weathered Wood shingle roof on a brick home with tan shake gables and a two-car garage in Pinson, Alabama, with neighboring homes behind it",
  },
  "proj-prattville-red-home-rear-aerial": {
    src: projPrattvilleRear,
    alt: "Drone view from behind the red two-story Prattville home: new CertainTeed Weathered Wood shingles on the main roof and its dormers, the white metal porch roof below, and matching new roofs on the detached garage and the small building beside the drive",
  },
  "proj-prattville-red-home-topdown": {
    src: projPrattvilleTopdown,
    alt: "Top-down drone view of the Prattville property with every roof new in CertainTeed Weathered Wood: the home's hip roof and white metal porch roof, the detached garage and the shed by the drive, with the lawn and the street around them",
  },
  "proj-prattville-red-home-drive-aerial": {
    src: projPrattvilleDrive,
    alt: "Drone view of the red Prattville home from over the drive, its new CertainTeed Weathered Wood roof and dormers behind the matching new roofs on the detached garage and shed, with the neighboring homes beyond",
  },
  "proj-pinson-brick-home-front-aerial": {
    src: projPinsonFront,
    alt: "Drone view of the front of the Pinson home: new CertainTeed Landmark Weathered Wood shingles over the brick facade, the tan shake gables and the two-car garage",
  },
  "proj-pinson-brick-home-topdown": {
    src: projPinsonTopdown,
    alt: "Top-down drone view of the Pinson home's new CertainTeed Landmark Weathered Wood roof, its hips and valleys meeting over the house, with the back-yard gazebo and the neighboring homes on either side",
  },
  "proj-pinson-brick-home-rear-aerial": {
    src: projPinsonRear,
    alt: "Drone view over the back of the Pinson home and its new CertainTeed Landmark Weathered Wood roof, with the crew's truck and dump trailer on the street out front and the neighborhood beyond",
  },
  "proj-pinson-brick-home-side-aerial": {
    src: projPinsonSide,
    alt: "Drone view of the side and back of the Pinson home's new CertainTeed Landmark Weathered Wood roof, with the crew's truck and trailer in the drive and the neighboring homes across the street",
  },
  "about-aerial-logo-gray-roof": {
    src: aboutAerialLogo,
    alt: "Drone view of a new gray architectural shingle roof on a brick home in Alabama, with the Precision Roofing Alabama logo over it and the company's truck and trailer in the driveway",
  },
  "proj-pike-road-certainteed-weathered-wood": {
    src: projPikeRoad,
    alt: "Aerial view of a completed CertainTeed Weathered Wood shingle roof replacement in Pike Road, Alabama, on a white home with five dormers and a full-length front porch",
  },
  "proj-shingle-closeup": {
    src: projShingleCloseup,
    alt: "Close-up of new CertainTeed architectural shingles installed in Alabama",
  },
  "proj-twostory-brick-driftwood-aerial": {
    src: projTwostoryBrickDriftwood,
    alt: "Completed roof replacement in a light driftwood shingle on a brick home in Alabama",
  },
  "proj-weathered-wood-topdown-deck": {
    src: projWeatheredWoodDeck,
    alt: "Aerial top-down view of a completed weathered wood shingle roof above a backyard deck in Alabama",
  },
  "proj-white-cottage-gray-aerial": {
    src: projWhiteCottageGray,
    alt: "Completed gray shingle roof on a white cottage-style home shaded by live oaks in Alabama",
  },
  gal7: { src: gal7, alt: "Aerial view of a completed shingle roof replacement in Alabama" },
  gal8: { src: gal8, alt: "Completed shingle roof replacement in Millbrook, Alabama" },
  "city-montgomery": {
    src: cityMontgomery,
    alt: "Drone view of a completed shingle roof replacement on an Alabama home",
  },
  "city-birmingham": {
    src: cityBirmingham,
    alt: "Aerial view of a finished roof replacement on an Alabama home among mature trees",
  },
  "svc-insurance-photo2": {
    src: svcInsurancePhoto2,
    alt: "New architectural shingles installed after storm and hail damage in Alabama",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const owners = {
  cary: { src: ownerCary, alt: "Cary Dean, Co-Owner of Precision Roofing Alabama" },
  will: { src: ownerWill, alt: "Will Thornton, Co-Owner of Precision Roofing Alabama" },
  team: { src: ownersTeam, alt: "Cary Dean and Will Thornton of Precision Roofing Alabama on a job site" },
} satisfies Record<string, Photo>;

export const brand = {
  logo: { src: logo, alt: "Precision Roofing Alabama" },
  logoWhite: { src: logoWhite, alt: "Precision Roofing Alabama" },
  certainteed: { src: certainteedLogo, alt: "CertainTeed Saint-Gobain" },
  heroStill: {
    src: heroStill,
    alt: "Drone view of a completed architectural shingle roof replacement by Precision Roofing Alabama",
  },
  heroPoster: {
    src: heroPoster,
    alt: "Aerial still of a completed Precision Roofing Alabama roof, the opening frame of the hero film",
  },
} satisfies Record<string, Photo>;

export const photo = (key: PhotoKey): Photo => photos[key];
