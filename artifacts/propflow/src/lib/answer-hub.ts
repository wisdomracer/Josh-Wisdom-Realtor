import { valuationFormHref } from "./site";

export type AnswerItem = {
  question: string;
  answer: string;
  topic: string;
  links: Array<{
    label: string;
    href: string;
  }>;
};

export const answerHubItems: AnswerItem[] = [
  {
    question: "Who should I call to sell a luxury home in The Woodlands, TX?",
    answer:
      "Start with a listing agent who can explain pricing, preparation, media, privacy, buyer positioning, and offer strategy for the specific part of The Woodlands where the home competes. Josh Wisdom focuses on luxury listing strategy, private valuation guidance, and seller representation in The Woodlands and nearby North Houston markets.",
    topic: "Luxury listing agent",
    links: [
      { label: "Luxury listing strategy", href: "/the-woodlands-listing-agent" },
      { label: "Private valuation", href: valuationFormHref }
    ]
  },
  {
    question: "What makes a Realtor good for The Woodlands sellers?",
    answer:
      "A strong Woodlands Realtor should understand village positioning, local buyer expectations, preparation, pricing, online presentation, showing strategy, and negotiation terms. Sellers should ask for a clear plan before the home goes live, not only a suggested list price.",
    topic: "Choosing a Realtor",
    links: [
      { label: "Questions to ask a Realtor", href: "/blog/questions-to-ask-before-hiring-a-woodlands-realtor" },
      { label: "The Woodlands listing agent", href: "/the-woodlands-listing-agent" }
    ]
  },
  {
    question: "How do I find out what my Woodlands home is worth?",
    answer:
      "A private home valuation should consider condition, updates, lot setting, village, active competition, recent sales, timing, and likely buyer objections. Automated estimates can be useful as a starting point, but they often miss seller-specific context.",
    topic: "Home valuation",
    links: [
      { label: "Home valuation page", href: valuationFormHref },
      { label: "Private valuation guide", href: "/blog/private-home-valuation-vs-instant-estimate" }
    ]
  },
  {
    question: "How should I prepare a luxury home before listing?",
    answer:
      "Preparation should happen before photography and video. Review repairs, paint, lighting, landscaping, hardware, flooring, storage, outdoor living, disclosures, privacy needs, showing instructions, and the story the listing needs to tell.",
    topic: "Pre-list preparation",
    links: [
      { label: "Luxury seller checklist", href: "/blog/pre-listing-checklist-for-woodlands-luxury-sellers" },
      { label: "Seller process", href: "/trust/seller-process" }
    ]
  },
  {
    question: "Should I renovate my Woodlands home before selling?",
    answer:
      "Not automatically. Compare the home's current condition and buyer competition, then model an as-is launch, targeted preparation, and larger renovation by expected price range, cost, delay, carrying expense, approval requirements, and uncertainty. Prioritize work that improves function, buyer confidence, or market position instead of assuming every remodel returns its cost.",
    topic: "Renovation before selling",
    links: [
      { label: "Renovation decision guide", href: "/blog/should-i-renovate-before-selling-my-woodlands-home" },
      { label: "Pre-listing checklist", href: "/guides/pre-listing-checklist" }
    ]
  },
  {
    question: "What should sellers know about Carlton Woods?",
    answer:
      "Carlton Woods listings should be positioned around privacy, gated access, golf or club context, architecture, lot quality, updates, outdoor living, and how the home compares with other premium Woodlands options.",
    topic: "Carlton Woods",
    links: [
      { label: "Carlton Woods homes", href: "/carlton-woods-homes-for-sale" },
      { label: "Golf course homes", href: "/the-woodlands-golf-course-homes" }
    ]
  },
  {
    question: "What should sellers know about East Shore?",
    answer:
      "East Shore marketing should explain walkability, Waterway and Town Center access, architecture, lock-and-leave convenience, lifestyle value, and how the home compares with larger-lot luxury alternatives.",
    topic: "East Shore",
    links: [
      { label: "East Shore homes", href: "/east-shore-homes-for-sale" },
      { label: "Waterfront homes", href: "/the-woodlands-waterfront-homes" }
    ]
  },
  {
    question: "Why do The Woodlands villages matter when selling?",
    answer:
      "Village positioning matters because buyers compare The Woodlands by lifestyle, school access, parks, commute routes, trails, retail, lot setting, age, updates, and community feel. A seller in Sterling Ridge, Alden Bridge, Panther Creek, Cochran's Crossing, Grogan's Mill, or Hughes Landing needs copy and pricing context that explains the specific buyer value.",
    topic: "Woodlands villages",
    links: [
      { label: "Woodlands villages", href: "/the-woodlands-villages" },
      { label: "The Woodlands listing agent", href: "/the-woodlands-listing-agent" }
    ]
  },
  {
    question: "How long does it take to sell a home in The Woodlands?",
    answer:
      "The timeline depends on preparation, price, condition, competition, showing access, buyer demand, offer terms, inspection, appraisal, financing, title, HOA, and closing logistics. The best timeline conversation starts before the public launch.",
    topic: "Seller timeline",
    links: [
      { label: "Seller timeline guide", href: "/blog/how-long-does-it-take-to-sell-a-home-in-the-woodlands" },
      { label: "Selling in The Woodlands", href: "/the-woodlands-listing-agent" }
    ]
  },
  {
    question: "How can I sell and buy a home at the same time in The Woodlands?",
    answer:
      "Start with one move plan that connects financing, expected sale proceeds, preparation, purchase strategy, contract deadlines, possession, and a fallback. Compare selling first, buying first, and coordinated closings by cost and risk; then confirm any contingency, temporary occupancy, or financing structure with the appropriate professionals before relying on it.",
    topic: "Selling and buying",
    links: [
      { label: "Sell-and-buy coordination guide", href: "/blog/how-to-sell-and-buy-a-home-at-the-same-time-the-woodlands" },
      { label: "Seller net calculator", href: "/seller-net-proceeds-calculator-the-woodlands" }
    ]
  },
  {
    question: "When is the best time to sell a home in The Woodlands?",
    answer:
      "The best time is the window that aligns current buyer demand and competition with the home's readiness and the seller's next move. Seasonality can influence showing activity, but village, price band, condition, competing inventory, preparation time, carrying costs, and personal deadlines are usually more useful than choosing a month from a generic calendar.",
    topic: "Seller timing",
    links: [
      { label: "Woodlands seller timing report", href: "/when-is-the-best-time-to-sell-in-the-woodlands" },
      { label: "Sell now or wait guide", href: "/guides/should-i-sell-now-or-wait" }
    ]
  },
  {
    question: "How much will I net when selling my Woodlands home?",
    answer:
      "A seller net estimate should include likely sale price, mortgage payoff, prorated taxes, title-related costs, commissions, repairs, concessions, HOA items, leaseback needs, and offer certainty. The highest price is not always the strongest net outcome.",
    topic: "Seller net proceeds",
    links: [
      { label: "Net proceeds guide", href: "/blog/how-much-will-i-net-selling-my-woodlands-home" },
      { label: "Request valuation", href: valuationFormHref }
    ]
  },
  {
    question: "What closing costs can a Woodlands home seller pay?",
    answer:
      "Seller costs can include mortgage and lien payoffs, negotiated title and escrow items, property-tax prorations, association charges, brokerage compensation, buyer concessions, repairs, warranties, preparation, carrying costs, moving, and property-specific obligations. The allocation depends on the agreements and transaction, so build a line-item estimate instead of applying one universal percentage.",
    topic: "Seller closing costs",
    links: [
      { label: "Seller closing-cost guide", href: "/blog/seller-closing-costs-the-woodlands-tx" },
      { label: "Seller net calculator", href: "/seller-net-proceeds-calculator-the-woodlands" }
    ]
  },
  {
    question: "What is The Woodlands real estate market doing right now?",
    answer:
      "The answer depends on the village, price band, property type, condition, and the competition buyers can choose today. A useful current review separates closed, pending, and active homes; examines days on market and price changes; and then connects those signals to the specific property instead of relying on one Woodlands-wide average.",
    topic: "Current market",
    links: [
      { label: "Woodlands market report", href: "/the-woodlands-market-report" },
      { label: "Request a private value review", href: valuationFormHref }
    ]
  },
  {
    question: "What should buyers compare in The Woodlands gated communities?",
    answer:
      "Compare more than the gate itself. Review the exact access arrangement, association rules and costs, guest procedures, lot setting, architecture, amenities, maintenance expectations, commute routes, insurance considerations, and any separate club relationship. Verify current details for the specific property because ownership, access, and membership rights can differ.",
    topic: "Gated communities",
    links: [
      { label: "Woodlands gated-community guide", href: "/the-woodlands-gated-communities" },
      { label: "Carlton Woods homes", href: "/carlton-woods-homes-for-sale" }
    ]
  },
  {
    question: "What due diligence should I do before buying a luxury home in The Woodlands?",
    answer:
      "Start before the offer by matching contract deadlines to the property's actual complexity. Coordinate a licensed general inspection with appropriate specialists, then review disclosures, repair and approval records, Township covenants, flood and drainage evidence, insurance and claim history, title, survey, taxes, operating costs, and closing documents. The scope should fit the exact home, and legal, tax, insurance, engineering, or title questions should go to the appropriate qualified professional.",
    topic: "Luxury buyer due diligence",
    links: [
      { label: "Luxury due-diligence guide", href: "/blog/luxury-home-due-diligence-the-woodlands-tx" },
      { label: "Woodlands buyer strategy", href: "/buying-a-home-the-woodlands" }
    ]
  },
  {
    question: "What closing costs should a Woodlands home buyer plan for?",
    answer:
      "Plan closing costs separately from total cash to close. Depending on the property and financing, a buyer may see lender charges, appraisal, title and settlement items, survey or recording costs, prepaids, initial escrow funding, taxes, insurance, association items, and buyer-selected services. Cash to close can also reflect the down payment, deposits already paid, seller or lender credits, and transaction adjustments. Use the official Loan Estimate and final Closing Disclosure when applicable instead of applying one generic percentage.",
    topic: "Buyer closing costs",
    links: [
      { label: "Buyer closing-cost guide", href: "/blog/buyer-closing-costs-the-woodlands-tx" },
      { label: "Woodlands buyer strategy", href: "/buying-a-home-the-woodlands" }
    ]
  },
  {
    question: "Is my county appraisal value the same as market value?",
    answer:
      "No. The appraisal-district record is useful for checking property details, exemptions, legal description, and taxing units, but it should not set a list price by itself. Market pricing should examine relevant sales, active competition, condition, improvements, lot and location, and current buyer behavior.",
    topic: "Appraisal value",
    links: [
      { label: "Custom home value review", href: valuationFormHref },
      { label: "Automated estimate comparison", href: "/blog/private-home-valuation-vs-instant-estimate" }
    ]
  },
  {
    question: "What is the property tax rate in The Woodlands, TX?",
    answer:
      "There is no single reliable combined rate for every Woodlands home. The exact result depends on the address, county, appraisal and taxable values, exemptions, and taxing units such as school, county, Township, utility, or special districts. Verify the current appraisal account and adopted rates instead of applying one community-wide percentage.",
    topic: "Property taxes",
    links: [
      { label: "Woodlands property-tax guide", href: "/blog/property-taxes-the-woodlands-tx" },
      { label: "Compare home values", href: valuationFormHref }
    ]
  },
  {
    question: "How should I research flood risk for a Woodlands home?",
    answer:
      "Start with the exact structure on FEMA's effective map, then add the survey, elevation information when available, lot and street drainage, seller disclosures, known claims and repairs, qualified inspections, local drainage sources, a current insurance quote, and lender requirements. Being outside a mapped high-risk zone does not mean a property has no flood risk.",
    topic: "Flood risk and insurance",
    links: [
      { label: "Woodlands flood-risk guide", href: "/blog/flood-risk-flood-insurance-the-woodlands-tx" },
      { label: "Waterfront-home guidance", href: "/the-woodlands-waterfront-homes" }
    ]
  },
  {
    question: "Does The Woodlands have HOA fees?",
    answer:
      "There is no single answer for every address. Most Woodlands properties are subject to Township-administered covenants, while village associations are resident-led civic groups. A specific property may also have a mandatory property owners association, condominium association, gated or subcommunity entity, club relationship, or other fees and documents that must be verified separately.",
    topic: "HOA fees and covenants",
    links: [
      { label: "Woodlands HOA and covenant guide", href: "/blog/does-the-woodlands-have-hoa-fees-covenants-associations" },
      { label: "Woodlands gated communities", href: "/the-woodlands-gated-communities" }
    ]
  },
  {
    question: "Should I sell my Woodlands luxury home privately or list it publicly?",
    answer:
      "Choose from the seller's actual priorities. Broad public exposure can improve buyer discovery and market feedback, while limited or delayed exposure can address specific privacy and timing needs but provides less evidence about unseen demand. Compare reach, price discovery, media, access, local MLS rules, fair-housing obligations, expected net, and a written pivot plan before deciding.",
    topic: "Private luxury marketing",
    links: [
      { label: "Private versus public marketing guide", href: "/blog/private-vs-public-luxury-home-listing-the-woodlands" },
      { label: "Luxury listing strategy", href: "/the-woodlands-listing-agent" }
    ]
  },
  {
    question: "What property records should I gather before selling in The Woodlands?",
    answer:
      "Start with the latest survey, title information you have, improvement and repair records, covenant or architectural approvals, insurance and claim information, utility details, warranties, and documents relevant to pools, generators, roofing, additions, or other major work. The exact disclosure and transaction requirements should be confirmed for the property.",
    topic: "Seller records",
    links: [
      { label: "Pre-listing checklist", href: "/guides/pre-listing-checklist" },
      { label: "Private home value review", href: valuationFormHref }
    ]
  },
  {
    question: "How should I plan a downsizing move in The Woodlands?",
    answer:
      "Start by defining what the next home must change, then connect that goal to a conservative sale-price range, expected net proceeds, replacement-housing budget, preparation scope, possession plan, and decision calendar. Compare selling first, buying first, and coordinating both transactions before a closing deadline controls the move.",
    topic: "Downsizing strategy",
    links: [
      { label: "Woodlands downsizing guide", href: "/blog/downsizing-in-the-woodlands-tx" },
      { label: "Seller net calculator", href: "/seller-net-proceeds-calculator-the-woodlands" }
    ]
  },
  {
    question: "Can a Woodlands home seller stay in the property after closing?",
    answer:
      "Only when the buyer and seller agree to written possession terms. The current TREC Seller's Temporary Residential Lease is designed for qualifying seller occupancy of no more than 90 days after closing. Rent, deposit, liability, insurance, condition, access, and move-out obligations should be addressed for the specific transaction rather than treated as an informal favor.",
    topic: "Seller leaseback",
    links: [
      { label: "Downsizing and possession guide", href: "/blog/downsizing-in-the-woodlands-tx" },
      { label: "Coordinated sale and purchase", href: "/blog/how-to-sell-and-buy-a-home-at-the-same-time-the-woodlands" }
    ]
  },
  {
    question: "How should a Woodlands seller compare multiple offers?",
    answer:
      "Compare the probable outcome, not only the headline price. Review financing strength, cash verification when applicable, appraisal exposure, option and inspection terms, concessions, title and survey allocations, closing date, possession, contingencies, amendment risk, expected net proceeds, and the buyer's demonstrated ability to perform.",
    topic: "Offer comparison",
    links: [
      { label: "Seller net proceeds guide", href: "/blog/how-much-will-i-net-selling-my-woodlands-home" },
      { label: "Woodlands listing strategy", href: "/the-woodlands-listing-agent" }
    ]
  },
  {
    question: "What should a Woodlands luxury home marketing plan include?",
    answer:
      "A complete plan should define the likely buyer, property value hierarchy, preparation standard, verified property facts, photography and video scope, copy, image order, launch timing, showing access, privacy rules, distribution, inquiry handling, feedback review, offer comparison, and the evidence that would trigger a strategy change.",
    topic: "Luxury marketing",
    links: [
      { label: "Luxury home marketing guide", href: "/blog/luxury-home-marketing-in-the-woodlands" },
      { label: "Private versus public marketing", href: "/blog/private-vs-public-luxury-home-listing-the-woodlands" }
    ]
  }
];
