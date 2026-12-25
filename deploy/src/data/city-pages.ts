import type { PhotoKey } from "@/media";
import type { Faq } from "./faqs";
import type { AreaSlug } from "./service-areas";
import type { ServiceSlug } from "./services";

/**
 * The service-by-city pages (a service in one metro) and the town pages
 * (the towns where the company has a documented roof). Added 9 December 2026
 * from the keyword research in docs/seo. Every local statement here repeats
 * something the company already publishes on the metro page or a project
 * page; nothing about a town, a storm or a home is invented. Shared process
 * rows come from the statewide service page in pages.ts.
 */

export type CityPage = {
  /** Route segment, e.g. "roof-repair-montgomery-al". */
  slug: string;
  kind: "service" | "town";
  area: AreaSlug;
  /** Set on service pages. */
  service?: ServiceSlug;
  /** Set on town pages. */
  town?: string;
  /** "Montgomery, AL" or "Auburn and Opelika, AL": the place as the H1 names it. */
  place: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  image: PhotoKey;
  /** Slate caption under the opening photo. Only published facts. */
  caption: string;
  /** The local section: what the company sees on roofs here. */
  local: { title: string; paragraphs: string[] };
  faqs: Faq[];
  cta: { title: string; lead: string };
};

const call = "(334) 318-7255";
const free = "The inspection and the written estimate are free, with no trip charge.";

export const cityPages: CityPage[] = [
  // ---------------------------------------------------------------- Montgomery
  {
    slug: "roof-repair-montgomery-al",
    kind: "service",
    area: "montgomery",
    service: "roof-repairs",
    place: "Montgomery, AL",
    h1: "Roof repair in Montgomery, AL",
    metaTitle: "Roof Repair in Montgomery, AL | Precision Roofing",
    metaDescription: "Roof leak and storm damage repair in Montgomery, Prattville, Pike Road and the River Region by a licensed, insured crew. Free inspection with photos.",
    lead: "Leaks, lifted shingles, cracked pipe boots and hail marks on River Region roofs. We find the real source, photograph it, and quote the repair when a repair will do.",
    image: "proj-montgomery-landmark-charcoal-black-topdown",
    caption: "CertainTeed Landmark Charcoal Black on a Montgomery home, finished through the homeowner's Allstate insurance.",
    local: {
      title: "What we see on Montgomery roofs",
      paragraphs: [
        "Montgomery roofs age from two directions at once. Long stretches of heat and humidity bake asphalt shingles and work on the decking underneath, so a fifteen-year-old roof here can show the brittle, curling edges a cooler climate would not see until year twenty. Then the spring severe-weather season tracks hail and straight-line wind through Central Alabama, through Pike Road and Millbrook as readily as the older streets of Cloverdale, and leaves damage that is rarely visible from the driveway.",
        "That is why a Montgomery repair call starts with the whole roof, not the drip. We check the slope that faces the storm, the valleys, the flashing at every wall and chimney, and the boots around every pipe, because a leak that shows up over the kitchen often starts somewhere else. If the damage is a few lifted shingles or a failed boot, we repair it. If it is widespread hail bruising, we tell you so, show you the photos, and explain what a claim involves before you decide anything.",
      ],
    },
    faqs: [
      { q: "How fast can you get to a leaking roof in Montgomery?", a: `Active leaks go to the front of the line. Call ${call} and we tell you honestly when we can be there and how to protect the inside of the house until then. Our hours are Monday to Friday, 8 AM to 6 PM, and Saturday, 8 AM to 2 PM.` },
      { q: "Is hail damage in Montgomery a repair or an insurance claim?", a: "It depends on how far it goes. A few wind-lifted shingles after a thunderstorm are usually a straightforward repair. Widespread hail bruising across a slope usually means a claim is worth considering. We photograph everything and meet your adjuster on the roof; the decision to file, and the claim itself, stay with you, as Alabama law requires." },
      { q: "Do you repair roofs in Prattville, Wetumpka, Pike Road and Millbrook?", a: `Yes. We work across Montgomery, Autauga and Elmore counties, and the roofs on this page include a documented replacement in Pike Road and one in Prattville. ${free}` },
    ],
    cta: { title: "Got a leak in Montgomery?", lead: "Free inspection, photos of every finding, and a repair quote when a repair will do." },
  },
  {
    slug: "roof-replacement-montgomery-al",
    kind: "service",
    area: "montgomery",
    service: "roof-replacements",
    place: "Montgomery, AL",
    h1: "Roof replacement in Montgomery, AL",
    metaTitle: "Roof Replacement in Montgomery, AL | Precision Roofing",
    metaDescription: "Roof replacement in Montgomery and the River Region by a CertainTeed certified contractor, with documented roofs in Montgomery, Pike Road and Prattville.",
    lead: "A full tear-off and rebuild to manufacturer spec for River Region homes, with the decking checked board by board and most homes finished in a day. Three of the roofs below are documented in Montgomery, Pike Road and Prattville.",
    image: "proj-montgomery-charcoal-front-aerial",
    caption: "The Montgomery home from above: CertainTeed Landmark Charcoal Black over tan brick, completed through Allstate.",
    local: {
      title: "Replacing a roof in the River Region",
      paragraphs: [
        "Heat is the quiet enemy of a Montgomery roof. Summer after summer of it dries the asphalt, loosens granules and cooks the sealant strip that holds each shingle down, which is why a replacement here gets specified for the climate: an architectural shingle installed to the manufacturer's nailing pattern, new underlayment, and a look at the attic ventilation, since a properly vented attic can add years to a roof in this heat. We are a CertainTeed certified contractor and install CertainTeed Landmark and architectural systems to spec, which keeps the material warranty intact.",
        "Many Montgomery replacements come after a storm, and three of the roofs on this page were completed through the homeowner's insurance: Allstate in Montgomery, State Farm in Prattville. On insurance work our part is the documentation and the roof; the claim stays in your hands, as Alabama law requires. If your roof is simply worn out, we give you honest numbers and the financing options instead.",
      ],
    },
    faqs: [
      { q: "How long does a roof replacement take in Montgomery?", a: "Most homes are finished in a single day. A dormered or multi-section roof, like the five-dormer home we re-roofed in Pike Road, can take a second day because every dormer adds valleys and flashing that have to be rebuilt properly. You get a realistic timeline before anything starts." },
      { q: "Which shingles hold up best in Montgomery heat?", a: "An architectural (dimensional) shingle from a major manufacturer, installed to spec with good attic ventilation. We install CertainTeed Landmark and CertainTeed architectural lines most often here; Weathered Wood and Charcoal Black are the colors on the Montgomery-area roofs we have documented. Metal is the other option, and we install both, so the recommendation is based on your roof, not on what we sell." },
      { q: "What will a new roof cost in Montgomery?", a: "It depends on the size and pitch of the roof, how many layers come off, whether any decking is soft, and the shingle line you choose. Nobody can quote it honestly from the street. The inspection and the itemized written estimate are free, and the number on the estimate is the number you pay unless hidden decking damage turns up, which we photograph and show you first." },
    ],
    cta: { title: "Ready for a new roof in Montgomery?", lead: "Free inspection, itemized written estimate, and an honest answer about whether you need one at all." },
  },
  // ---------------------------------------------------------------- Birmingham
  {
    slug: "roof-repair-birmingham-al",
    kind: "service",
    area: "birmingham",
    service: "roof-repairs",
    place: "Birmingham, AL",
    h1: "Roof repair in Birmingham, AL",
    metaTitle: "Roof Repair in Birmingham, AL | Precision Roofing",
    metaDescription: "Roof leak, hail and wind damage repair across Birmingham, Hoover, Trussville and Shelby County. Licensed, insured. Free inspection with photos.",
    lead: "Birmingham sits in Dixie Alley, and most of the roof damage we find here was never visible from the driveway. We inspect the whole roof, photograph every finding, and quote the repair when a repair will do.",
    image: "proj-chelsea-weathered-wood-porch-aerial",
    caption: "CertainTeed Weathered Wood on a Chelsea home in Shelby County, completed through Auto-Owners Insurance.",
    local: {
      title: "What we see on Birmingham roofs",
      paragraphs: [
        "Jefferson and Shelby County roofs take hail, straight-line wind and the outer bands of tornado-producing storms every spring, and the damage is sneaky: hail bruises a shingle without tearing it, wind creases a shingle that still looks flat, and both start leaking months later. Over-the-mountain neighborhoods add heavy tree cover, so impact damage from limbs, clogged valleys and shaded slopes that never dry out are things we check on every Birmingham repair.",
        "A repair visit covers the full system: shingles, flashing at every wall and chimney, pipe boots, vents and the valleys where two slopes meet. If the problem is a cracked boot or a handful of creased shingles, we fix that and you are done. If the hail went across a whole slope, we say so, hand you the photos, and explain what a claim involves. The decision stays yours.",
      ],
    },
    faqs: [
      { q: "How fast can you get to a leaking roof in Birmingham?", a: `Active leaks go to the front of the line. Call ${call}; we tell you honestly when we can be there and how to protect the inside of the house until then. After a major hail or wind event we work the hardest-hit areas first and say so.` },
      { q: "My neighbors in Hoover and Trussville are getting new roofs. Do I have damage?", a: "Hail does not skip houses, so it is worth a free look, but it does not follow that every roof on the street needs replacing. We photograph your roof and tell you plainly whether you have a repair, a replacement or a claim worth filing. If a storm chaser has already told you otherwise, we are glad to be the second opinion." },
      { q: "Do you repair roofs across the whole Birmingham metro?", a: `Yes: Birmingham, Hoover, Vestavia Hills, Mountain Brook, Homewood, Trussville, Chelsea, Pelham, Alabaster, Gardendale, Helena, Leeds and Pinson. The roofs documented on this page are in Chelsea and Pinson. ${free}` },
    ],
    cta: { title: "Got a leak in Birmingham?", lead: "Free inspection, photos of every finding, and a repair quote when a repair will do." },
  },
  {
    slug: "roof-replacement-birmingham-al",
    kind: "service",
    area: "birmingham",
    service: "roof-replacements",
    place: "Birmingham, AL",
    h1: "Roof replacement in Birmingham, AL",
    metaTitle: "Roof Replacement in Birmingham, AL | Precision Roofing",
    metaDescription: "Roof replacement across Birmingham, Jefferson and Shelby counties by a CertainTeed certified contractor, with documented roofs in Chelsea and Pinson.",
    lead: "A full tear-off and rebuild to manufacturer spec for Birmingham-area homes, most finished in a single day. The roofs below are documented in Chelsea and Pinson, with the shingle, the color and, where published, the insurance carrier on record.",
    image: "proj-pinson-landmark-weathered-wood-brick-aerial",
    caption: "CertainTeed Landmark Weathered Wood on a brick home with tan shake gables in Pinson, Jefferson County.",
    local: {
      title: "Replacing a roof in the Birmingham metro",
      paragraphs: [
        "Birmingham replacements are specified for wind and hail first. A dual-layer architectural shingle such as CertainTeed Landmark, installed to the manufacturer's nailing pattern with new underlayment and properly rebuilt flashing, is the dependable choice for the heat, wind and hail Jefferson and Shelby County see every year; the Pinson roof on this page is exactly that system. As a CertainTeed certified contractor we install to spec, which keeps the material warranty intact.",
        "Many Birmingham replacements follow a storm. The Chelsea roof on this page was completed through the homeowner's Auto-Owners insurance after the claim was approved. On insurance work our part is the documentation and the roof; the claim stays in your hands, as Alabama law requires, and we never ask you to sign it over. If your roof is simply at the end of its life, you get honest numbers and the financing options instead.",
      ],
    },
    faqs: [
      { q: "Do you install shingle roofs in Birmingham?", a: "Yes. Asphalt shingle roofing is most of what we replace around Birmingham. Both documented roofs on this page are architectural shingle roofs: CertainTeed Landmark in Weathered Wood on a brick home in Pinson, and CertainTeed Weathered Wood on a home in Chelsea. We also install metal, and the estimate can show both." },
      { q: "How long does a roof replacement take in Birmingham?", a: "Most homes are finished in a single day. Larger or more complex roofs may take two, and the heavy tree cover in some over-the-mountain neighborhoods can slow staging a little. You get a realistic timeline before we start, and you can stay home the whole time." },
      { q: "Will a new roof in Birmingham stand up to hail?", a: "No shingle is hail-proof, but a properly installed architectural shingle resists it far better than an aged one whose sealant and granules are gone. Impact-rated shingles are an option worth pricing if you have been hit more than once; we will show you both on the estimate. Metal is the other route, and we install both." },
      { q: "What will a new roof cost in Birmingham?", a: "It comes down to the size and pitch of the roof, the number of layers coming off, any soft decking, and the shingle line. The inspection and the itemized written estimate are free, so you get a real number for your roof rather than a regional average." },
    ],
    cta: { title: "Ready for a new roof in Birmingham?", lead: "Free inspection, itemized written estimate, and an honest answer about whether you need one at all." },
  },
  {
    slug: "metal-roofing-birmingham-al",
    kind: "service",
    area: "birmingham",
    service: "metal-roofing",
    place: "Birmingham, AL",
    h1: "Metal roofing in Birmingham, AL",
    metaTitle: "Metal Roofing in Birmingham, AL | Precision Roofing",
    metaDescription: "Standing seam and exposed-fastener metal roofing for Birmingham homes, from a contractor that installs shingles too. Honest comparison, free estimate.",
    lead: "We install metal and architectural shingles across the Birmingham metro, so the comparison you get is about your roof, your plans and the hail that comes through here, not about what we happen to sell.",
    image: "proj-gray-hip-metal-breezeway-topdown",
    caption: "A standing seam metal breezeway roof beside a gray architectural shingle hip roof, Alabama.",
    local: {
      title: "Metal in the Birmingham climate",
      paragraphs: [
        "Birmingham homeowners ask about metal for two reasons: the storms and the long view. A standing seam roof, with its concealed fasteners and panels that run ridge to eave, sheds wind-driven rain and resists the uplift that straight-line winds put on a roof edge. Hail is the honest caveat: large hail can dent metal, and while the roof keeps working, the cosmetic marks are permanent, so we talk through that before anyone chooses a panel.",
        "Exposed-fastener metal costs less and suits outbuildings, porches and simpler rooflines; standing seam is the system for a home you plan to keep. Both are installed by our own crews to the manufacturer's method. If a shingle roof makes more sense for your budget or your resale timeline, we say so, because we install those too.",
      ],
    },
    faqs: [
      { q: "Is a metal roof worth it in Birmingham?", a: "For a home you plan to keep for decades, often yes: metal outlasts asphalt, sheds storm water better and can lower cooling load. For a shorter horizon, an architectural shingle usually wins on cost. One free consultation prices both systems on your actual roof so you can decide with real numbers." },
      { q: "Standing seam or exposed fastener for a Birmingham home?", a: "Standing seam for the house: concealed fasteners, no screw gaskets to age in the sun, and the cleanest look. Exposed fastener for porches, carports, barns and workshops where the lower price makes sense. We explain the difference on the estimate." },
      { q: "Can you put metal over my existing shingles?", a: "Sometimes, if there is one layer in good condition and the decking is sound, but we only recommend it after we have been on the roof. A tear-off lets us inspect the decking and rebuild the flashing properly, which is what we prefer on a home." },
    ],
    cta: { title: "Metal or shingle in Birmingham? See both prices.", lead: "One free consultation, both systems priced on your actual roof, and an honest recommendation." },
  },
  // ---------------------------------------------------------------- Huntsville
  {
    slug: "roof-repair-huntsville-al",
    kind: "service",
    area: "huntsville",
    service: "roof-repairs",
    place: "Huntsville, AL",
    h1: "Roof repair in Huntsville, AL",
    metaTitle: "Roof Repair in Huntsville, AL | Precision Roofing",
    metaDescription: "Roof leak, hail and wind damage repair in Huntsville, Madison and North Alabama by a licensed, insured crew. Free inspection with photos, written quote.",
    lead: "Wind-creased shingles are what we catch most in North Alabama: they look fine from the ground and have already lost their seal. We inspect the whole roof, photograph it, and quote the repair when a repair will do.",
    image: "proj-charcoal-newbuild-aerial",
    caption: "Charcoal architectural shingles on a new-construction home, Alabama.",
    local: {
      title: "What we see on Huntsville roofs",
      paragraphs: [
        "Huntsville roofs run from mid-century homes in Five Points and Blossomwood to new builds across Madison and Harvest, and each needs a different eye. Older roofs here tend to fail at the details, flashing, boots and valleys, that have been through many storm seasons; newer roofs fail when the installer rushed the nailing pattern and the first spring wind event lifts a course of shingles.",
        "North Alabama's spring brings hail and high straight-line winds, and wind damage is the easiest to miss: a creased shingle still lies flat, but the seal is broken and the leak shows up months later over a bedroom ceiling. A Huntsville repair call therefore covers every slope, not just the one over the stain. We have not yet published a documented roof in the Huntsville area; the process, the crew and the written, photographed estimate are the same ones on every roof on this site.",
      ],
    },
    faqs: [
      { q: "How fast can you get to a leaking roof in Huntsville?", a: `Active leaks go to the front of the line. Call ${call} and we tell you honestly when we can be there; Huntsville is a drive from our Opelika base, so we say so rather than promise an hour we cannot keep. Hours are Monday to Friday, 8 AM to 6 PM, and Saturday, 8 AM to 2 PM.` },
      { q: "How do I know if wind damaged my roof?", a: "From the ground: shingles or granules in the yard and gutters, a shingle tab lifted at the edge, or neighbors with tarps after the same storm. On the roof, which you should leave to us: creased shingles that lift by hand, torn sealant strips and bent flashing. None of it leaks on day one; all of it leaks eventually." },
      { q: "Do you repair roofs in Madison, Decatur and Athens?", a: `Yes. We work across Madison, Limestone and Morgan counties, including Madison, Decatur, Athens, Harvest, Meridianville, Owens Cross Roads and Hazel Green. ${free}` },
    ],
    cta: { title: "Got a leak in Huntsville?", lead: "Free inspection, photos of every finding, and a repair quote when a repair will do." },
  },
  {
    slug: "roof-replacement-huntsville-al",
    kind: "service",
    area: "huntsville",
    service: "roof-replacements",
    place: "Huntsville, AL",
    h1: "Roof replacement in Huntsville, AL",
    metaTitle: "Roof Replacement in Huntsville, AL | Precision Roofing",
    metaDescription: "Roof replacement in Huntsville, Madison and North Alabama by a CertainTeed certified contractor. Tear-off, decking check, most homes done in a day.",
    lead: "A full tear-off and rebuild to manufacturer spec for North Alabama homes, specified for the hail and straight-line wind that come through every spring. Most homes are finished in a day.",
    image: "proj-dormer-ranch-aerial",
    caption: "A completed architectural shingle roof on a dormered ranch home, Alabama.",
    local: {
      title: "Replacing a roof in North Alabama",
      paragraphs: [
        "A Huntsville replacement is specified for wind first. That means an architectural shingle with a strong wind rating installed to the manufacturer's full nailing pattern, a properly adhered starter course at every eave and rake, new underlayment, and flashing rebuilt rather than reused. We are a CertainTeed certified contractor and install CertainTeed Landmark and architectural systems to spec, which keeps the material warranty intact. Metal is the other option, and we install both.",
        "Mid-century homes in Five Points and Blossomwood often have decking that has never been opened up; new builds in Madison and Harvest sometimes have roofs that were installed quickly. Either way we inspect the decking board by board on tear-off and replace anything soft before the new roof goes down. We have not yet published a documented Huntsville roof on this site; the roofs on the Work page show the same crew, the same materials and the same standard.",
      ],
    },
    faqs: [
      { q: "How long does a roof replacement take in Huntsville?", a: "Most homes are finished in a single day, two for larger or more complex roofs. You get a realistic timeline before we start, and you can stay home during the work." },
      { q: "Will insurance pay for my Huntsville roof after a hail storm?", a: "If the roof failed from sudden hail or wind damage, your homeowners policy may cover it; your policy and your insurer decide. We photograph the damage and meet your adjuster on the roof so the decision rests on complete evidence. The claim itself stays yours, as Alabama law requires, and we never promise an outcome." },
      { q: "What will a new roof cost in Huntsville?", a: "Size, pitch, layers, decking condition and the shingle line decide it, so an honest number needs an inspection. Ours is free, and the itemized written estimate that follows is the price you pay unless hidden decking damage turns up, which we photograph and show you first." },
    ],
    cta: { title: "Ready for a new roof in Huntsville?", lead: "Free inspection, itemized written estimate, and an honest answer about whether you need one at all." },
  },
  // ---------------------------------------------------------------- Auburn and Opelika
  {
    slug: "roof-repair-auburn-al",
    kind: "service",
    area: "auburn-opelika",
    service: "roof-repairs",
    place: "Auburn and Opelika, AL",
    h1: "Roof repair in Auburn and Opelika, AL",
    metaTitle: "Roof Repair in Auburn & Opelika, AL | Precision Roofing",
    metaDescription: "Roof leak and storm damage repair in Auburn, Opelika and Lee County from our home base in Opelika. Licensed, insured. Free inspection with photos.",
    lead: "Lee County is home, so an Auburn or Opelika repair gets our own crew from down the road. We inspect the whole system, photograph every finding, and quote the repair when a repair will do.",
    image: "proj-church-front",
    caption: "Fresh Oil Full Gospel Church in Opelika after its CertainTeed Landmark Burnt Sienna roof replacement.",
    local: {
      title: "What we see on Auburn and Opelika roofs",
      paragraphs: [
        "Lee County roofs deal with long humid summers that drive algae streaking and moisture into the decking, plus the hail and wind events that track through east Alabama each spring. Roofs that fail early here usually fail at a detail rather than in the field: a cracked pipe boot, flashing that was never properly stepped at a wall, a valley that holds leaves and water through the summer.",
        "So an Auburn or Opelika repair starts with the full system, shingles, flashing, valleys, boots and ventilation, and ends with photos of what we found and a written quote. Being based in Opelika means the same crew that did the church roof across town is the crew on your repair, and that we are easy to find again if you ever need us.",
      ],
    },
    faqs: [
      { q: "How fast can you get to a leaking roof in Auburn or Opelika?", a: `Faster than anywhere else we work, because this is where we are based. Active leaks go to the front of the line; call ${call} and we tell you when we can be there and how to protect the inside of the house until then.` },
      { q: "Do you repair roofs in Phenix City, Smiths Station and Valley?", a: `Yes. We work across Lee, Russell, Chambers and Macon counties: Opelika, Auburn, Phenix City, Smiths Station, Salem, Notasulga, Waverly, Beauregard, Loachapoka, Valley, Lanett and Tuskegee. ${free}` },
      { q: "Can you repair the black streaks on my roof?", a: "Those streaks are algae, common in Lee County's humidity, and they are cosmetic rather than structural. We will tell you honestly whether the roof under them is sound. Algae-resistant shingles are an option at replacement time; we do not recommend pressure washing a shingle roof, which strips granules." },
    ],
    cta: { title: "Got a leak in Auburn or Opelika?", lead: "Free inspection, photos of every finding, and a repair quote when a repair will do." },
  },
  {
    slug: "roof-replacement-auburn-al",
    kind: "service",
    area: "auburn-opelika",
    service: "roof-replacements",
    place: "Auburn and Opelika, AL",
    h1: "Roof replacement in Auburn and Opelika, AL",
    metaTitle: "Roof Replacement in Auburn & Opelika, AL | Precision Roofing",
    metaDescription: "Roof replacement in Auburn, Opelika and Lee County by a CertainTeed certified contractor based in Opelika, with a documented church roof in town.",
    lead: "A full tear-off and rebuild to manufacturer spec from the company's home base in Opelika, most homes finished in a day. The church roof below is documented in town, shingle and color on record.",
    image: "proj-opelika-church-burnt-sienna-aerial",
    caption: "CertainTeed Landmark, Burnt Sienna, on Fresh Oil Full Gospel Church, Opelika.",
    local: {
      title: "Replacing a roof in Lee County",
      paragraphs: [
        "Humidity is the Lee County factor. It drives algae streaking on the surface and, over the years, moisture into the decking, so an Auburn or Opelika replacement gets a board-by-board decking inspection on tear-off and a look at the attic ventilation before the new system goes down. We are a CertainTeed certified contractor and install CertainTeed Landmark and architectural systems to the manufacturer's specification, which keeps the material warranty intact; algae-resistant lines are worth pricing here.",
        "The largest roof we have documented in town is the sanctuary and fellowship building of Fresh Oil Full Gospel Church, finished in CertainTeed Landmark Burnt Sienna with the grounds kept clean and the entrances clear through the job. A home is the same process at a smaller scale: free inspection, written estimate, our own crew, and a final walkthrough before we call it done.",
      ],
    },
    faqs: [
      { q: "How long does a roof replacement take in Auburn or Opelika?", a: "Most homes are finished in a single day. Larger or multi-section roofs, like the church in Opelika, take longer, and you get a realistic timeline before anything starts." },
      { q: "Which shingles make sense in Lee County humidity?", a: "An architectural shingle from a major manufacturer, installed to spec with good attic ventilation, and an algae-resistant line if the streaking bothers you. We install CertainTeed Landmark most often; metal is the other option, and because we install both, the recommendation is about your roof rather than our inventory." },
      { q: "What will a new roof cost in Auburn or Opelika?", a: "Size, pitch, layers, decking and the shingle line decide it, so the honest answer needs an inspection. Ours is free, and the itemized written estimate that follows is the number you pay unless hidden decking damage turns up, which we photograph and show you first." },
    ],
    cta: { title: "Ready for a new roof in Auburn or Opelika?", lead: "Free inspection, itemized written estimate, and an honest answer about whether you need one at all." },
  },
  // ---------------------------------------------------------------- Baldwin County
  {
    slug: "roof-repair-baldwin-county-al",
    kind: "service",
    area: "baldwin-county",
    service: "roof-repairs",
    place: "Baldwin County, AL",
    h1: "Roof repair in Baldwin County, AL",
    metaTitle: "Roof Repair in Baldwin County, AL | Precision Roofing",
    metaDescription: "Roof leak, wind and storm damage repair in Daphne, Fairhope, Foley, Spanish Fort and Gulf Shores by a licensed, insured crew. Free inspection with photos.",
    lead: "Gulf Coast roofs face wind uplift, wind-driven rain and salt air, and they find every shortcut a cheap installer took. We inspect the whole system, photograph it, and repair what a repair will fix.",
    image: "proj-fairhope-pewter-before-after",
    caption: "Before and after in Fairhope: the worn roof above, the FORTIFIED CertainTeed Landmark Pewter roof below.",
    local: {
      title: "What we see on Baldwin County roofs",
      paragraphs: [
        "Baldwin County damage is usually wind damage. A named storm or a strong summer squall off the bay lifts the shingle edges along eaves and rakes, works water in under the starter course, and loosens flashing that salt air has already been corroding. The repair that holds here is the one that restores the details to a high-wind standard: correct nail count and placement, a sealed starter strip, a wider drip edge, and flashing that is replaced rather than re-bent.",
        "We inspect every slope, the ridge, the edges and every penetration, and photograph each finding. If the damage is local, we repair it to that standard. If a storm has done widespread damage, we say so plainly, document it the way adjusters expect, and explain what a claim involves. The claim stays in your hands, as Alabama law requires.",
      ],
    },
    faqs: [
      { q: "How fast can you get to a leaking roof in Baldwin County?", a: `Active leaks go to the front of the line, and after a named storm we work the hardest-hit areas first and tell you honestly when we can be there. Call ${call}. Hours are Monday to Friday, 8 AM to 6 PM, and Saturday, 8 AM to 2 PM.` },
      { q: "Should a Gulf Coast repair be done to FORTIFIED standards?", a: "A repair cannot earn a FORTIFIED designation on its own; that comes with a full replacement evaluated by a certified evaluator. But the same details, ring-shank nails in the enhanced pattern, a sealed starter strip and a wider drip edge, make a repair hold better on the coast, and we use them." },
      { q: "Do you repair roofs in Daphne, Fairhope, Foley, Gulf Shores and Orange Beach?", a: `Yes, across Baldwin County: Daphne, Fairhope, Foley, Spanish Fort, Gulf Shores, Orange Beach, Robertsdale, Bay Minette, Loxley, Silverhill, Summerdale and Elberta. The two documented roofs on this page are in Fairhope. ${free}` },
    ],
    cta: { title: "Got a leak on the Gulf Coast?", lead: "Free inspection, photos of every finding, and a repair quote when a repair will do." },
  },
  {
    slug: "roof-replacement-baldwin-county-al",
    kind: "service",
    area: "baldwin-county",
    service: "roof-replacements",
    place: "Baldwin County, AL",
    h1: "Roof replacement in Baldwin County, AL",
    metaTitle: "Roof Replacement in Baldwin County, AL | Precision Roofing",
    metaDescription: "Hurricane-ready roof replacement in Daphne, Fairhope, Foley and Gulf Shores, including two FORTIFIED roofs documented in Fairhope. Free inspections.",
    lead: "A full tear-off and rebuild for Gulf Coast conditions: high-wind shingle systems, sealed edges, upgraded underlayment, and FORTIFIED Roof certification where the homeowner wants it. Two FORTIFIED roofs below are documented in Fairhope.",
    image: "proj-fairhope-fortified-tamko-desert-sand",
    caption: "FORTIFIED roof replacement in Fairhope. TAMKO Titan XT, Desert Sand, completed through Alfa Insurance.",
    local: {
      title: "Replacing a roof on the Gulf Coast",
      paragraphs: [
        "Roofing in Baldwin County is its own discipline. Hurricane-force uplift, wind-driven rain and constant salt air find every shortcut, so a replacement here is installed for those conditions: correct nailing patterns and fastener counts, a fully adhered starter strip and sealed edges, upgraded underlayment, and a high-wind shingle system. Two of the roofs on this page went a step further and earned FORTIFIED Roof certification, the IBHS standard built around a sealed roof deck, ring-shank nails in an enhanced pattern and reinforced edges.",
        "Both documented Fairhope roofs were completed through the homeowner's insurance, Alfa on one and State Farm on the other, and the second took eight months of persistence and coordination with the city to meet local code. On insurance work our part is the documentation and the roof; the claim stays in your hands, as Alabama law requires. FORTIFIED homes in Alabama receive discounts on the wind portion of their homeowners premium, and the Strengthen Alabama Homes grant covers Baldwin County; the FORTIFIED page explains both.",
      ],
    },
    faqs: [
      { q: "Should my new Baldwin County roof be FORTIFIED?", a: "If you plan to keep the home, usually yes. The sealed deck and enhanced nailing are what keep water out when wind lifts a shingle, Alabama insurers give a discount on the wind portion of the premium for a designated home, and the Strengthen Alabama Homes grant can pay up to $10,000 toward the work for eligible primary residences in Baldwin County. We walk through the requirements and the evaluator step on the estimate." },
      { q: "How long does a roof replacement take in Baldwin County?", a: "Most homes are finished in a single day. A FORTIFIED job adds the evaluator's inspection before and after, and a permit and code check with the city, so the calendar runs longer even though the crew's day does not." },
      { q: "Which shingles hold up to Gulf Coast wind?", a: "A high-wind architectural shingle installed to the manufacturer's full nailing pattern. The two Fairhope roofs on this page used TAMKO Titan XT and CertainTeed Landmark. Metal is the other option, and we install both." },
    ],
    cta: { title: "Ready for a new roof on the Gulf Coast?", lead: "Free inspection, itemized written estimate, and an honest answer about whether you need one at all." },
  },
  {
    slug: "metal-roofing-baldwin-county-al",
    kind: "service",
    area: "baldwin-county",
    service: "metal-roofing",
    place: "Baldwin County, AL",
    h1: "Metal roofing in Baldwin County, AL",
    metaTitle: "Metal Roofing in Baldwin County, AL | Precision Roofing",
    metaDescription: "Standing seam and exposed-fastener metal roofing for Daphne, Fairhope, Foley and Gulf Shores homes, from a contractor that installs shingles too.",
    lead: "Metal is a serious option on the Gulf Coast for wind and salt air. We install metal and high-wind shingle systems across Baldwin County, so the comparison you get is about your home, not our inventory.",
    image: "proj-hip-metal-porch-topdown",
    caption: "A standing seam metal porch roof beside a new shingle hip roof, Alabama.",
    local: {
      title: "Metal in salt air and hurricane wind",
      paragraphs: [
        "On the coast the questions are uplift and corrosion. A standing seam system with concealed clips, panels tested for the site's design pressures and a proper coating resists both, and it sheds wind-driven rain with no exposed screw gaskets to age in the sun. The honest caveats are cost and the fact that metal, like any roof cover, is only as good as its edge details and fastening, which is where coastal roofs fail.",
        "Exposed-fastener metal costs less and suits porches, outbuildings and simpler rooflines; standing seam is the system for the house. Both are installed by our own crews to the manufacturer's method. FORTIFIED Roof requirements allow metal covers that are tested for the site, so a FORTIFIED metal roof is possible; we price it beside a high-wind shingle system so you can compare.",
      ],
    },
    faqs: [
      { q: "Is a metal roof worth it in Baldwin County?", a: "For a home you plan to keep through more than one hurricane season, often yes: it outlasts asphalt, handles uplift well when installed to spec, and resists salt air with the right coating. For a shorter horizon a high-wind shingle system usually wins on cost. One free consultation prices both on your roof." },
      { q: "Does a metal roof rust near the Gulf?", a: "Bare or poorly coated metal can. A properly specified panel with a quality paint system, correct fasteners and trimmed, sealed edges is made for coastal exposure. We specify for the location and tell you what the manufacturer's coastal warranty covers." },
      { q: "Can a metal roof be FORTIFIED?", a: "Yes. The FORTIFIED Roof standard accepts metal covers tested for the site's design pressures, on top of the sealed deck and enhanced attachment every FORTIFIED roof needs. A certified evaluator confirms it. We have documented FORTIFIED shingle roofs in Fairhope and can price the metal equivalent." },
    ],
    cta: { title: "Metal or shingle on the coast? See both prices.", lead: "One free consultation, both systems priced on your actual roof, and an honest recommendation." },
  },
  // ---------------------------------------------------------------- Town pages
  {
    slug: "roofers-prattville-al",
    kind: "town",
    area: "montgomery",
    town: "Prattville",
    place: "Prattville, AL",
    h1: "Roofers in Prattville, AL",
    metaTitle: "Roofers in Prattville, AL | Precision Roofing",
    metaDescription: "Prattville roofers, licensed and insured, with a documented CertainTeed roof replacement in town. Repair, replacement, storm damage. Free inspections.",
    lead: "Prattville sits just across the river from Montgomery, and one of the roofs we have documented is here: a home, its garage and the building behind it, all finished in CertainTeed Weathered Wood through the homeowner's State Farm insurance.",
    image: "proj-prattville-red-home-weathered-wood-aerial",
    caption: "CertainTeed Weathered Wood on a Prattville home, with matching new roofs on the garage and the detached building, completed through State Farm.",
    local: {
      title: "What Prattville roofs are up against",
      paragraphs: [
        "Autauga County shares the River Region's weather: long, humid summers that age asphalt shingles early and a spring severe-weather season that brings hail and straight-line wind. The damage is rarely visible from the driveway, which is why every Prattville call starts with a free inspection of the whole roof and photos of every finding.",
        "On the Prattville property documented here, the homeowner's claim through State Farm covered a full replacement across every roof on the lot. Our part on insurance work is the documentation and the roof; the claim itself stays in the homeowner's hands, as Alabama law requires. If a repair will do instead, that is what we quote.",
      ],
    },
    faqs: [
      { q: "Do you charge a travel fee to Prattville?", a: "No. The inspection and the written estimate are free anywhere we serve, and there is no trip charge for Prattville or the rest of Autauga County." },
      { q: "What do you do in Prattville?", a: "Roof replacement, roof repair, storm and hail damage work with claim documentation, and metal roofing, for homes, churches and small businesses. The city pages for Montgomery roof repair and roof replacement describe each in detail." },
      { q: "Can I see the Prattville roof you finished?", a: "Yes: the project page shows the home, the garage and the detached building from the air, with the shingle, the color and the carrier on record, and no customer name or street address." },
    ],
    cta: { title: "Free roof inspections in Prattville", lead: "A real person answers the phone, the inspection is free, and the estimate is written with photos." },
  },
  {
    slug: "roofers-fairhope-al",
    kind: "town",
    area: "baldwin-county",
    town: "Fairhope",
    place: "Fairhope, AL",
    h1: "Roofers in Fairhope, AL",
    metaTitle: "Fairhope, AL Roofers and FORTIFIED Roofs | Precision Roofing",
    metaDescription: "Fairhope roofers with two FORTIFIED roof replacements documented in town. Repair, replacement and storm damage on the Eastern Shore. Free inspections.",
    lead: "Two of the roofs we have documented are in Fairhope, and both earned FORTIFIED Roof certification: one in TAMKO Titan XT Desert Sand through Alfa Insurance, one in CertainTeed Landmark Pewter through State Farm after an eight-month claim.",
    image: "proj-fairhope-landmark-pewter-fortified-topdown",
    caption: "FORTIFIED CertainTeed Landmark Pewter roof in Fairhope, completed through State Farm.",
    local: {
      title: "What Eastern Shore roofs are up against",
      paragraphs: [
        "Fairhope roofs face hurricane-force wind uplift, wind-driven rain off the bay and constant salt air, conditions that find every shortcut a cheap installer took. We install for those conditions: correct nailing patterns and fastener counts, sealed edges and starter strips, upgraded underlayment and high-wind shingle systems, and, on the two roofs documented here, the sealed roof deck and enhanced attachment that earn FORTIFIED Roof certification.",
        "FORTIFIED homes in Alabama receive discounts on the wind portion of their homeowners premium, and Baldwin County is covered by the Strengthen Alabama Homes grant, which pays up to $10,000 toward a FORTIFIED Roof for eligible primary residences. The second Fairhope roof also involved coordinating with city employees so every part of the job met local code. On insurance work our part is the documentation and the roof; the claim stays in the homeowner's hands, as Alabama law requires.",
      ],
    },
    faqs: [
      { q: "Do you charge a travel fee to Fairhope?", a: "No. The inspection and the written estimate are free anywhere we serve, with no trip charge for Fairhope, Daphne, Spanish Fort or the rest of Baldwin County." },
      { q: "Can you make my Fairhope roof FORTIFIED?", a: "Yes, at replacement time. A certified FORTIFIED evaluator inspects the work, and the designation comes with a sealed roof deck, ring-shank nails in the enhanced pattern, a wider drip edge and a fully adhered starter strip. The FORTIFIED page explains the standard, the grant and the insurance discount." },
      { q: "Can I see the Fairhope roofs you finished?", a: "Yes: both project pages show the homes from the air with the shingle, the color, the certification and the carrier on record, including a before-and-after of the Pewter roof, and no customer name or street address." },
    ],
    cta: { title: "Free roof inspections in Fairhope", lead: "A real person answers the phone, the inspection is free, and the estimate is written with photos." },
  },
];

export const cityPageBySlug = (slug: string) => cityPages.find((p) => p.slug === slug);
/** The service-by-city pages for one statewide service, in metro order. */
export const cityPagesForService = (service: ServiceSlug) => cityPages.filter((p) => p.kind === "service" && p.service === service);
/** Every city and town page that belongs to one metro. */
export const cityPagesInArea = (area: AreaSlug) => cityPages.filter((p) => p.area === area);
/** The page for one service in one metro, if it exists (storm damage has none; metal only in two metros). */
export const cityPageFor = (area: AreaSlug, service: ServiceSlug) => cityPages.find((p) => p.kind === "service" && p.area === area && p.service === service);
