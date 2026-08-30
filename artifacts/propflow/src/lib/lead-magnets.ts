export type LeadMagnet = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  promise: string;
  updated: string;
  formContext?: "seller" | "consultation";
  bullets: string[];
  sections: Array<{
    heading: string;
    body: string;
    checklist: string[];
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
};

export const leadMagnets: LeadMagnet[] = [
  {
    slug: "the-woodlands-luxury-seller-guide",
    title: "The Woodlands Luxury Seller Guide",
    description:
      "A complete luxury seller guide for Woodlands-area homeowners preparing to price, present, market, show, and negotiate a premium property.",
    eyebrow: "Luxury Seller Guide",
    promise:
      "A seller-first guide for homeowners who want to understand pricing, preparation, media, privacy, launch timing, and negotiation before listing a luxury home.",
    updated: "2026-07-14",
    formContext: "consultation",
    bullets: [
      "How luxury buyers compare privacy, architecture, setting, finishes, and lifestyle",
      "What to prepare before photography, video, showings, and public launch",
      "How pricing, appraisal exposure, inspection terms, and timing affect seller outcome"
    ],
    sections: [
      {
        heading: "1. Define The Property's Luxury Position",
        body:
          "Luxury is not one price or one visual style. Begin by identifying the attributes that are difficult to reproduce and meaningful against current buyer alternatives: setting, privacy, architecture, renovation quality, lot, water or golf context, outdoor living, storage, garage capacity, entertaining function, and access to daily amenities.",
        checklist: [
          "Name the three strongest property differences a qualified buyer can verify.",
          "Separate original construction, later renovations, system replacements, and cosmetic changes.",
          "Gather builder, architect, designer, approval, permit, invoice, and warranty records when available.",
          "Identify the active homes a buyer is most likely to compare at the same budget.",
          "Remove unsupported superlatives and claims that rely on perception rather than property facts."
        ]
      },
      {
        heading: "2. Prepare For Confidence, Not Perfection",
        body:
          "A preparation plan should protect function, presentation, and due diligence without turning the sale into an open-ended renovation. Review major systems, deferred maintenance, exterior condition, landscape, lighting, paint, flooring, hardware, cleaning, storage, and outdoor areas. Rank work by buyer impact, cost, delay, and the likelihood that it changes the launch position.",
        checklist: [
          "Address active leaks, nonworking equipment, safety concerns, and visible deferred maintenance.",
          "Organize service history for roof, HVAC, pool, generator, elevator, smart-home, gates, and other significant systems.",
          "Complete photography-sensitive work before media day, including landscape, lighting, windows, and surface touch-ups.",
          "Decide what will be repaired, disclosed and priced around, or reviewed by a specialist.",
          "Recheck pricing after preparation because condition and competition may have changed."
        ]
      },
      {
        heading: "3. Build One Coordinated Launch",
        body:
          "Price, photography, video, copy, property facts, disclosures, showing access, broker communication, and launch timing should support one position. Media should clarify flow, scale, setting, craftsmanship, and daily function without distortion. Public claims should remain consistent with the documents a buyer will review later.",
        checklist: [
          "Approve the image order, video, copy, key facts, exclusions, and showing instructions before activation.",
          "Create a shot list around the property's value hierarchy instead of treating every room equally.",
          "Verify square footage, improvements, views, water or golf language, school information, and community privileges.",
          "Prepare answers for likely questions about condition, carrying costs, restrictions, insurance, and maintenance.",
          "Set the first formal activity review and the evidence that could change the strategy."
        ]
      },
      {
        heading: "4. Protect Privacy Without Blocking Serious Buyers",
        body:
          "Privacy and access need a written plan before media or showings. Decide what belongs in public marketing, how appointments are confirmed, when qualification is appropriate, and how occupants, valuables, security systems, staff, pets, collections, and sensitive technology will be protected.",
        checklist: [
          "Remove personal documents, medications, valuables, access codes, and identifying material from view.",
          "Define appointment notice, gate or lock access, occupied-space rules, and showing windows.",
          "Clarify whether proof of funds or lender evidence will be requested and how it will be handled.",
          "Give serious buyers enough access and information to evaluate the property fully.",
          "Use one consistent protocol across the seller, listing team, and showing representatives."
        ]
      },
      {
        heading: "5. Compare Offers By Outcome And Certainty",
        body:
          "The strongest offer is not always the largest headline number. Review probable net proceeds, financing strength, appraisal language, option and inspection rights, concessions, contingencies, closing date, leaseback, and the buyer's ability to perform. Prepare these decision rules before an offer creates a short deadline.",
        checklist: [
          "Build a preliminary net sheet for multiple price, concession, repair, and timing scenarios.",
          "Identify appraisal exposure and the seller's response options before acceptance.",
          "Compare inspection and termination risk alongside financing and closing certainty.",
          "Define preferred possession, leaseback, and next-move requirements.",
          "Prepare a backup-offer and relaunch plan in case the first contract does not close."
        ]
      }
    ],
    faqs: [
      {
        question: "Is this guide for luxury sellers only?",
        answer:
          "It is written for luxury and upper-tier sellers, but many preparation and positioning ideas also help move-up homeowners in The Woodlands."
      },
      {
        question: "Does this guide replace a property-specific strategy?",
        answer:
          "No. It provides the full preparation and decision framework, but pricing, disclosure, marketing, and contract strategy still need current information about the exact property and seller goals."
      }
    ]
  },
  {
    slug: "the-woodlands-home-value-report",
    title: "The Woodlands Home Value Report",
    description:
      "A complete Woodlands home value framework explaining property records, comparable sales, active competition, condition, preparation, timing, and seller net.",
    eyebrow: "Home Value Report",
    promise:
      "A practical valuation framework for homeowners who want more context than a generic automated estimate can provide, with an optional address-specific review.",
    updated: "2026-07-14",
    formContext: "seller",
    bullets: [
      "What affects value beyond square footage and automated estimates",
      "How village, lot setting, updates, condition, and timing shape pricing",
      "What a seller should review before choosing a listing price"
    ],
    sections: [
      {
        heading: "1. Verify The Property Before Comparing It",
        body:
          "A valuation is only as reliable as the property facts behind it. Confirm the address, legal description, reported characteristics, village, lot, improvements, ownership context, and known restrictions. County appraisal records and Township resources are useful research inputs, but an assessed value should not set the list price by itself.",
        checklist: [
          "Check the applicable county appraisal record for property characteristics, exemptions, and taxing units.",
          "Review the latest available survey, title information, easements, and property boundaries.",
          "Gather improvement dates, scope, approvals, permits, invoices, and transferable warranties.",
          "Verify village, covenant, school, flood-map, insurance, and association information by address.",
          "Resolve material record discrepancies before using them in pricing or marketing."
        ]
      },
      {
        heading: "2. Build The Comparison Set",
        body:
          "The right comparable homes are the properties a likely buyer would consider as alternatives. Distance alone is not enough. Price band, village, home type, size, age, floor plan, condition, lot, setting, renovations, pool, garage, access, and lifestyle tradeoffs can all change which sales deserve weight.",
        checklist: [
          "Use closed sales for completed outcomes and appraisal context.",
          "Use pending activity for recent buyer response while recognizing final terms may be unknown.",
          "Use active listings to understand today's choices, not as proof that asking prices are accepted.",
          "Remove superficially similar homes that compete for a materially different buyer.",
          "Explain every significant adjustment instead of averaging dissimilar properties."
        ]
      },
      {
        heading: "3. Account For Condition And Preparation",
        body:
          "Value today may differ from the launch position after targeted preparation. Review deferred maintenance, major systems, paint, flooring, landscape, lighting, cleaning, staging, documentation, and photography readiness. Estimate the buyer impact, cost, delay, and uncertainty of each proposed improvement rather than assuming every project returns its full cost.",
        checklist: [
          "Prioritize work that affects function, safety, financing, inspection risk, media, or first impressions.",
          "Identify issues that cannot be changed and must be explained or absorbed by price.",
          "Compare an as-is scenario with a prepared-launch scenario when the difference is meaningful.",
          "Include contractor timing and market changes when evaluating whether preparation is worthwhile.",
          "Price the condition that will actually be delivered to buyers."
        ]
      },
      {
        heading: "4. Produce A Range, Not False Precision",
        body:
          "A responsible valuation explains a likely range, the strongest evidence, assumptions, current competition, and risks that could move the result. One unexplained number can create false confidence. The seller should be able to compare a more aggressive launch, an evidence-centered position, and a conservative position designed around speed or certainty.",
        checklist: [
          "State the valuation date and the market information reviewed.",
          "Identify which comparable homes carry the most weight and why.",
          "Record assumptions about repairs, staging, access, concessions, and launch timing.",
          "Discuss likely buyer objections and appraisal support before selecting the public price.",
          "Set review triggers for new competition, buyer response, price changes, or seller deadlines."
        ]
      },
      {
        heading: "5. Translate Value Into The Seller's Decision",
        body:
          "The useful question is not only what the home may sell for. Connect the range to preparation cost, expected net proceeds, holding costs, closing timing, leaseback, next-move logistics, privacy, and contract risk. That comparison helps a homeowner decide whether to sell now, prepare first, or wait.",
        checklist: [
          "Create preliminary net scenarios using realistic prices and clearly labeled estimates.",
          "Include payoff, taxes, title-related costs, compensation, concessions, repairs, and association items as applicable.",
          "Compare the cost of time and uncertainty across likely closing windows.",
          "Define the offer terms that matter most beyond price.",
          "Update the value and net analysis when competition, condition, or seller priorities change."
        ]
      }
    ],
    faqs: [
      {
        question: "Is this an instant automated estimate?",
        answer:
          "No. The page explains the valuation framework, and the optional form starts a custom local review using the property address, condition, timing, and seller goals."
      },
      {
        question: "Can I request it before I am ready to sell?",
        answer:
          "Yes. Homeowners can request value context while deciding whether to sell soon, prepare first, or wait."
      }
    ]
  },
  {
    slug: "pre-listing-checklist",
    title: "Pre-Listing Checklist",
    description:
      "A complete pre-listing checklist for Woodlands sellers preparing property records, repairs, presentation, media, disclosures, pricing, access, and offer strategy.",
    eyebrow: "Pre-Listing Checklist",
    promise:
      "A preparation checklist for homeowners who want the listing to feel polished before buyers ever see it online.",
    updated: "2026-07-14",
    formContext: "consultation",
    bullets: [
      "Condition, curb appeal, lighting, paint, landscaping, storage, and repair review",
      "Media preparation before photography, video, copy, and launch timing",
      "Disclosure, showing, privacy, offer, and leaseback considerations"
    ],
    sections: [
      {
        heading: "1. Organize The Property File",
        body:
          "Collect the records that help the listing team describe the property accurately and answer buyer questions. The exact requirements vary, so use this as a preparation list and confirm transaction obligations with the broker and appropriate professionals.",
        checklist: [
          "Latest survey, available title information, legal description, and known easements.",
          "County appraisal record, exemptions, taxing units, and corrected property characteristics if needed.",
          "Covenant or architectural approvals for pools, generators, fences, roofing, additions, and exterior changes where applicable.",
          "Improvement list with dates, scope, invoices, permits, warranties, and service history.",
          "Insurance, claim, flood-map, association, utility, lease, and disclosure information relevant to the property."
        ]
      },
      {
        heading: "2. Review Condition And Repairs",
        body:
          "Walk the home as a buyer, inspector, appraiser, insurer, and photographer may experience it. Separate urgent functional concerns, visible confidence issues, cosmetic preparation, and optional projects. Obtain specialist input where a general observation is not enough.",
        checklist: [
          "Roofing, drainage, foundation indicators, windows, doors, exterior finishes, and visible moisture.",
          "HVAC, plumbing, electrical, appliances, pool, irrigation, generator, elevator, security, and smart-home systems.",
          "Paint, flooring, hardware, lighting, caulk, grout, cabinetry, counters, and damaged finishes.",
          "Landscape, trees, beds, lawn, fencing, gates, driveway, walkways, outdoor kitchen, and pool presentation.",
          "Decision for each item: repair, service, document, disclose and price around, or obtain a specialist opinion."
        ]
      },
      {
        heading: "3. Prepare For Photography And Video",
        body:
          "Media day should capture the launch condition, not a work in progress. Complete cleaning, landscape, touch-ups, decluttering, staging, and light replacement first. Decide which spaces and property features deserve emphasis based on the buyer comparison set.",
        checklist: [
          "Remove excess furniture, countertop items, cords, personal documents, photographs, medications, and valuables.",
          "Clean windows, fixtures, floors, appliances, glass, pool surfaces, outdoor furniture, and visible service areas.",
          "Test every light, open sightlines, style shelves and surfaces, and prepare beds, baths, closets, garages, and utility areas.",
          "Create a media shot list covering flow, scale, setting, natural light, craftsmanship, outdoor living, views, and practical function.",
          "Confirm image order, video, captions, property facts, exclusions, and claims before publication."
        ]
      },
      {
        heading: "4. Plan Showings, Privacy, And Access",
        body:
          "A reliable showing plan helps qualified buyers evaluate the property while protecting the seller's privacy and schedule. Write the protocol before launch so the seller, listing team, and showing representatives follow the same rules.",
        checklist: [
          "Appointment notice, confirmation, showing windows, occupant departure, gate, lock, alarm, and parking instructions.",
          "Pet, staff, tenant, guest, home-office, collection, wine, art, vehicle, and sensitive-space procedures.",
          "Removal or security of valuables, documents, access credentials, medications, devices, and identifying information.",
          "Buyer qualification or proof-of-funds process when appropriate, lawful, and consistent with the strategy.",
          "Feedback collection, urgent issue escalation, property reset, and access-log review."
        ]
      },
      {
        heading: "5. Approve Pricing, Launch, And Offer Rules",
        body:
          "The final readiness meeting should connect market evidence, preparation, media, copy, disclosures, access, timing, reporting, and negotiation. Decide what would justify a delay, a strategy review, or an adjustment before the listing is public.",
        checklist: [
          "Relevant closed, pending, and active comparison set with clear adjustments and assumptions.",
          "Launch price, expected range, appraisal context, buyer objections, and review triggers.",
          "Preliminary net sheets for multiple price, concession, repair, and timing scenarios.",
          "Preferred closing, leaseback, possession, financing, appraisal, inspection, and contingency terms.",
          "First reporting date, communication rhythm, multiple-offer process, backup strategy, and relaunch plan."
        ]
      }
    ],
    faqs: [
      {
        question: "When should I use a pre-listing checklist?",
        answer:
          "Use it before scheduling media or launching publicly, when there is still time to improve presentation and reduce buyer objections."
      },
      {
        question: "Does preparation matter in a strong market?",
        answer:
          "Yes. Preparation can affect buyer confidence, showing interest, offer quality, inspection negotiations, timing, and final seller net."
      }
    ]
  },
  {
    slug: "should-i-sell-now-or-wait",
    title: "Should I Sell Now Or Wait?",
    description:
      "A complete seller timing guide for Woodlands homeowners deciding whether to sell now, prepare first, or wait for a different market or personal window.",
    eyebrow: "Seller Timing Guide",
    promise:
      "A decision guide for homeowners weighing market timing, preparation needs, next move, buyer demand, and personal timeline.",
    updated: "2026-07-14",
    formContext: "consultation",
    bullets: [
      "What to compare before deciding to list now or wait",
      "How preparation, inventory, buyer demand, and personal timing interact",
      "Why the right answer may differ by village, price band, and property condition"
    ],
    sections: [
      {
        heading: "1. Start With The Decision Deadline",
        body:
          "Timing should begin with the seller's real constraints rather than a generic best month. Identify the preferred move date, the latest acceptable date, next-home dependencies, work or school commitments, travel, caregiving, financing, tax questions, and the amount of uncertainty the household can absorb.",
        checklist: [
          "Preferred and latest acceptable closing dates.",
          "Next purchase, lease, relocation, construction, estate, divorce, trust, or other coordination needs.",
          "Moving, storage, temporary housing, leaseback, pets, vehicles, and household logistics.",
          "Cash, financing, payoff, tax, insurance, and carrying-cost questions requiring professional input.",
          "Consequences of selling earlier, later, or not at all during the current window."
        ]
      },
      {
        heading: "2. Measure Property Readiness",
        body:
          "A market opportunity is not useful if the property cannot launch well. Review records, condition, repairs, cleaning, landscape, staging, media, disclosures, and access. Estimate how long the necessary work will take and distinguish it from optional projects that may add delay without changing the likely outcome.",
        checklist: [
          "Known functional, safety, financing, inspection, and presentation concerns.",
          "Vendor availability, project sequence, approvals, weather, and material dependencies.",
          "Property records, survey, improvement documentation, association information, and disclosures.",
          "Seller availability for decisions, media, showings, offers, inspections, and closing.",
          "As-is versus prepared-launch value, cost, timing, and uncertainty."
        ]
      },
      {
        heading: "3. Review The Current Competitive Window",
        body:
          "The Woodlands is not one uniform market. Review the specific village, price band, home type, condition level, and buyer alternatives. Closed sales describe completed outcomes, pending homes show recent action, and active listings define current choice. Seasonality matters only in combination with supply, demand, readiness, and the seller's goals.",
        checklist: [
          "Relevant active competition and how long it has been available.",
          "Recent pending activity, price changes, relists, withdrawals, and contract fall-throughs where known.",
          "Closed sales that match the property's buyer alternatives and condition.",
          "New construction, builder incentives, luxury inventory, or nearby segments competing for the same budget.",
          "Expected launch position and evidence that could change before the home is ready."
        ]
      },
      {
        heading: "4. Compare Three Real Scenarios",
        body:
          "Build a sell-now, prepare-first, and wait scenario using explicit assumptions. Each should include likely price range, preparation cost, carrying cost, time, next-move implications, and major risks. The purpose is not to predict the future perfectly; it is to make the tradeoffs visible.",
        checklist: [
          "Sell now: current condition, current competition, fastest realistic preparation, and timing benefit.",
          "Prepare first: targeted work, cost, delay, expected buyer impact, and market-change risk.",
          "Wait: holding cost, maintenance, future readiness, personal benefit, and uncertain market conditions.",
          "Expected net range and closing certainty for each scenario.",
          "The assumptions that would need to be true for one scenario to outperform another."
        ]
      },
      {
        heading: "5. Choose Triggers, Not Predictions",
        body:
          "A seller does not need absolute certainty to make a disciplined decision. Choose the evidence or life event that will trigger action: completing essential work, reaching a financial threshold, securing the next home, seeing a change in competition, or reaching a firm personal deadline. Schedule the next review rather than leaving the decision open indefinitely.",
        checklist: [
          "The minimum property-readiness standard before launch.",
          "The net, timing, or certainty threshold required to proceed.",
          "Market signals that would support moving earlier or later.",
          "A specific decision date and the information to refresh at that time.",
          "A backup plan if the market or next move changes after launch."
        ]
      }
    ],
    faqs: [
      {
        question: "Is there one best month to sell in The Woodlands?",
        answer:
          "There is no universal answer. The best timing depends on property readiness, competition, price band, seller goals, and buyer demand."
      },
      {
        question: "Can Josh help me compare selling now versus waiting?",
        answer:
          "Yes. The complete framework is available on this page, and the optional consultation can apply it to the property, timing, and seller tradeoffs."
      }
    ]
  },
  {
    slug: "7-mistakes-woodlands-sellers-make-before-listing",
    title: "7 Mistakes Woodlands Sellers Make Before Listing",
    description:
      "Seven preventable Woodlands seller mistakes involving pricing, preparation, records, media, timing, access, and offer strategy—with corrective checklists.",
    eyebrow: "Seller Mistakes Guide",
    promise:
      "A practical guide to avoiding the preventable decisions that can weaken a Woodlands seller's launch, leverage, or final net.",
    updated: "2026-07-14",
    formContext: "consultation",
    bullets: [
      "Pricing before understanding active competition and buyer alternatives",
      "Scheduling media before the home is fully prepared",
      "Ignoring inspection, appraisal, leaseback, and offer-certainty risks"
    ],
    sections: [
      {
        heading: "Mistake 1: Pricing From A Preferred Number",
        body:
          "A desired net, neighbor's sale, automated estimate, appraisal value, or improvement cost can influence expectations, but none should set the price alone. Buyers compare current alternatives, and the lender may later compare relevant completed sales. Build the range from property-specific evidence and make the seller's assumptions visible.",
        checklist: [
          "Compare the homes a likely buyer can purchase at the same budget.",
          "Separate closed, pending, and active evidence instead of averaging them together.",
          "Adjust for condition, lot, setting, floor plan, improvements, and likely buyer objections."
        ]
      },
      {
        heading: "Mistake 2: Starting Media Before Preparation Is Finished",
        body:
          "Photography and video preserve the condition buyers will see online. Scheduling too early can leave visible repairs, landscape work, clutter, lighting problems, unfinished staging, or inconsistent rooms in the permanent marketing package. Complete the photography-sensitive work first and approve the home as camera-ready.",
        checklist: [
          "Finish repairs, cleaning, touch-ups, landscape, windows, lighting, decluttering, and styling.",
          "Remove personal documents, medications, valuables, cords, bins, vehicles, and distracting items.",
          "Review the shot list around the property's value hierarchy before media day."
        ]
      },
      {
        heading: "Mistake 3: Treating Every Improvement As Equal Value",
        body:
          "Project cost, seller enjoyment, and resale value are different. A buyer may value a difficult-to-reproduce outdoor setting or system replacement differently from highly personal finishes. Document the work, then compare how it affects condition, function, risk, and the alternatives available in the same price band.",
        checklist: [
          "Create a dated improvement list with scope, contractors, approvals, invoices, and warranties.",
          "Distinguish maintenance, replacement, renovation, and cosmetic work accurately.",
          "Avoid adding every project dollar directly to the proposed list price."
        ]
      },
      {
        heading: "Mistake 4: Waiting To Organize Records",
        body:
          "Surveys, ownership issues, easements, approvals, insurance history, association documents, leases, repairs, and improvement records can take time to locate or correct. Waiting until a buyer, lender, insurer, appraiser, or title company asks can place the seller under a contract deadline.",
        checklist: [
          "Verify the applicable county appraisal record and reported property characteristics.",
          "Gather survey, title, covenant, association, flood, insurance, improvement, warranty, and disclosure materials.",
          "Escalate discrepancies to the appropriate broker, title, legal, tax, insurance, or association professional early."
        ]
      },
      {
        heading: "Mistake 5: Making Access Too Difficult Or Too Loose",
        body:
          "Restricted access can prevent serious buyers from evaluating the home, while uncontrolled access can create privacy and security problems. Define one protocol for appointment notice, confirmation, qualification when appropriate, occupants, gates, alarms, pets, valuables, sensitive spaces, feedback, and property reset.",
        checklist: [
          "Choose showing windows that the seller can support consistently.",
          "Protect documents, valuables, access credentials, medications, security systems, and identifying information.",
          "Give qualified buyers enough time and access to understand the property fully."
        ]
      },
      {
        heading: "Mistake 6: Launching Without Decision Rules",
        body:
          "Sellers often decide how to react only after activity is disappointing or an offer creates urgency. Set the reporting rhythm, feedback process, price-review signals, seller deadlines, multiple-offer approach, appraisal position, preferred closing, leaseback needs, and backup strategy before launch.",
        checklist: [
          "Schedule the first formal review and define which activity signals matter.",
          "Prepare preliminary net sheets and preferred contract terms.",
          "Decide what would justify an adjustment, temporary pause, withdrawal, or relaunch."
        ]
      },
      {
        heading: "Mistake 7: Choosing The Highest Offer Without Testing It",
        body:
          "Headline price is only one part of the outcome. Financing strength, appraisal exposure, option and inspection rights, concessions, contingencies, closing date, leaseback, and the buyer's ability to perform can change both probable net and certainty. Compare the full offer before committing.",
        checklist: [
          "Calculate probable net after credits, repairs, included items, and timing costs.",
          "Review financing, lender communication, appraisal language, termination rights, and deadlines.",
          "Keep a documented backup strategy if the preferred contract does not close."
        ]
      }
    ],
    faqs: [
      {
        question: "Who is this guide for?",
        answer:
          "It is for Woodlands-area homeowners who want to avoid common launch, pricing, preparation, and negotiation mistakes before listing."
      },
      {
        question: "Will it replace a pricing conversation?",
        answer:
          "No. The complete guide helps sellers avoid preventable errors, but property-specific pricing still needs address, condition, competition, timing, and seller-goal context."
      }
    ]
  }
];

export function getLeadMagnet(slug: string) {
  return leadMagnets.find((guide) => guide.slug === slug);
}

export function getLeadMagnetWordCount(guide: LeadMagnet) {
  return [
    guide.title,
    guide.description,
    guide.promise,
    ...guide.bullets,
    ...guide.sections.flatMap((section) => [section.heading, section.body, ...section.checklist]),
    ...guide.faqs.flatMap((faq) => [faq.question, faq.answer])
  ]
    .join(" ")
    .trim()
    .split(/\s+/).length;
}
