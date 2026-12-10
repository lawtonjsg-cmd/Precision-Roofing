import type { Faq } from "./faqs";
import { alabamaLawFaq } from "./faqs";
import type { LongPage } from "./pages";

/**
 * The six topic pages added 9 December 2026 from the keyword research in
 * docs/seo: insurance claims, roof cost, FORTIFIED, commercial, emergency
 * repair and the FAQ hub. They render through the same LongPageView as the
 * service pages. Every fact is one the company already publishes, or is cited
 * to fortifiedhome.org and strengthenalabamahomes.com as read on 9 December
 * 2026. No dollar figures for roofs are published because the company has
 * published none; no claim outcome is promised anywhere.
 */

const call = "(334) 318-7255";

export const topicPages: Record<string, LongPage> = {
  "insurance-claims": {
    slug: "insurance-claims",
    path: "/insurance-claims",
    name: "Insurance claims",
    h1: "Roof insurance claims in Alabama: what we do, and what the law lets a roofer do",
    guide: { lead: "Not sure yet whether the storm did real damage?", label: "Start with the storm and hail damage page", href: "/storm-damage" },
    lead: "Hail or wind took a bite out of your roof and you are wondering whether to call your insurer, a roofer, or both. Here is how a roof claim actually runs in Alabama, what a roofing contractor is and is not allowed to do, and exactly what Precision Roofing does to put complete evidence in front of your adjuster.",
    metaTitle: "Roof Insurance Claims in Alabama | How It Works",
    metaDescription: "How a roof insurance claim works in Alabama, what a roofer can and cannot do under state law, and how we document hail and wind damage for your adjuster.",
    image: "svc-insurance-photo2",
    caption: "New architectural shingles after storm damage, Alabama.",
    intro: {
      title: "What a roofer can and cannot do in Alabama",
      paragraphs: [
        "In Alabama, a roofing contractor cannot legally negotiate your insurance claim for you. The claim belongs to you, the policyholder. A roofer who promises to fight your insurance company, get your claim approved or waive your deductible is promising something the law does not let a roofer do, and that is exactly the kind of talk that gives storm work a bad name.",
        "What a roofer can do is plenty. We inspect and photograph every bit of damage before you ever call your carrier. We meet your adjuster on the roof and point out what we found, so the decision gets made on complete evidence rather than a quick look from a ladder. We explain the estimate line by line in plain English. And once the scope is approved, we build the roof to that scope and document the finished work. You make every decision, and you never sign your claim over to us or to anybody.",
      ],
    },
    steps: {
      title: "How a roof claim runs, step by step",
      items: [
        { title: "Free inspection first", text: "Before you call your carrier, we inspect and photograph the whole roof system. If the damage does not justify a claim, you avoid filing one unnecessarily. If it does, you file with the evidence already in hand." },
        { title: "You file the claim", text: "You call your insurer and open the claim. We give you the photo set and a written scope of work in the format carriers expect, and we tell you what to expect next." },
        { title: "Adjuster meeting", text: "Your insurer sends an adjuster. We meet them on the roof, walk through every mark the storm left, and answer their questions about the scope. You keep control of the claim throughout." },
        { title: "Roof built to the approved scope", text: "Once the scope is approved, we build to it with our own crews and document the finished work. If legitimate hidden damage turns up mid-job, we document that too so you can request a supplement." },
      ],
    },
    prose: [
      {
        title: "Documentation wins claims",
        paragraphs: [
          "Claims do not usually get underpaid because adjusters are unfair. They get underpaid because damage goes undocumented. Hail bruising that is invisible from the ground, wind-creased shingles that look fine until you lift them, flashing damage hidden behind gutters: if it is not photographed and written into the scope, it does not get paid.",
          "Our inspection produces a photo record of every slope, penetration and accessory: roof, vents, flashing, gutters, screens and siding, plus a written scope of work in the format carriers expect. That is what we bring to the adjuster meeting, and it is why our part of a claim costs you nothing extra. You typically pay only your policy deductible, which your policy sets, not us.",
        ],
      },
      {
        title: "What insurance usually covers, and what it does not",
        paragraphs: [
          "Standard homeowners policies generally cover sudden, accidental damage: hail, wind, a fallen limb. They generally do not cover wear and tear, so a roof that is simply old is not a claim, and we will tell you that honestly rather than help you file one that will be denied. Your policy and your insurer make the final call; we never promise an outcome.",
          "Two policy terms matter more than most homeowners realize. Replacement cost value pays what it costs to replace the roof today, less your deductible. Actual cash value subtracts depreciation for the roof's age, which on an older roof can leave you paying a large share yourself. Check your declarations page, or ask us to help you read it, before you decide to file.",
          "Most policies also set a window for filing after a storm, often a year and sometimes less, and damage gets harder to tie to a specific storm as time passes. A free inspection soon after a storm puts the date and the evidence on record.",
        ],
      },
      {
        title: "Insurance-restoration roofs on record",
        paragraphs: [
          "Four of the roofs documented on this site were completed through the homeowner's insurance after the claim was approved: a FORTIFIED replacement in Fairhope through Alfa, a second FORTIFIED replacement in Fairhope through State Farm after an eight-month claim, a Prattville home with its garage and outbuilding through State Farm, a Montgomery home through Allstate, and a Chelsea home through Auto-Owners. Each project page shows the roof from the air with the shingle and the carrier on record, and no customer name or street address.",
        ],
      },
    ],
    faqs: [
      alabamaLawFaq,
      {
        q: "Does homeowners insurance cover roof replacement in Alabama?",
        a: "Usually, when the roof failed from sudden storm damage such as hail or wind, and usually not when it is simply worn out from age. Your policy and your insurer decide. What matters is documenting the damage properly and filing within your policy's time limits. We photograph everything and meet your adjuster on the roof so nothing legitimate gets missed.",
      },
      {
        q: "Will insurance cover a 20- or 30-year-old roof?",
        a: "It depends on the cause and the policy. Storm damage to an older roof can still be covered, but many carriers switch older roofs to actual cash value, which subtracts depreciation and leaves you paying more of the cost. Some exclude cosmetic damage. Read your declarations page or ask us to walk through it with you before you file.",
      },
      {
        q: "Should I call my insurance company or a roofer first?",
        a: "Get the roof inspected first. If the damage does not justify a claim, you avoid filing one unnecessarily. If it does, you file with photo documentation already in hand, which makes the whole process smoother and harder to undervalue. The inspection is free.",
      },
      {
        q: "What if my roof claim is denied or lowballed?",
        a: "It happens, especially without good documentation. We provide detailed photos and a clear scope of work, meet the adjuster in person, and if something legitimate was missed we help you request a re-inspection with the evidence to back it up. We cannot promise an outcome; your insurer decides.",
      },
      {
        q: "Will my insurance rates go up if I file a roof claim?",
        a: "Storm damage is generally treated as an act of God claim, which insurers handle differently from at-fault claims. Regional rates often adjust after major storms whether or not you file. We cannot promise what your insurer will do, but we can make sure your claim is documented properly.",
      },
      {
        q: "What does your claim documentation cost me?",
        a: "Nothing extra. The inspection and the photo documentation are free, and our job is quoted to the insurance scope of work. You typically pay only your policy deductible. Your policy sets that, not us, and a roofer who offers to waive or absorb it is breaking the rules.",
      },
      {
        q: "How long do I have to file a storm damage claim in Alabama?",
        a: "Policies vary, but most give you a limited window, often one year from the storm date and sometimes less. Do not wait: damage gets harder to attribute to a specific storm as time passes. A free inspection now establishes the record.",
      },
      {
        q: "How do I spot a storm-chaser roofing scam?",
        a: "An out-of-state truck, pressure to sign the day they knock, a promise to handle or fight your insurance claim, an offer to cover your deductible, and an ask for a big deposit up front. A trustworthy roofer shows you photos of the actual damage, gives you a written estimate, encourages you to take your time, and is licensed in Alabama. We are glad to be your second opinion.",
      },
    ],
    faqTitle: "Roof insurance claim questions",
    cta: { title: "Think you have a claim?", lead: "Get the free inspection first. You will know whether it is a repair, a replacement or a claim worth filing, with the photos to prove it." },
    related: [
      { label: "Storm & hail damage repair", href: "/storm-damage" },
      { label: "Financing your deductible", href: "/financing" },
    ],
  },

  "roof-cost-alabama": {
    slug: "roof-cost-alabama",
    path: "/roof-cost-alabama",
    name: "Roof cost",
    h1: "How much does a new roof cost in Alabama?",
    guide: { lead: "Not sure you even need a new roof?", label: "Read how we decide between repair and replacement", href: "/repair-or-replace" },
    lead: "The honest answer is that nobody can tell you from the road, and anyone who does is guessing with your money. Here is what actually moves the number on an Alabama roof, how repair, replacement and metal compare, and how to get a real figure in writing for free.",
    metaTitle: "New Roof Cost in Alabama: What Drives the Price",
    metaDescription: "What decides the cost of a new roof in Alabama: size, pitch, layers, decking, shingle line, metal vs shingle. A free itemized estimate replaces guesswork.",
    image: "proj-crew-tearoff-aerial",
    caption: "Tear-off in progress on an Alabama home. What the decking looks like under the old shingles is one of the things no one can price from the street.",
    intro: {
      title: "Why no honest roofer quotes a price from the road",
      paragraphs: [
        "Two houses on the same street with the same square footage can come in thousands of dollars apart, because the price of a roof is mostly the things you cannot see from the curb: how steep it is, how many layers are already up there, what the decking looks like once the old shingles come off, how many valleys, dormers, chimneys and pipes have to be flashed, and which shingle line you choose.",
        "That is why every Precision Roofing job starts with a free inspection and ends with an itemized written estimate. The number on that estimate is the number you pay, unless hidden decking damage turns up on tear-off, which we photograph and show you before anything changes. We do not publish price lists or regional averages here because they would be made up for your roof.",
      ],
    },
    points: [
      {
        title: "What moves the number",
        items: [
          { lead: "Size and pitch", text: "Roofers measure in squares (100 square feet). A steep roof takes more material for the same footprint, is slower and more careful work, and needs more safety setup, so pitch moves the price as much as size does." },
          { lead: "Layers coming off", text: "Alabama homes sometimes carry two layers of shingles. Every layer adds tear-off labor and disposal, and we do not roof over an existing layer on a home because it hides the decking and voids most warranties." },
          { lead: "Decking condition", text: "Soft or rotted decking has to be replaced before anything goes down, and nobody knows how much until the old roof is off. We price decking by the sheet on the estimate so there is no surprise, and we photograph every board we replace." },
          { lead: "Complexity", text: "Valleys, dormers, chimneys, skylights and pipe penetrations each need flashing rebuilt properly. The five-dormer home we re-roofed in Pike Road is a good example of a roof that costs more per square than a plain gable." },
          { lead: "Shingle line and color", text: "A three-tab shingle costs less than an architectural shingle, which costs less than a designer or impact-rated line. We install CertainTeed Landmark and architectural systems most often and price the options side by side." },
          { lead: "Ventilation and accessories", text: "Ridge vent, pipe boots, drip edge, starter strip, ice-and-water barrier in the valleys: small lines on the estimate that decide how long the roof lasts. We itemize them rather than hide them." },
        ],
      },
    ],
    prose: [
      {
        title: "Repair, replacement and metal: the cost logic",
        paragraphs: [
          "A repair is almost always the cheaper first answer, and when a repair will solve the problem it is what we quote. Replacing missing shingles, resealing flashing or patching a small leak costs a fraction of a new roof. Repair stops making financial sense when the roof is near the end of its life and you would be paying to patch a surface that is failing everywhere at once; our repair-or-replace guide explains how we draw that line.",
          "A metal roof costs more up front than an architectural shingle roof and lasts longer. Whether that trade is worth it depends on how long you plan to keep the house, the hail risk where you live, and whether the look suits the home. Because we install both, we price both on the same inspection and give you a recommendation based on your roof, not our inventory.",
        ],
      },
      {
        title: "Paying for it: insurance, financing, direct",
        paragraphs: [
          "If the roof failed from sudden storm damage, your homeowners policy may cover the replacement, and you typically pay only your deductible. We document the damage and meet your adjuster on the roof; the claim stays yours, as Alabama law requires, and no outcome is ever promised. If the roof is simply worn out, that is not usually covered, and we say so rather than help you file a claim that will be denied.",
          "Financing is available for a range of credit situations, explained in plain terms during the free estimate. It is an option, not a requirement, and it covers deductibles as well as full replacements.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a new roof cost in Alabama?",
        a: "It depends on the size and pitch of the roof, how many layers come off, whether any decking needs replacing, how many valleys and penetrations need flashing, and the shingle line you choose. Nobody can quote it honestly from the street. Our inspection and itemized written estimate are free, and the figure on the estimate is the figure you pay unless hidden decking damage is found, which we photograph and show you first.",
      },
      {
        q: "How much should a roof on a 2,000 square foot house cost?",
        a: "Square footage of the house is only a starting point. A 2,000 square foot ranch with a low-pitch gable roof and a 2,000 square foot two-story with a steep, dormered roof can be very different jobs. The roof's own area in squares, its pitch, its layers and its complexity set the price, which is why we measure the roof rather than the floor plan.",
      },
      {
        q: "Why do roof estimates vary so much between companies?",
        a: "Three usual reasons: different materials (a three-tab shingle versus an architectural one, reused flashing versus new), different scope (whether decking, ventilation, starter strip and ice-and-water barrier are included or will show up as extras), and different overhead and insurance. Compare estimates line by line, ask what is excluded, and ask for proof of license and insurance.",
      },
      {
        q: "Is the cheapest roofing estimate a bad sign?",
        a: "Not always, but ask what is missing. A low estimate often leaves out decking replacement, new flashing, proper ventilation or disposal, and some are from storm chasers who will not be here when the roof leaks. A licensed Alabama contractor with an itemized estimate and documented local work is the safer comparison.",
      },
      {
        q: "Does a roof replacement add value to my home?",
        a: "A new roof removes one of the first objections a buyer or inspector raises and usually shows up in the sale, though the exact return depends on your market. In Alabama a FORTIFIED designation can also earn an insurance discount on the wind portion of the premium, which our FORTIFIED page explains.",
      },
      {
        q: "Do you offer financing for a new roof?",
        a: "Yes. Financing options are available so a needed roof does not have to wait on a lump sum. Ask during your free inspection and we will walk you through the choices.",
      },
    ],
    faqTitle: "Roof cost questions",
    cta: { title: "Want the real number for your roof?", lead: "Free inspection, itemized written estimate, and an honest answer about whether you need a new roof at all." },
    related: [
      { label: "Repair or replace? How we decide", href: "/repair-or-replace" },
      { label: "Financing", href: "/financing" },
    ],
  },

  "fortified-roof-alabama": {
    slug: "fortified-roof-alabama",
    path: "/fortified-roof-alabama",
    name: "FORTIFIED Roof",
    serviceType: "FORTIFIED Roof Installation",
    h1: "FORTIFIED Roof replacement in Alabama",
    guide: { lead: "Both FORTIFIED roofs on record are on the Eastern Shore.", label: "See our Baldwin County roofing page", href: "/baldwin-county" },
    lead: "A FORTIFIED Roof is a roof built and verified to the Insurance Institute for Business & Home Safety standard for keeping wind and water out. Precision Roofing has completed FORTIFIED roof replacements in Fairhope, and this page explains what the designation requires, what Alabama's grant and insurance discounts do, and how a FORTIFIED job runs.",
    metaTitle: "FORTIFIED Roof in Alabama | Grants, Discounts, Install",
    metaDescription: "What a FORTIFIED Roof is, what IBHS requires, how the Strengthen Alabama Homes grant and insurance discounts work, and our FORTIFIED roofs in Fairhope.",
    image: "proj-fairhope-fortified-tamko-desert-sand",
    caption: "FORTIFIED roof replacement in Fairhope, Alabama. TAMKO Titan XT shingles in Desert Sand, completed through Alfa Insurance.",
    intro: {
      title: "What FORTIFIED Roof means",
      paragraphs: [
        "FORTIFIED is a voluntary construction and re-roofing program from the Insurance Institute for Business & Home Safety (IBHS), the research body funded by insurers that tests roofs to failure in a wind tunnel. FORTIFIED Roof is the first of its three levels (Roof, Silver and Gold) and is designed to strengthen the roof system under almost any roof cover: shingles, metal or tile.",
        "The designation is not a shingle or a brand. It is a set of installation requirements, checked by a certified FORTIFIED evaluator who inspects the work and submits it for the designation certificate. A roofer who says a roof is \"FORTIFIED\" without that evaluation is using the word loosely. Ours were evaluated and designated.",
      ],
    },
    points: [
      {
        title: "What the standard requires",
        lead: "Summarized from fortifiedhome.org as read on 9 December 2026. The full standard is on that site.",
        items: [
          { lead: "A sealed roof deck", text: "The seams of the roof decking are sealed so that if wind strips the shingles, the house stays dry underneath. IBHS reports that a sealed deck can reduce water intrusion by up to 95 percent." },
          { lead: "Ring-shank nails in an enhanced pattern", text: "The decking is fastened with ring-shank nails at closer spacing than code minimum. IBHS testing found that 8d ring-shank nails at reduced spacing can double the uplift a roof deck withstands." },
          { lead: "Locked-down edges", text: "A wider drip edge and a fully adhered starter strip, so the eaves and rakes, where wind gets its first grip, stay put." },
          { lead: "Wind-rated roof cover", text: "Asphalt shingles must meet ASTM D3161 Class F or ASTM D7158 Class H; metal, tile and low-slope covers must be tested for the site's design pressures. An optional Hail Supplement adds impact ratings." },
          { lead: "Anchored attached structures and protected openings", text: "Carports and porches need engineered anchors, attic vents must resist wind-driven rain, and chimneys are braced. Some requirements apply only in hurricane-prone areas." },
          { lead: "Independent evaluation", text: "A certified FORTIFIED evaluator inspects before and during the work and documents it for the designation. The homeowner pays the evaluator's fee, which is separate from the roofing contract." },
        ],
      },
    ],
    prose: [
      {
        title: "Grants and insurance discounts in Alabama",
        paragraphs: [
          "Alabama runs the Strengthen Alabama Homes grant program through the Department of Insurance. As published on strengthenalabamahomes.com on 9 December 2026, the grant pays 100 percent of the cost of mitigation up to $10,000 for a FORTIFIED Roof on an owner-occupied, single-family primary residence in participating counties; Mobile and Baldwin counties have been in the program, and Jefferson, Tuscaloosa and Escambia counties were added starting 4 November 2025. Condominiums, townhomes, mobile homes and rentals are not eligible, the home must be insured and in good repair, and the homeowner must get an evaluation from a program-approved FORTIFIED evaluator and choose from program-qualified contractors. Check the grant award schedule on that site for current counties and openings; the program is funded by the insurance industry, not the state budget.",
          "The same source states that homes with a FORTIFIED designation in Alabama receive discounts on the wind portion of their homeowners insurance premium, that admitted carriers must honor the designation certificate and give the discount, and that surplus-lines carriers are not obligated to. Ask your agent for the figure on your policy; we do not quote discount percentages because they vary by carrier.",
        ],
      },
      {
        title: "FORTIFIED roofs we have completed",
        paragraphs: [
          "Two of the roofs documented on this site are FORTIFIED, both in Fairhope on the Eastern Shore. The first is a TAMKO Titan XT roof in Desert Sand, completed through the homeowner's Alfa Insurance claim. The second is a CertainTeed Landmark roof in Pewter, completed through State Farm after an eight-month claim and coordination with city employees so every part of the job met local code. Both project pages show the finished roofs from the air with the specification on record.",
          "One of our Google reviews mentions the roof passing a third-party fortification inspection; the review is quoted word for word on the reviews page.",
        ],
      },
    ],
    steps: {
      title: "How a FORTIFIED job runs",
      items: [
        { title: "Free inspection and FORTIFIED estimate", text: "We inspect the roof, explain the FORTIFIED requirements for your home, and price the FORTIFIED roof beside a standard replacement so you can see the difference." },
        { title: "Evaluator and, if eligible, the grant", text: "You engage a certified FORTIFIED evaluator and, in a participating county, apply to Strengthen Alabama Homes. We supply the documents the program asks a contractor for." },
        { title: "Tear-off, sealed deck, enhanced nailing, locked edges", text: "Our crew builds the roof to the standard with the evaluator inspecting at the required stages, and photographs each stage for the record." },
        { title: "Designation certificate", text: "The evaluator submits the work for the FORTIFIED designation. You take the certificate to your insurance agent for the wind discount." },
      ],
    },
    faqs: [
      {
        q: "What qualifies as a FORTIFIED roof?",
        a: "A roof installed to the IBHS FORTIFIED Roof standard and verified by a certified FORTIFIED evaluator: sealed roof deck, ring-shank nails in the enhanced pattern, a wider drip edge with a fully adhered starter strip, a wind-rated roof cover, and the attic-vent, chimney and attached-structure requirements that apply to the home. The designation comes from the evaluation, not from the shingle brand.",
      },
      {
        q: "How much more does a FORTIFIED roof cost?",
        a: "The added cost is in sealing the deck, the extra fastening, the edge materials and the evaluator's fee, on top of a standard replacement. We price both on the same free inspection so you can see the difference for your roof. In participating counties the Strengthen Alabama Homes grant can pay up to $10,000 of the mitigation cost, and the insurance discount on the wind portion of the premium continues every year.",
      },
      {
        q: "Is a FORTIFIED roof worth it in Alabama?",
        a: "For a home you plan to keep, especially on the Gulf Coast or in the hail and tornado corridors through Central and North Alabama, usually yes: the sealed deck is what keeps the house dry when wind strips shingles, and the designation earns an insurance discount. A University of Alabama study cited by the state program found FORTIFIED homes sold for nearly 7 percent more. We will give you an honest comparison for your house.",
      },
      {
        q: "Who is eligible for the Strengthen Alabama Homes grant?",
        a: "As published on 9 December 2026: owners of a single-family, owner-occupied primary residence in a participating county, with homeowners insurance in force, the home in good repair and not for sale, and a passing evaluation from a program-approved FORTIFIED evaluator. Condos, townhomes, mobile homes and rentals are excluded. Counties and openings change; check the grant award schedule on strengthenalabamahomes.com.",
      },
      {
        q: "Can a metal roof be FORTIFIED?",
        a: "Yes. The standard accepts metal covers tested for the site's design pressures, on top of the sealed deck and enhanced attachment every FORTIFIED roof needs. We install both metal and shingle systems and can price a FORTIFIED version of either.",
      },
      {
        q: "Do you do FORTIFIED roofs outside Baldwin County?",
        a: "Yes. The standard applies anywhere, and the grant program has expanded to Jefferson, Tuscaloosa and Escambia counties. The two FORTIFIED roofs we have documented so far are in Fairhope; the process is the same in Montgomery, Birmingham, Huntsville or Lee County.",
      },
    ],
    faqTitle: "FORTIFIED Roof questions",
    cta: { title: "Thinking about a FORTIFIED roof?", lead: "Free inspection, a FORTIFIED estimate beside a standard one, and straight answers about the grant and the discount." },
    related: [
      { label: "Roof replacement", href: "/roof-replacements" },
      { label: "Roofers in Baldwin County", href: "/baldwin-county" },
    ],
  },

  "commercial-roofing": {
    slug: "commercial-roofing",
    path: "/commercial-roofing",
    name: "Commercial & church roofing",
    section: "services",
    serviceType: "Commercial Roofing",
    h1: "Commercial and church roofing in Alabama",
    lead: "Shingle and metal roofing for churches, small businesses and community buildings across Alabama, run with the same written scope, photo documentation and own-crew standard as our residential work. The largest roof documented on this site is a church in Opelika.",
    metaTitle: "Commercial & Church Roofing in Alabama | Precision Roofing",
    metaDescription: "Shingle and metal roofing for churches, small businesses and community buildings across Alabama, with an Opelika church on record. Free written scope.",
    image: "proj-opelika-church-burnt-sienna-aerial",
    caption: "CertainTeed Landmark, Burnt Sienna, on Fresh Oil Full Gospel Church, Opelika.",
    intro: {
      title: "What we take on",
      paragraphs: [
        "Our commercial work is steep-slope roofing: architectural shingle and metal systems on churches, sanctuaries and fellowship halls, small offices, shops, daycare and community buildings, and multi-building properties where the roofs are pitched like a home's. It is the same craft as our residential work at a larger scale, and it is what we have documented. We do not list flat-roof membrane systems here because we have not published that work.",
        "A commercial job adds scheduling and people. Services, business hours, parking and entrances have to keep working while the roof comes off, so we plan the staging with you, keep the grounds clean through the job, and photograph the work for your board, your property manager or your insurer.",
      ],
    },
    steps: {
      title: "How a commercial job runs",
      items: [
        { title: "Inspection and written scope", text: "We inspect every roof section, photograph the findings, and write an itemized scope you can take to a board, an owner or a carrier. Free, with no obligation." },
        { title: "Schedule around your operations", text: "We agree the staging, the hours and which entrances stay open, and we tell your people what to expect on build days." },
        { title: "Tear-off and install to spec", text: "Our own crews, CertainTeed or metal systems installed to the manufacturer's specification, decking replaced where it is soft, flashing rebuilt rather than reused." },
        { title: "Documentation and walkthrough", text: "Photos of the finished work, including the details under the shingles, and a walkthrough with whoever signs off for the building." },
      ],
    },
    prose: [
      {
        title: "A church roof on record",
        paragraphs: [
          "Fresh Oil Full Gospel Church in Opelika is the largest roof documented on this site: the sanctuary and fellowship building re-roofed in CertainTeed Landmark Burnt Sienna, with the grounds kept clean and the entrances clear through the job. The project page shows it from the air and from the road. The church's pastor left a Google review, quoted word for word on our reviews page.",
        ],
      },
    ],
    faqs: [
      {
        q: "What kinds of commercial roofs do you do?",
        a: "Steep-slope shingle and metal roofs on churches, small businesses, offices, daycare and community buildings, and multi-building properties. If your building has a flat membrane roof, tell us on the phone and we will say honestly whether it is work we do.",
      },
      {
        q: "Can you work around our services or business hours?",
        a: "Yes. We plan staging, hours and open entrances with you before the job starts. The Opelika church roof was done with the grounds kept clean and the entrances clear throughout.",
      },
      {
        q: "Do you handle insurance claims on commercial buildings?",
        a: "We document them the same way we do for homes: full photo record, written scope in the format carriers expect, and we meet the adjuster on the roof. The claim stays with the building's owner, as Alabama law requires, and no outcome is promised.",
      },
      {
        q: "Are you licensed and insured for commercial work?",
        a: "Precision Roofing Alabama LLC holds Alabama Home Builder license HB # 41012 and carries liability and workers' compensation coverage. We provide proof of both before any work begins.",
      },
    ],
    faqTitle: "Commercial roofing questions",
    cta: { title: "Need a roof on a church or a business?", lead: "Free inspection, written scope for your board or owner, and a crew that works around your doors." },
    related: [
      { label: "Metal roofing", href: "/metal-roofing" },
      { label: "Roof replacement", href: "/roof-replacements" },
    ],
  },

  "emergency-roof-repair": {
    slug: "emergency-roof-repair",
    path: "/emergency-roof-repair",
    name: "Emergency roof repair",
    section: "services",
    serviceType: "Emergency Roof Repair",
    h1: "Emergency roof repair in Alabama",
    guide: { lead: "Storm behind the leak?", label: "See how storm and hail damage repair works", href: "/storm-damage" },
    lead: `Water coming in right now, or a storm just took part of your roof? Call ${call}. Active leaks go to the front of the line, we tell you honestly when we can be there, and we walk you through protecting the inside of your home in the meantime.`,
    metaTitle: "Emergency Roof Repair in Alabama | Leaks and Storm Damage",
    metaDescription: `Active leak or storm damage in Alabama? Call ${call}. Leaks go to the front of the line, with honest timing, photos and a written repair quote.`,
    image: "proj-gray-rear-patio",
    caption: "A completed architectural shingle roof over a rear patio, Alabama.",
    intro: {
      title: "What to do in the next hour",
      paragraphs: [
        "Move or cover what is under the leak, put a bucket under a dripping ceiling, and if a ceiling is bulging with water, poke a small hole in the center of the bulge with a screwdriver so it drains into the bucket instead of bringing the drywall down. Turn off power to any fixture water is running near. Then call us.",
        "Do not get on the roof. Wet shingles are slick, storm-damaged decking can give way, and a fall is a far worse day than a leak. Photograph what you can see from the ground and inside the house; the photos help with any claim later.",
      ],
    },
    points: [
      {
        title: "What we do when we arrive",
        items: [
          { lead: "Stop the water", text: "We find the actual entry point, which is often not above the stain, and stop it: a temporary seal, a tarp over a torn section, or a same-visit repair when the damage is small enough." },
          { lead: "Inspect the whole roof", text: "A storm rarely damages one spot. We inspect every slope, the flashing and the penetrations and photograph everything, so you know the full picture before you decide anything." },
          { lead: "Tell you straight", text: "A repair quote in writing when a repair will do. If the damage is widespread, an honest explanation of what a replacement or an insurance claim would involve. The decision stays yours." },
        ],
      },
    ],
    prose: [
      {
        title: "When a tarp is the right call",
        paragraphs: [
          "A properly installed tarp is a legitimate emergency repair, not a brush-off. If a storm has opened the roof and more weather is coming, or if the damage is clearly a claim and the adjuster has not been out yet, a tarp keeps the house dry and preserves the evidence. We fasten tarps so they stay put in wind and we photograph the damage under them first.",
          "Our hours are Monday to Friday, 8 AM to 6 PM, and Saturday, 8 AM to 2 PM; we are closed Sunday. We do not advertise around-the-clock service because we would rather tell you honestly when we can be there than promise an hour we cannot keep. After a major hail or wind event we work the hardest-hit areas first and say so.",
        ],
      },
      {
        title: "Emergency repair by metro",
        paragraphs: [
          "We are based in Opelika, so Auburn, Opelika and Lee County get the fastest response. Montgomery and the River Region, the Birmingham metro, Huntsville and North Alabama, and Baldwin County are regular territory; the city pages for roof repair in each metro explain what we see on roofs there and show the documented work nearby.",
        ],
      },
    ],
    faqs: [
      {
        q: "How fast can you get to a leaking roof?",
        a: `Active leaks go to the front of the line. Call ${call} and we tell you honestly when we can be there, and how to protect the inside of the house until then. Lee County is fastest because it is home; the other metros depend on the day and the weather, and we say so.`,
      },
      {
        q: "Do you offer 24-hour emergency roof repair?",
        a: "We work Monday to Friday, 8 AM to 6 PM, and Saturday, 8 AM to 2 PM, and we would rather be straight about that than promise around-the-clock service we cannot deliver. Leave a message outside those hours and we call first thing. In the meantime, the steps at the top of this page keep the damage from spreading.",
      },
      {
        q: "What does an emergency roof repair cost?",
        a: "The inspection is free and the repair is quoted in writing before we start. Small repairs such as a cracked pipe boot, a few lifted shingles or resealed flashing cost far less than people fear. If storm damage is behind the leak and widespread, your homeowners policy may cover the work; we document it and you decide whether to file.",
      },
      {
        q: "Can I get my roof repaired with no money up front?",
        a: "The inspection and the written quote cost nothing. If the damage is storm-related your insurance may cover the repair less your deductible, and financing is available for repairs and replacements when a lump sum is not possible. We will walk through the options honestly rather than push the most expensive one.",
      },
      {
        q: "Should I call my insurance company or a roofer first?",
        a: "Stop the water first, then get the roof inspected. If the damage does not justify a claim, you avoid filing one unnecessarily. If it does, you file with photos already in hand. Our insurance claims page explains the process and what Alabama law lets a roofer do.",
      },
    ],
    faqTitle: "Emergency repair questions",
    cta: { title: "Water coming in?", lead: `Call ${call}. Leaks go to the front of the line, and we tell you honestly when we can be there.` },
    related: [
      { label: "Roof repair", href: "/roof-repairs" },
      { label: "Storm & hail damage", href: "/storm-damage" },
    ],
  },
};

/**
 * The FAQ hub: the questions with measurable search demand or a People-also-ask
 * presence in the SERPs read on 9 December 2026, grouped, each answer linking
 * the page that goes deeper. Only facts the company publishes.
 */
export type FaqGroup = { id: string; title: string; lead?: string; items: Faq[] };

export const faqHub: { title: string; metaTitle: string; metaDescription: string; lead: string; groups: FaqGroup[] } = {
  title: "Roofing questions Alabama homeowners ask",
  metaTitle: "Roofing Questions Answered for Alabama Homeowners",
  metaDescription: "Straight answers to the roofing questions Alabama homeowners ask most: roof life, warning signs, what to ask a roofer, cost, insurance and storms.",
  lead: "Straight answers, in plain English, to the questions we hear most on the phone and that Alabama homeowners type into Google. Where a question deserves a full page, the answer links to it.",
  groups: [
    {
      id: "life",
      title: "Roof life and warning signs",
      items: [
        {
          q: "How long does a roof last in Alabama?",
          a: "A well-installed architectural shingle roof typically gives you 20 to 30 years here, but Alabama is hard on roofs: summer heat bakes shingles, humidity works on the decking, and storm seasons test every seam. Ventilation is the quiet factor most folks miss; a properly vented attic can add years of life. Metal roofs last longer, at a higher cost up front.",
        },
        {
          q: "What are the signs I need a new roof?",
          a: "Shingles curling, cupping or missing; granules piling up at the downspouts; bald, shiny patches on shingles; daylight through the attic decking; ceiling stains that return after a repair; and a roof over about 20 years old with several of these at once. One or two of them on a younger roof usually means a repair. Our repair-or-replace guide explains how we draw the line.",
        },
        {
          q: "Should I repair or replace my roof?",
          a: "Repair when the problem is local and the rest of the roof has life left: a few lifted shingles, a cracked pipe boot, a failed flashing. Replace when the roof is failing everywhere at once and you would be paying to patch a surface that will keep failing. We show you the photos either way, and when a repair will do, that is what we quote.",
        },
        {
          q: "What does hail damage look like on a roof?",
          a: "Soft, dark bruises where granules were knocked away, often in a random pattern across a slope, with matching dents on gutters, vents, window screens and AC fins. It rarely tears a shingle, so it is almost never visible from the ground, and it leaks months later rather than the day of the storm. A free inspection after a hail event puts it on record.",
        },
      ],
    },
    {
      id: "choosing",
      title: "Choosing a roofer",
      items: [
        {
          q: "What should I ask before hiring a roofing contractor in Alabama?",
          a: "Ask for the Alabama license number and proof of liability and workers' compensation insurance, a written itemized estimate, the manufacturer certification for the shingles being installed, local references or documented local work, and who will actually be on the roof. Precision Roofing Alabama LLC holds Alabama Home Builder license HB # 41012, is a CertainTeed certified contractor, and shows its finished roofs with town and specification on the Work page.",
        },
        {
          q: "What should I not say to a roofing contractor?",
          a: "Do not say what your insurance approved before you have the contractor's own estimate, do not sign anything the day someone knocks, and do not sign over your insurance claim to anyone; in Alabama a roofer cannot legally negotiate it for you. Beyond that, be open: tell us about past leaks, past repairs and your plans for the house, because all three change the right recommendation.",
        },
        {
          q: "How do I avoid storm-chaser roofing scams?",
          a: "Watch for an out-of-state truck, pressure to sign the day they knock, a promise to handle or fight your insurance claim, an offer to cover your deductible, and a large deposit up front. A trustworthy roofer shows you photos of the actual damage, gives a written estimate, encourages you to take your time, and is licensed in Alabama. We are glad to be your second opinion before you sign anything.",
        },
        {
          q: "Do you use your own crews or subcontractors?",
          a: "Our own crews, led by the owners. Cary Dean or Will Thornton comes out for the inspection, and the crew that did the roofs on our Work page is the crew on yours.",
        },
      ],
    },
    {
      id: "cost",
      title: "Cost and paying for it",
      items: [
        {
          q: "How much does a new roof cost in Alabama?",
          a: "It depends on the size and pitch of the roof, how many layers come off, the condition of the decking, how many valleys and penetrations need flashing, and the shingle line you choose, which is why nobody can quote it honestly from the street. Our roof cost page explains each factor. The inspection and the itemized written estimate are free.",
        },
        {
          q: "Do you offer financing?",
          a: "Yes. Financing options are available for a range of credit situations so a needed roof does not have to wait on a lump sum, and they cover deductibles as well as full replacements. It is an option, not a requirement; ask during the free inspection.",
        },
        {
          q: "When is the cheapest time of year to replace a roof?",
          a: "Roofers are busiest right after spring storm season and in early fall, so late fall and winter often mean faster scheduling in Alabama, where mild winters allow installation most of the year. Our price is set by the roof, not the month, but a quieter calendar can mean a sooner build date.",
        },
        {
          q: "Is the roof inspection really free?",
          a: "Yes, completely free and with no obligation. We inspect the roof, photograph what we find, and hand you a written estimate. There is no charge whether you hire us or not.",
        },
      ],
    },
    {
      id: "storms",
      title: "Storms and insurance",
      items: [
        {
          q: "Does homeowners insurance cover roof replacement in Alabama?",
          a: "Usually, when the roof failed from sudden storm damage such as hail or wind, and usually not when it is simply worn out from age. Your policy and your insurer decide, and older roofs may be paid at actual cash value. Our insurance claims page explains how a claim runs and what Alabama law lets a roofer do.",
        },
        {
          q: "Can you negotiate my insurance claim for me?",
          a: "No, and no Alabama roofer legally can. The claim belongs to you. What we do is document the damage thoroughly, meet your adjuster on the roof to walk through it, and give you a written scope so you can compare it with the adjuster's. You make every decision, and you should never sign your claim over to anybody.",
        },
        {
          q: "How soon after a storm should I get an inspection?",
          a: "As soon as possible. Damage is not always visible from the ground, and small breaches let water in slowly. By the time a ceiling stain appears there may be months of hidden damage, and most policies have filing deadlines. The inspection is free, so there is no reason to wait.",
        },
        {
          q: "What should I do about a roof leak right now?",
          a: "Cover what is under it, drain a bulging ceiling into a bucket with a small hole in the center of the bulge, stay off the roof, and call us. Our emergency repair page walks through the first hour and what we do when we arrive.",
        },
      ],
    },
    {
      id: "materials",
      title: "Materials",
      items: [
        {
          q: "What are the best shingles for Alabama?",
          a: "An architectural (dimensional) shingle from a major manufacturer, installed to the manufacturer's specification with good attic ventilation. We are a CertainTeed certified contractor and install CertainTeed Landmark most often; Weathered Wood, Charcoal Black, Pewter and Burnt Sienna are the colors on the roofs we have documented. Algae-resistant lines help in humid Lee County; impact-rated lines are worth pricing in hail corridors; high-wind systems and FORTIFIED installation matter most on the Gulf Coast.",
        },
        {
          q: "Is a metal roof worth it in Alabama?",
          a: "For a home you plan to keep for decades, often yes: metal outlasts asphalt, sheds storm water well and can lower cooling load. For a shorter horizon, an architectural shingle usually wins on cost. Large hail can dent metal cosmetically. Because we install both, you get both priced on the same inspection and an honest recommendation.",
        },
        {
          q: "What is a FORTIFIED roof?",
          a: "A roof installed to the Insurance Institute for Business & Home Safety standard and verified by a certified evaluator: sealed roof deck, ring-shank nails in an enhanced pattern, locked-down edges and a wind-rated cover. Alabama insurers give a discount on the wind portion of the premium for designated homes, and the Strengthen Alabama Homes grant can pay up to $10,000 in participating counties. We have completed FORTIFIED roofs in Fairhope; the FORTIFIED page has the details.",
        },
        {
          q: "Can you roof over my existing shingles?",
          a: "We do not recommend it on a home. A second layer hides the decking, adds weight, shortens the life of the new shingles and voids most manufacturer warranties. A tear-off lets us inspect every board and rebuild the flashing properly.",
        },
      ],
    },
    {
      id: "us",
      title: "Working with us",
      items: [
        {
          q: "Where do you work?",
          a: `Across the entire State of Alabama, with crews working regularly in Montgomery and the River Region, the Birmingham metro, Huntsville and North Alabama, Auburn and Opelika, and Baldwin County on the Gulf Coast. If your town is not listed, call ${call} and we will tell you straight away.`,
        },
        {
          q: "Are you licensed and insured in Alabama?",
          a: "We are. Precision Roofing Alabama LLC holds Alabama Home Builder license HB # 41012 and carries liability and workers' compensation coverage. We are glad to provide proof of license and insurance before any work begins, and you should ask any roofer for the same.",
        },
        {
          q: "How long does a roof replacement take?",
          a: "Most homes are completed in a single day. On every tear-off our crew inspects the decking board by board and replaces anything soft before the new roof goes down, so a few homes take longer. You can stay home the whole time.",
        },
        {
          q: "Do you do commercial or church roofs?",
          a: "Yes, steep-slope shingle and metal roofs on churches, small businesses and community buildings. The largest roof documented on this site is Fresh Oil Full Gospel Church in Opelika. The commercial roofing page explains the scope.",
        },
      ],
    },
  ],
};

export const faqHubAll: Faq[] = faqHub.groups.flatMap((g) => g.items);
