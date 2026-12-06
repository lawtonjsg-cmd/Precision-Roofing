import type { PhotoKey } from "@/media";
import type { Faq } from "./faqs";
import { alabamaLawFaq } from "./faqs";
import type { ServiceSlug } from "./services";

/**
 * Long-form page content for the five service pages and the two guides.
 * Copy is adapted from the company's current site. Two rules were applied
 * throughout: a roofing contractor in Alabama cannot negotiate a claim, so the
 * site never says "we handle your claim"; and nothing promises an approval.
 */

export type PointGroup = {
  title: string;
  lead?: string;
  items: { lead: string; text: string }[];
};

export type ProseBlock = {
  title: string;
  paragraphs: string[];
  /** Optional photo set under the heading on wide screens. */
  image?: PhotoKey;
  caption?: string;
};

export type LongPage = {
  slug: string;
  path: string;
  /** Short name for breadcrumbs and links. */
  name: string;
  h1: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  image: PhotoKey;
  /** Slate caption under the opening photo. Only published facts. */
  caption: string;
  intro: { title: string; paragraphs: string[] };
  points?: PointGroup[];
  steps?: { title: string; lead?: string; items: { title: string; text: string }[] };
  prose?: ProseBlock[];
  faqs: Faq[];
  faqTitle?: string;
  cta: { title: string; lead?: string };
  /** Kept for reference; the page no longer shows a related-pages list (removed 6 December 2026). */
  related?: { label: string; href: string }[];
  /** One quiet line under the intro that points to a guide, e.g. the repair-or-replace guide from the two pages it decides between. */
  guide?: { lead: string; label: string; href: string };
  /** Set for the four services so the page carries Service JSON-LD. */
  serviceSlug?: ServiceSlug;
};

const call = "(334) 318-7255";

export const longPages: Record<string, LongPage> = {
  "roof-replacements": {
    slug: "roof-replacements",
    guide: { lead: "Not sure a full replacement is what you need?", label: "See how we decide between a repair and a replacement", href: "/repair-or-replace" },
    path: "/roof-replacements",
    name: "Roof replacement",
    serviceSlug: "roof-replacements",
    h1: "Roof replacement in Alabama, done in a day",
    lead: "When a repair will not do, we tear off to the decking and rebuild to manufacturer spec. Most homes are finished in a single day, with your landscaping protected and the site left spotless.",
    metaTitle: "Roof Replacement in Alabama | Precision Roofing",
    metaDescription:
      "Full roof replacement across Alabama by a CertainTeed certified contractor. Most homes done in a day. Free inspection, written estimate, financing available.",
    image: "proj-brick-twostory-aerial",
    caption: "Completed architectural shingle replacement on a two-story brick home, Alabama.",
    intro: {
      title: "A new roof, built to last",
      paragraphs: [
        "Your roof is the single most important protective system on your home. When age, storm damage or years of Alabama heat have taken their toll, a full replacement is the smartest long-term investment you can make.",
        "Every replacement is a complete tear-off and rebuild done to manufacturer spec. As a CertainTeed certified installer, we build with architectural shingles, proper underlayment and ventilation, and careful flashing details that keep water out for the long haul.",
        "We replace roofs across Montgomery, Birmingham, Huntsville, Auburn and Opelika, and Baldwin County, with most homes finished in a single day.",
      ],
    },
    points: [
      {
        title: "A complete roof system, not just shingles",
        items: [
          { lead: "Full tear-off", text: "We strip every old layer down to the decking. No shortcuts, and no roof-overs that trap heat and hide rot." },
          { lead: "Decking inspection and repair", text: "Once the roof is open we check every sheet of decking and replace anything soft or water-damaged, so the new roof sits on a solid foundation." },
          {
            lead: "Underlayment, ice and water barriers, ventilation",
            text: "The parts you never see are what make a roof last in Alabama heat and humidity: synthetic underlayment, sealed valleys and penetrations, and balanced attic ventilation that protects your shingles and your power bill.",
          },
          { lead: "CertainTeed architectural shingles", text: "Shingles engineered for southern weather, installed to the manufacturer's exact spec, which is what keeps your material warranty good." },
          { lead: "Cleanup and walkthrough", text: "A magnetic nail sweep of your yard and driveway, debris hauled off, and a final walkthrough with photos of the finished roof." },
        ],
      },
    ],
    steps: {
      title: "From inspection to installed, usually in one day",
      items: [
        { title: "Free inspection", text: "We look at the whole roof, photograph everything, and tell you honestly whether you need a replacement or just a repair." },
        { title: "Clear written estimate", text: "Itemized pricing, shingle and color choices, and financing options, all decided before any work begins." },
        { title: "Build day", text: "Our crew tears off, rebuilds and installs to spec. Most homes are finished in a single day." },
        { title: "Walkthrough and warranty", text: "A final inspection together, full photo documentation, and your warranty paperwork in hand." },
      ],
    },
    prose: [
      {
        title: "What a new roof costs in Alabama",
        paragraphs: [
          "Every roof is different, but the price comes down to four things: the size and pitch of the roof, the shingle line you choose, how many layers have to come off, and the condition of the decking underneath. We give you an itemized written estimate up front. The number we quote is the number you pay unless we find hidden damage, and if we do, we photograph it and talk it through with you before touching a thing.",
          "Two things make it easier. If your roof failed from storm or hail damage, your insurance may owe you a roof, and we document the damage and meet your adjuster so the claim is decided on complete evidence. And for every roof, financing can turn a big year into a manageable monthly payment.",
        ],
      },
      {
        title: "Replacing an aging roof before it fails",
        paragraphs: [
          "Not every roof we replace was hit by hail. A lot of the homes we work on across Alabama are simply wearing out the honest way: an architectural shingle roof that went on 15 to 30 years ago, has baked through decades of heat and humidity, and is getting close to the end of its life even though it is not leaking yet.",
          "Replacing a roof like that on your own schedule beats replacing it after a failure every single time. You pick the season instead of tarping in a downpour. Water never reaches your decking, insulation or ceilings. And you shop calmly instead of paying storm-season prices with a bucket in the hallway. If your roof is in that 15 to 30 year window, curling at the edges, shedding granules into the gutters, or patched more than once, it has earned a free look.",
          "If we get up there and the roof honestly has a few good years left, that is exactly what we will tell you. We put it in writing with photos, and you call us when it is time. Plenty of folks do.",
        ],
      },
      {
        title: "The Precision standard on every tear-off",
        image: "proj-crew-tearoff-aerial",
        caption: "Our crew mid tear-off, landscaping covered, decking exposed for inspection.",
        paragraphs: [
          "A roof fails at the details you cannot see from the street, so that is where we put the care. On every tear-off our crew inspects the decking board by board and replaces anything soft before a single shingle goes down. We run manufacturer-spec underlayment across the whole deck, rework the flashing at chimneys, walls, valleys and pipe boots instead of reusing tired metal, and nail every shingle to CertainTeed's specified pattern, because nail placement is the difference between a roof that shrugs off wind and one that peels.",
          "While we are up there we check your attic ventilation. Poor airflow cooks shingles from underneath in an Alabama summer and can quietly shorten a new roof's life by years, so if your intake or exhaust is not right, we will show you and fix it as part of the job.",
          "On the ground your property gets treated like our own: landscaping, AC units and driveways protected before tear-off starts, debris contained as we go, and a magnet sweep of the yard for nails before we leave. The job ends with a final walkthrough and a set of photos of the finished work, including the details under the shingles you would never see otherwise. It is loud for a day, and the disruption ends with the daylight.",
        ],
      },
    ],
    faqs: [
      { q: "How long does a roof replacement take?", a: "Most Alabama homes are completed in a single day. Larger or more complex roofs may take two, and we give you a clear, realistic timeline before we ever start." },
      {
        q: "What affects the cost of a roof replacement in Alabama?",
        a: "Roof size and pitch, the shingle line you choose, how many layers need tearing off, and whether any decking needs replacing once we open it up. Every estimate is free, written and itemized, so there are no surprises on build day.",
      },
      { q: "Do you offer financing for a new roof?", a: "Yes. Financing options are available so a needed roof does not have to wait on a lump sum. Ask during your free inspection and we will walk you through the choices." },
      {
        q: "Will insurance pay for my roof replacement?",
        a: "If the roof failed from sudden storm or hail damage, your homeowners policy may cover it. We photograph the damage and meet your adjuster on the roof so the decision is made on complete evidence; the claim itself stays yours. If the roof is simply worn out from age, that is typically not covered, and we will give you honest numbers and financing options instead.",
      },
      {
        q: "How long does a roof last in Alabama heat and humidity?",
        a: "A well-installed architectural shingle roof typically gives you 20 to 30 years here, but Alabama is hard on roofs: summer heat bakes shingles, humidity works on the decking, and storm seasons test every seam. Ventilation is the quiet factor most folks miss. A properly vented attic can add years of life, which is why we check yours on every replacement.",
      },
      {
        q: "Can I stay in my house during the replacement?",
        a: "Yes, and most of our homeowners do. It is loud for a day, roughly like a heavy hailstorm overhead, and we will tell you honestly which rooms will feel it most. We protect everything outside, keep the site contained, and are gone by evening on most homes.",
      },
      {
        q: "Should I replace my skylights at the same time?",
        a: "Usually, yes. Skylight seals age at the same rate as the roof around them, and replacing them during the roof job costs a fraction of doing it later, because the flashing gets rebuilt while everything is already open. If your skylights are newer, we will flash around them properly and tell you they are fine.",
      },
      {
        q: "What about the trees over my roof?",
        a: "Trees and roofs can get along, but leaf buildup holds moisture against shingles and clogs valleys and gutters, which shortens roof life. During your free inspection we will point out any limbs worth trimming and any spots where debris is already doing damage.",
      },
    ],
    faqTitle: "Roof replacement questions",
    cta: { title: "Ready for a new roof?", lead: "Free inspection, itemized written estimate, and an honest answer about whether you need one at all." },
    related: [
      { label: "How we decide between repair and replacement", href: "/repair-or-replace" },
      { label: "Financing a new roof", href: "/financing" },
      { label: "Our finished roofs", href: "/projects" },
    ],
  },

  "roof-repairs": {
    slug: "roof-repairs",
    guide: { lead: "Wondering whether a repair will hold?", label: "See how we decide between a repair and a replacement", href: "/repair-or-replace" },
    path: "/roof-repairs",
    name: "Roof repair",
    serviceSlug: "roof-repairs",
    h1: "Roof repair in Alabama, done right the first time",
    lead: "Leaks, missing shingles, storm damage. We find the real source of the problem and fix it to spec, before a small issue turns into an expensive one.",
    metaTitle: "Roof Repair in Alabama | Leaks and Storm Damage",
    metaDescription: "Roof leak and emergency repairs by a licensed, insured Alabama roofer. Free inspection with photos and a written estimate. Call " + call + ".",
    image: "proj-gray-rear-patio",
    caption: "New shingles over a rear patio roof, Alabama.",
    intro: {
      title: "Repairs done right, the first time",
      paragraphs: [
        "Not every roofing problem calls for a full replacement. A fast, expert repair can stop a leak, restore protection and add years to the life of your existing roof, for a fraction of the cost.",
        "Our crews track down the real source of the problem, not just the symptom, and fix it to manufacturer spec. We document everything with clear photos, explain exactly what we found in plain English, and leave your roof watertight and your property spotless.",
      ],
    },
    points: [
      {
        title: "The repairs Alabama roofs need most",
        items: [
          {
            lead: "Roof leaks",
            text: "Water stains on a ceiling rarely sit right under the hole. We trace the water back to where it actually got in, whether that is a cracked pipe boot, failed sealant or a lifted shingle, and fix the source, not the symptom.",
          },
          {
            lead: "Missing or damaged shingles",
            text: "Alabama wind and summer storms lift, crease and tear shingles. We match your existing shingle as closely as the product allows and secure the courses around it so the same spot does not give you trouble again.",
          },
          {
            lead: "Flashing, valleys and chimneys",
            text: "Most mystery leaks start where the roof meets something else: chimneys, walls, skylights and valleys. We reset or replace flashing the way the manufacturer intended, instead of smearing on caulk that gives out in a season.",
          },
          {
            lead: "Storm & hail damage",
            text: "After a storm, damage can be spread out and hard to spot from the ground. If it is isolated, we repair it and you are done. If it is widespread, you may have an insurance claim, and we document it so you can decide.",
          },
        ],
      },
    ],
    steps: {
      title: "Our repair process",
      items: [
        { title: "Free inspection", text: "We look over the whole roof, not just the problem spot, and photograph everything we find." },
        { title: "Honest recommendation", text: "If a repair solves it, that is what we quote. You get a clear written estimate before any work starts." },
        { title: "Repair to spec", text: "Materials matched to your roof, installed to manufacturer spec by our own crew." },
        { title: "Proof and cleanup", text: "Before-and-after photos of the completed repair, and a spotless yard when we leave." },
      ],
    },
    prose: [
      {
        title: "What roof repair costs in Alabama",
        paragraphs: [
          "Repair pricing comes down to a few things: the size of the damaged area, the pitch and height of your roof, the materials needed to match what is there, and whether the decking underneath took on water. A simple shingle repair costs a small fraction of a replacement. Repairs that get into decking or a lot of flashing work cost more, and we will tell you why before we touch a thing.",
          "Our promise: the inspection is free, the estimate is written and transparent, and we will not talk you into a replacement you do not need. If your roof is getting close to the end of its life, we will show you honest numbers for both options, financing included, and let you make the call.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does roof repair cost in Alabama?",
        a: "Most common repairs, like replacing missing shingles, resealing flashing or patching a small leak, cost far less than a replacement. The price depends on the size of the damaged area, the pitch and height of your roof, and whether the decking needs work. Every job starts with a free inspection and a written estimate, so you know the exact price before we start.",
      },
      { q: "How fast can you get to a leaking roof?", a: "Active leaks go to the front of the line. Call and we tell you straight away when we can be there, and we walk you through protecting the inside of your home in the meantime." },
      {
        q: "Will you try to sell me a whole new roof?",
        a: "No. If a repair will truly solve the problem, that is exactly what we recommend. We only bring up replacement when a repair no longer makes financial sense, and we show you the photos so you can see it for yourself.",
      },
      {
        q: "Is storm or hail damage a repair or an insurance claim?",
        a: "It depends on how far the damage goes. A few wind-lifted shingles are usually a simple repair. Widespread hail bruising usually means an insurance claim is worth filing. We photograph everything and meet your adjuster on the roof; the decision to file, and the claim itself, stay with you.",
      },
    ],
    faqTitle: "Roof repair questions",
    cta: { title: "Got a leak or storm damage?", lead: "Free inspection, photos of every finding, and a repair quote when a repair will do." },
    related: [
      { label: "Repair or replace? How we decide", href: "/repair-or-replace" },
      { label: "Storm & hail damage", href: "/storm-damage" },
    ],
  },

  "storm-damage": {
    slug: "storm-damage",
    path: "/storm-damage",
    name: "Storm & hail damage",
    serviceSlug: "storm-damage",
    h1: "Storm & hail damage repair and insurance claim help in Alabama",
    lead: "Storm just rolled through? Get a free, honest damage inspection from a local, licensed crew. If the damage is worth a claim, we document every bit of it and meet your adjuster on the roof so nothing legitimate gets missed. The claim stays yours.",
    metaTitle: "Storm & Hail Damage Roofing and Claim Help in Alabama",
    metaDescription: "Free storm and hail damage inspections in Alabama with photo documentation for your claim. We meet your adjuster on the roof. Call " + call + ".",
    image: "svc-insurance-photo2",
    caption: "New architectural shingles after storm damage, Alabama.",
    intro: {
      title: "After the storm, before the leak",
      paragraphs: [
        "Alabama takes a beating: spring hail, summer thunderstorms, tropical remnants off the Gulf. Most storm damage cannot be seen from the ground. Hail bruises shingles without tearing them, and wind lifts edges that let water creep in slowly for months.",
        "Our crews inspect the whole roof system, from shingles and flashing to vents and gutters, and photograph everything. If the damage is minor, we repair it and you are done. If it is widespread, you likely have a claim worth filing, and you file it with our documentation in hand.",
      ],
    },
    points: [
      {
        title: "How to tell your roof took damage",
        items: [
          { lead: "From the ground", text: "Shingles in the yard or gutters, granules piling up at downspout exits, dented gutters or window screens, dinged siding or AC fins. If hail hit those, it hit your roof too." },
          { lead: "Up top, which you should leave to us", text: "Hail bruising (soft, dark spots where the granules got knocked away), creased or lifted shingles from wind, cracked pipe boots and bent flashing. None of these leak on day one, but every one of them leaks eventually." },
          { lead: "Inside the house", text: "New ceiling stains, damp attic insulation, or daylight through the roof decking mean water is already getting in. Call us the same day." },
          { lead: "Neighbors getting new roofs", text: "Hail does not skip houses. If out-of-town storm chasers are knocking on your door, get a second opinion from a local, licensed Alabama company that will still be here in five years." },
        ],
      },
    ],
    steps: {
      title: "From storm to restored, step by step",
      items: [
        { title: "Free inspection", text: "We inspect and photograph the entire roof system, documenting every mark the storm left." },
        { title: "Honest verdict", text: "Minor damage? We quote a repair. Widespread damage? We walk you through what a claim involves, and you decide whether to file." },
        { title: "Adjuster meeting", text: "We meet your adjuster on the roof and walk through what we found so nothing legitimate gets missed. You keep control of the claim." },
        { title: "Roof restored", text: "Repair or full replacement to manufacturer spec. CertainTeed materials, our own crews, spotless cleanup." },
      ],
    },
    prose: [
      {
        title: "Documentation wins claims",
        paragraphs: [
          "Claims do not usually get underpaid because adjusters are unfair. They get underpaid because damage goes undocumented. Hail bruising that is invisible from the ground, wind-creased shingles that look fine until you lift them, flashing damage hidden behind gutters: if it is not photographed and written into the scope, it does not get paid.",
          "Our inspection produces a photo record of every slope, penetration and accessory: roof, vents, flashing, gutters, screens and siding, plus a written scope of work in the format carriers expect. That is what we bring to the adjuster meeting, and you typically pay only your policy deductible, which your policy sets, not us.",
        ],
      },
      {
        title: "How we help while staying inside Alabama law",
        paragraphs: [
          "Here is something a lot of roofers will not tell you: in Alabama, a roofing contractor cannot legally negotiate your insurance claim for you. The claim belongs to you. A contractor who promises to fight your insurance company or get your claim approved is promising something the law does not let a roofer do, and that is exactly the kind of talk that gives storm work a bad name.",
          "So here is what we actually do, and it is plenty. We inspect and photograph every bit of damage before you ever call your carrier. We meet your adjuster on the roof and point out what we found, so the decision gets made on complete evidence. We explain the estimate line by line in plain English so you know exactly what is covered. And once the scope is approved, we build the roof to that scope and document the finished work. If legitimate damage turns up mid-job, we document that too so you can request the supplement.",
          "You make every decision. You never sign your claim over to us, and you should not sign it over to anybody. If a storm chaser has told you otherwise, come get a free second look from a local, licensed Alabama contractor and hear it straight.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does homeowners insurance cover hail damage in Alabama?",
        a: "In most cases standard policies cover sudden storm damage, including hail and wind, but your policy and your insurer decide. What matters is documenting the damage properly and filing within your policy's time limits. We photograph everything and meet your adjuster on the roof so nothing gets missed.",
      },
      {
        q: "How soon after a storm should I get an inspection?",
        a: "As soon as possible. Damage is not always visible from the ground, and small breaches let water in slowly. By the time a ceiling stain appears there may be months of hidden damage. Most policies also have filing deadlines. The inspection is free, so there is no reason to wait.",
      },
      { q: "What does a storm damage inspection cost?", a: "Nothing. Our storm inspections are free, with no obligation. You get an honest assessment either way. If your roof is fine, we will be glad to tell you so." },
      {
        q: "Will my insurance rates go up if I file a roof claim?",
        a: "Storm damage is generally treated as an act of God claim, which insurers handle differently than at-fault claims. Regional rates often adjust after major storms whether or not you file. We cannot promise what your insurer will do, but we can make sure your claim is documented properly.",
      },
      {
        q: "How do I avoid storm-chaser roofing scams?",
        a: "A few tells: an out-of-state truck, pressure to sign the day they knock, a promise to handle or fight your insurance claim, and an ask for a big deposit up front. A trustworthy roofer shows you photos of the actual damage, gives you a written estimate, encourages you to take your time, and is licensed in Alabama. We are glad to be your second opinion before you sign anything.",
      },
      {
        q: "Should I call my insurance company or a roofer first?",
        a: "Get the roof inspected first. If the damage does not justify a claim, you avoid filing one unnecessarily. If it does, you will file with photo documentation already in hand, which makes the whole process smoother and harder to undervalue.",
      },
      { q: "What does your insurance claim help cost me?", a: "Nothing extra. The inspection and documentation are free, and our job is quoted to the insurance scope of work. You typically pay only your policy deductible. Your policy sets that, not us." },
      {
        q: "What if my claim gets denied or lowballed?",
        a: "It happens, especially without good documentation. We provide detailed photos and a clear scope of work, meet the adjuster in person, and if something legitimate was missed we help you request a re-inspection with the evidence to back it up. We cannot promise an outcome; your insurer decides.",
      },
      {
        q: "How long do I have to file a storm damage claim in Alabama?",
        a: "Policies vary, but most give you a limited window, often one year from the storm date and sometimes less. Do not wait: damage gets harder to attribute to a specific storm as time passes. A free inspection now establishes the record.",
      },
      alabamaLawFaq,
    ],
    faqTitle: "Storm damage and insurance claim questions",
    cta: { title: "Think the storm got your roof?", lead: "Do not wait for the ceiling stain. Get a free storm damage inspection and an honest answer." },
    related: [
      { label: "Roof repair", href: "/roof-repairs" },
      { label: "Financing your deductible", href: "/financing" },
    ],
  },

  "metal-roofing": {
    slug: "metal-roofing",
    path: "/metal-roofing",
    name: "Metal roofing",
    serviceSlug: "metal-roofing",
    h1: "Metal roofing in Alabama, explained straight",
    lead: "We install both metal and architectural shingle roofs, so we have no dog in the fight. Here is the honest comparison, and how to tell which one your home and your plans actually call for.",
    metaTitle: "Metal Roofing in Alabama | Metal vs. Shingles",
    metaDescription: "Thinking about a metal roof in Alabama? We install metal and architectural shingles, so you get an honest comparison of cost, lifespan, heat, hail and resale.",
    image: "proj-gray-hip-metal-breezeway-topdown",
    caption: "Gray shingle hip roof with a standing seam metal breezeway roof, Alabama.",
    intro: {
      title: "The roofer who sells both can tell you the truth",
      paragraphs: [
        "A shingle-only company will talk you out of metal. A metal-only company will talk you into it. We install both systems to manufacturer spec, which means the recommendation you get from us is based on your roof, your budget and how long you plan to stay, not on what we happen to sell.",
        "Sometimes that answer is metal. Often, honestly, it is a quality architectural shingle. Either way you will see the real numbers for both, side by side, from one licensed Alabama contractor instead of two competing sales pitches.",
      ],
    },
    points: [
      {
        title: "Metal versus architectural shingles",
        items: [
          { lead: "Lifespan", text: "Metal is a 40 to 70 year roof. Architectural shingles give you 20 to 30 in Alabama conditions. If you are putting a roof on the house you plan to grow old in, that difference is the whole conversation." },
          {
            lead: "Upfront cost",
            text: "Metal typically runs two to three times the price of shingles installed. Over the life of the home it can come out cheaper because you buy one roof instead of two, but the bigger check still has to clear this year, and financing only softens that so far.",
          },
          {
            lead: "Alabama weather",
            text: "Both systems, installed right, handle our heat, humidity and storm seasons. Hail dents metal cosmetically but rarely breaks its seal, while hail can bruise shingles in ways that shorten their life. High wind favors standing seam metal, though a properly nailed architectural shingle is no slouch.",
          },
          { lead: "Heat and energy", text: "Metal reflects summer sun instead of soaking it up, which means cooler attics and often a little off the power bill. Attic ventilation matters as much as the surface, and we check it on every job either way." },
          {
            lead: "Looks and resale",
            text: "A crisp standing seam roof suits farmhouse, coastal and modern styles. Architectural shingles remain what most Alabama buyers expect to see, and a fresh shingle roof is one of the cleanest signals a house is well kept. Neither choice hurts resale when the work is done right.",
          },
        ],
      },
    ],
    prose: [
      {
        title: "Which one should you choose?",
        paragraphs: [
          "Metal makes sense when you plan to stay 20 or more years, when you want the last roof you will ever buy, when energy performance matters to you, or when your home's style calls for it. It is a premium product and it earns its price over decades, not overnight.",
          "Shingles win when the budget is real, when you may sell within ten years, or when the neighborhood look matters. A CertainTeed architectural shingle roof installed to spec is a genuinely excellent roof, and it is what we put on most Alabama homes, including for homeowners who asked us about metal first and appreciated hearing the honest math.",
          "Not sure? That is what the free consultation is for. We measure your actual roof, price both systems on it, and walk you through the numbers with no pressure in either direction.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a metal roof loud when it rains?",
        a: "Not the way people picture. That tin-roof drumming comes from metal over open framing, like a barn or a porch. A residential metal roof goes over solid decking and underlayment, which absorbs the sound. Inside the house, rain on metal is about as loud as rain on shingles.",
      },
      {
        q: "Can you put a metal roof on an older home?",
        a: "Usually, yes. Metal is lighter than most shingle systems, so weight is rarely the issue. What matters is the condition of the decking and the framing underneath, which we inspect before quoting anything.",
      },
      {
        q: "Does a metal roof lower my home insurance in Alabama?",
        a: "It can help, and it is worth a call to your agent before you decide. Some Alabama insurers offer credits for impact-resistant roofing. We will not promise a specific discount, because your carrier sets that, but we will give you the product documentation your agent needs to check.",
      },
      {
        q: "What is the difference between standing seam and exposed fastener metal?",
        a: "Standing seam hides the fasteners under raised ribs, so there are no screw heads exposed to the weather. It costs more and lasts longer with less maintenance. Exposed fastener panels are screwed straight through the metal, cost less up front, and need the fasteners checked and eventually resealed over the years. We install both.",
      },
      {
        q: "Do metal roofs get hotter in the Alabama sun?",
        a: "The opposite, usually. Metal reflects more of the sun's heat than dark shingles absorb, and lighter colors amplify the effect. Many homeowners see cooler attics and a little relief on summer cooling bills.",
      },
    ],
    faqTitle: "Metal roofing questions",
    cta: { title: "Metal or shingle? See both prices.", lead: "One free consultation, both systems priced on your actual roof, and an honest recommendation. No pressure either direction." },
    related: [
      { label: "Roof replacement", href: "/roof-replacements" },
      { label: "Financing", href: "/financing" },
    ],
  },

  financing: {
    slug: "financing",
    path: "/financing",
    name: "Financing",
    h1: "Roof financing in Alabama",
    lead: "A roof is rarely a purchase you planned for. Payment plans exist so a damaged roof does not sit and get worse while you save up. We go over the options during your free estimate. Financing is an option, never a requirement.",
    metaTitle: "Roof Financing in Alabama | Precision Roofing",
    metaDescription: "Payment plans for roof replacement, repair and storm work across Alabama, explained in plain terms during your free estimate.",
    image: "proj-brick-ranch-tan-aerial",
    caption: "Tan shingle replacement on a brick ranch home, Alabama.",
    intro: {
      title: "A protected home should not wait on a lump sum",
      paragraphs: [
        "Every homeowner deserves a safe, protected home without financial stress. That is why we offer payment options to fit a range of budgets and credit situations, whether you are investing in a full replacement, a storm damage repair or a new metal roof.",
        "Ask us about current plans and terms during your free, no-obligation inspection and estimate. We show you what the monthly number would actually be before you commit to anything.",
      ],
    },
    steps: {
      title: "How roof financing works",
      items: [
        { title: "Free inspection first", text: "Before anyone talks about money we get on your roof and look at the whole thing. You get photos of what we find and a straight answer about repair or replacement." },
        { title: "A written estimate", text: "We put the scope and the price in writing. No surprise line items later, and no pressure to decide while we are standing in your driveway." },
        { title: "Pick a payment plan", text: "If you would rather spread the cost out, we walk you through the plans available for your situation and what the monthly payment would look like." },
        { title: "Approval and scheduling", text: "Once you are approved and give us the go-ahead, we get you on the schedule." },
      ],
    },
    prose: [
      {
        title: "Should you finance a roof?",
        paragraphs: [
          "Waiting is what costs people money. Water that gets past a few missing shingles does not stay in the attic. It finds decking, then insulation, then drywall, and a job that started as a roof repair turns into a full replacement plus interior work. Getting the roof handled on a monthly payment is almost always cheaper than getting it handled after the ceiling stains show up.",
          "Financing is also worth a look when you are dealing with a claim. Your insurance may cover most of a storm or hail damage replacement, but you are still responsible for your deductible, and sometimes for upgrades your policy will not pay for. A payment plan can cover that gap so you are not out of pocket all at once.",
          "To be plain with you: financing is an option, not a requirement, and it is not right for everybody. If paying outright makes more sense for your family, we will tell you so.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you offer financing for a new roof in Alabama?",
        a: "Yes. We offer financing on roof replacements, roof repairs and storm damage work for homeowners across Alabama. We go over the plans available to you during your free estimate, so you can see the monthly number before you commit to anything.",
      },
      {
        q: "What credit score do I need to qualify?",
        a: "There is no single cutoff. We work with financing options built for a range of credit situations, so a less than perfect score does not automatically rule you out. Terms depend on the lender and on your situation, which is why we run through it with you directly instead of quoting numbers on a web page.",
      },
      { q: "How long does approval take?", a: "The application is short. We explain the current plans, terms and timing during the free estimate, so you know where you stand before any work is scheduled." },
      {
        q: "Can I finance just my insurance deductible?",
        a: "That is one of the most common reasons homeowners ask about payment plans. When insurance covers the bulk of a storm damage replacement, financing can cover the deductible and any upgrades your policy will not pay for. We show you exactly what your claim covers before you decide.",
      },
      { q: "Does financing cost me anything to ask about?", a: "Not a thing. The inspection is free, the written estimate is free, and walking through your payment options is part of that same visit. There is no obligation and no pressure." },
      { q: "Do you offer financing on repairs, or only full replacements?", a: "Both. A larger repair can qualify too. If a repair will genuinely solve your problem, that is what we are going to recommend, and we would rather help you finance the right job than sell you a bigger one." },
    ],
    faqTitle: "Financing questions",
    cta: { title: "Ask about financing at your free inspection", lead: "Written estimate first, then the real monthly number. No obligation." },
    related: [
      { label: "Roof replacement", href: "/roof-replacements" },
      { label: "Storm & hail damage", href: "/storm-damage" },
    ],
  },

  "repair-or-replace": {
    slug: "repair-or-replace",
    path: "/repair-or-replace",
    name: "Repair or replace?",
    h1: "Repair or replace? Here is how we decide",
    lead: "Not every roof problem needs a new roof. Here is exactly how we make the call, what each path costs, and our promise that the cheaper fix wins whenever it will truly do the job.",
    metaTitle: "Roof Repair or Replacement? An Honest Guide",
    metaDescription: "How Precision Roofing Alabama decides between a roof repair and a replacement, what each costs, and why the cheaper fix wins when it will do the job.",
    image: "proj-gray-ranch-aerial",
    caption: "A healthy architectural shingle roof on a brick ranch home, Alabama.",
    intro: {
      title: "If a repair will do, that is what we quote",
      paragraphs: [
        "A repair costs a small fraction of a replacement and can add years to the roof you already have. So when we inspect your roof, the first question is not how big a job we can sell. It is whether a repair will genuinely solve the problem. If it will, that is the quote you get, with photos showing exactly why.",
        "We only bring up replacement when a repair no longer makes financial sense, and when we do, we show you the evidence and honest numbers for both paths. No signing pressure on the first visit. Get other bids if you want them. A roof is a big decision and you should make it with clear eyes.",
      ],
    },
    points: [
      {
        title: "When a repair is enough",
        items: [
          {
            lead: "Wind lifted or tore off a handful of shingles",
            text: "If the damage is confined to one area and the surrounding shingles are still sound, we match the shingle and repair the spot. This is one of the most common calls we get after a thunderstorm, and it is almost always a repair.",
          },
          {
            lead: "A leak around a chimney, valley or pipe boot",
            text: "Most leaks are flashing problems, not roof problems. Reworking the flashing or replacing a cracked boot fixes the leak for a fraction of what a new roof costs. We track down the actual source, because a leak often shows up inside far from where the water gets in.",
          },
          {
            lead: "The roof is mid-life and healthy overall",
            text: "If your shingles have 10 or more good years left and the problem is isolated, a quality repair protects your investment without restarting the clock early. The repair customer of today is the replacement customer a decade from now.",
          },
        ],
      },
      {
        title: "When replacement makes financial sense",
        items: [
          {
            lead: "The repairs are starting to stack up",
            text: "When you are calling a roofer every season, the math changes. Several repairs on an aging roof can cost more than they return, because each fix buys less time on a system wearing out everywhere at once. We show you both numbers side by side, financing included.",
          },
          {
            lead: "Widespread storm or hail damage",
            text: "Hail bruising across multiple slopes is not a patch situation, and it is often worth an insurance claim. We document everything with photos and meet your adjuster on the roof while you stay in control of the claim.",
          },
          {
            lead: "The decking is going soft",
            text: "If water has been getting past the shingles long enough to rot the wood underneath, spot repairs are bandages on a structural problem. This is the one we will not sugarcoat, because waiting makes it more expensive every month.",
          },
          {
            lead: "Storm damage and plain old age, together",
            text: "This is the trickiest call, and the one where you most need a contractor who is not chasing the biggest ticket. We will tell you plainly which part of the problem is storm-related, which part is wear, and what that means for a claim and for your wallet.",
          },
        ],
      },
    ],
    prose: [
      {
        title: "Second opinions are welcome here",
        paragraphs: [
          "A fair number of our inspections start with a homeowner who has already been told something by somebody else. A storm chaser said the whole roof has to go. An insurance claim came back denied. A quote from another company did not sit right. If that is you, bring us in for a free second look.",
          "We will get on the roof, photograph what we actually find, and give you a written, itemized picture of what needs doing and what does not. If the first opinion was right, we will say so. If it was not, you will have the photos to prove it.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my roof needs repair or full replacement?",
        a: "Age, extent and decking. A roof under 15 years old with isolated damage is almost always a repair. A roof past 20 years with problems on multiple slopes is usually replacement territory. And if the decking underneath has gone soft, replacement stops being optional. We inspect all three, photograph what we find, and give you a written recommendation with honest numbers.",
      },
      {
        q: "Will you give an honest opinion even if it means a smaller job for you?",
        a: "Yes, and it is not charity, it is good business. A homeowner we saved from an unnecessary replacement tells their neighbors, and their neighbors call us when their roofs really are done. We put every recommendation in writing with photos.",
      },
      {
        q: "A storm chaser told me I need a whole new roof. Should I believe them?",
        a: "Get a second opinion before you sign anything, from us or from any local, licensed contractor. Some storm-chaser verdicts are accurate, and some are a sales quota talking. The tell is evidence: a legitimate recommendation comes with photos of specific damage on your specific roof.",
      },
      {
        q: "My insurance claim was denied. Is it worth a second look?",
        a: "Often, yes. Claims usually get denied or underpaid because damage went undocumented, not because the damage is not there. We inspect for free, and if we find legitimate storm damage the first inspection missed, you will have the photo evidence to request a re-inspection. If the denial was fair, we will tell you that too.",
      },
      {
        q: "Can you match new shingles to my existing roof?",
        a: "Usually, yes. We identify the manufacturer, line and color of your existing shingles and match as closely as the product allows. On an older roof, sun-faded shingles mean the match will not be invisible on day one, and we will show you honestly how close we can get before you decide.",
      },
    ],
    faqTitle: "Repair or replace questions",
    cta: { title: "Get the straight answer", lead: "Free inspection, written findings with photos, and an honest recommendation either way." },
    related: [
      { label: "Roof repair", href: "/roof-repairs" },
      { label: "Roof replacement", href: "/roof-replacements" },
    ],
  },
};

export const longPage = (slug: string): LongPage => {
  const page = longPages[slug];
  if (!page) throw new Error("Unknown long page: " + slug);
  return page;
};
