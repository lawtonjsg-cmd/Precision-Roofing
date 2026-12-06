export type Faq = { q: string; a: string };

/** Homepage questions. Answers use only facts the company has published. */
export const homeFaqs: Faq[] = [
  {
    q: "Is the roof inspection really free?",
    a: "Yes, completely free and with no obligation. We inspect the roof, photograph what we find, and hand you a written estimate. There is no charge whether you hire us or not.",
  },
  {
    q: "Are you licensed and insured in Alabama?",
    a: "We are. Precision Roofing Alabama LLC holds Alabama Home Builder license HB # 41012 and carries liability and workers' compensation coverage. We are glad to provide proof of license and insurance before any work begins, and you should ask any roofer for the same.",
  },
  {
    q: "Can you help with a storm damage insurance claim?",
    a: "Yes. We document all damage with clear photos and meet your adjuster on the roof so nothing legitimate gets missed. In Alabama a roofing contractor cannot legally negotiate your claim for you, so you stay in control of the claim the whole way, and we never ask you to sign it over.",
  },
  {
    q: "How long does a roof replacement take?",
    a: "Most homes are completed in a single day. On every tear-off our crew inspects the decking board by board and replaces anything soft before the new roof goes down, so a few homes take longer. You can stay home the whole time.",
  },
  {
    q: "What roofing materials do you use?",
    a: "We are a CertainTeed certified contractor and install CertainTeed architectural shingle systems to the manufacturer's specification, which keeps your material warranty intact. We also install metal roofing and, where it makes sense, other manufacturers' high-wind systems such as the TAMKO Titan XT FORTIFIED roof we completed in Fairhope.",
  },
  {
    q: "Where do you work?",
    a: "Across the entire State of Alabama, with crews working regularly in Montgomery and the River Region, the Birmingham metro, Huntsville and North Alabama, Auburn and Opelika, and Baldwin County on the Gulf Coast. If your town is not listed, call (334) 318-7255 and we will tell you straight away.",
  },
];

/** Shared answer about Alabama claim law, used on the storm and insurance pages. */
export const alabamaLawFaq: Faq = {
  q: "Can you negotiate my insurance claim for me?",
  a: "No, and no Alabama roofer legally can. The claim belongs to you. What we do is document the damage thoroughly, meet your adjuster on the roof to walk through it, and give you a written scope so you can compare it with the adjuster's. You make every decision, and you should never sign your claim over to anybody.",
};
