export type TrustPage = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: Array<{
    heading: string;
    body: string;
    checklist?: string[];
  }>;
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
};

export const trustPages: TrustPage[] = [
  {
    slug: "terms",
    title: "Website Terms",
    description: "Terms for using the Josh Wisdom Realtor website, including educational content, market information, calculators, external links, and brokerage inquiries.",
    eyebrow: "Terms",
    h1: "Website Terms",
    intro: "These terms describe the practical limits of the educational information and interactive tools provided on this website.",
    sections: [
      { heading: "Educational Information", body: "Website content is general real estate information, not legal, tax, lending, insurance, inspection, engineering, appraisal, or other professional advice. Property-specific decisions should be verified with the appropriate records and qualified professionals." },
      { heading: "No Agency From Website Use", body: "Using the website, reading content, or submitting a preliminary inquiry does not by itself create a brokerage relationship. Representation terms are established only through the appropriate written agreements." },
      { heading: "Property And Market Information", body: "Availability, measurements, boundaries, restrictions, taxes, schools, associations, insurance, financing, market conditions, and other property information can change and should be independently verified for the exact property and date." },
      { heading: "Tools And External Links", body: "Calculators are planning tools based on user-entered assumptions, not settlement statements or guarantees. External resources are provided for convenience and remain governed by their own terms and accuracy standards." }
    ]
  },
  {
    slug: "accessibility",
    title: "Accessibility Statement",
    description: "Accessibility approach for the Josh Wisdom Realtor website, including keyboard use, labeled forms, responsive content, reduced motion, and assistance requests.",
    eyebrow: "Accessibility",
    h1: "Accessibility Statement",
    intro: "Josh Wisdom Realtor aims to provide a website that can be used across devices and with common assistive technologies.",
    sections: [
      { heading: "Our Approach", body: "The site uses semantic landmarks, keyboard-visible focus, labeled forms, descriptive alternative text, responsive layouts, reduced-motion support, and contrast-conscious design. Accessibility is reviewed as content and functionality change." },
      { heading: "Need Assistance?", body: "If a page, form, document, or interaction creates a barrier, contact Josh using the phone or email in the footer. Include the page and the task you were trying to complete so an accessible alternative and a correction can be arranged." },
      { heading: "Ongoing Review", body: "Automated checks support the review process but do not replace keyboard, screen-size, and assistive-technology testing. Known issues are prioritized according to impact on completing real estate inquiries and accessing material information." }
    ]
  },
  {
    slug: "analytics-disclosure",
    title: "Analytics And Cookie Disclosure",
    description: "Plain-language disclosure of analytics, attribution, cookies, and conversion measurement on the Josh Wisdom Realtor website.",
    eyebrow: "Analytics",
    h1: "Analytics And Cookie Disclosure",
    intro: "This site activates analytics or advertising measurement only when the related service has been approved and configured.",
    sections: [
      { heading: "Measurement Services", body: "When configured, analytics may measure page visits, referral sources, campaign parameters, and actions such as phone clicks, valuation starts, consultation clicks, and completed forms. The site does not intentionally send a full property address as an analytics event parameter." },
      { heading: "Browser Storage", body: "The site may use browser storage to retain first- and last-touch attribution during a session. Configured third-party analytics or advertising services may set their own cookies or identifiers under their published policies." },
      { heading: "Your Choices", body: "Browser privacy controls, content blockers, and service-specific opt-out tools may limit measurement. Core page content and direct phone or email contact remain available when optional analytics scripts are not configured or are blocked." }
    ]
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    description:
      "Privacy policy for Josh Wisdom Realtor, including how buyer, seller, valuation, consultation, analytics, and website inquiry information is handled and protected.",
    eyebrow: "Privacy",
    h1: "Privacy Policy",
    intro:
      "Homeowners who request a valuation or consultation should understand how their information is handled. This page explains the site's practical privacy approach in plain language.",
    sections: [
      {
        heading: "Information You Submit",
        body:
          "The valuation forms may collect name, email, phone number, property address, timeline, estimated value range, and the page where the request started. That information is used to respond to the request and prepare a relevant seller conversation."
      },
      {
        heading: "How The Information Is Used",
        body:
          "Submitted details are used to respond to the inquiry, understand valuation or search context, prepare for a relevant conversation, and route the request to the appropriate follow-up. Homeowner inquiry details are not sold or published as private property information."
      },
      {
        heading: "Third-Party Services",
        body:
          "The site may use service providers for hosting, analytics, email, scheduling, lead delivery, or customer relationship management. Those providers may process submitted information only as needed to operate those services and are governed by their own privacy and security terms."
      },
      {
        heading: "Data Choices And Retention",
        body:
          "You may ask what inquiry information is retained, request a correction, or request deletion by contacting Josh through the phone or email in the site footer. Some records may be retained when reasonably necessary for security, legal, or transaction-related obligations."
      },
      {
        heading: "Contact",
        body:
          "For privacy questions or to request removal of a submitted inquiry, contact Josh Wisdom Realtor through the phone or email listed in the site footer."
      }
    ]
  },
  {
    slug: "media-credits",
    title: "Media Credits And Editorial Standards",
    description:
      "Image licensing, property media, testimonial permissions, source verification, and editorial standards for The Woodlands Listing Agent.",
    eyebrow: "Transparency",
    h1: "Media Credits And Editorial Standards",
    intro:
      "Luxury real estate marketing depends on accuracy, permission, and careful presentation. These standards explain how local imagery, property media, client proof, and performance claims are handled.",
    sections: [
      {
        heading: "Current Photography Policy",
        body:
          "The site does not currently publish stock, Wikimedia, listing, community, or transaction photography. Photography will be added only after the location, subject, ownership or license, and publication permission are confirmed. Until then, editorial typography and non-photographic design are used instead of images that could misrepresent The Woodlands."
      },
      {
        heading: "Current Listing Availability",
        body:
          "Community guides explain local property types and buyer considerations without presenting stale inventory as current. Availability, private opportunities, and property details are confirmed directly before a buyer relies on them."
      },
      {
        heading: "Approved Client Proof",
        body:
          "Testimonials, transaction history, awards, rankings, and sales results are published only when Josh has approved the source material and permission to share it."
      },
      {
        heading: "Original And Third-Party Media",
        body:
          "Original agent, community, and property media is identified and used with permission. Third-party media remains credited to its source and is not presented as a current listing, client property, or transaction completed by Josh."
      }
    ]
  },
  {
    slug: "seller-process",
    title: "The Woodlands Seller Process",
    description:
      "A clear seller process for The Woodlands homeowners, from private valuation and preparation through launch, showings, offers, negotiation, and closing.",
    eyebrow: "Seller Process",
    h1: "The Woodlands Seller Process",
    intro:
      "A premium sale is not one event. It is a sequence of decisions that starts before the home goes public and continues through offer review, negotiation, contract risk, and closing.",
    sections: [
      {
        heading: "Private Valuation",
        body:
          "The first step is understanding the property before selecting a public price or launch date. Josh reviews the village or neighborhood, lot setting, floor plan, condition, improvements, recent sales, active competition, seller timing, and the alternatives a likely buyer can choose. The goal is a supported pricing range and a clear explanation of the factors that could move it.",
        checklist: [
          "Verify the property facts, major improvements, known condition concerns, and available records.",
          "Separate relevant closed sales from active, pending, expired, or withdrawn competition.",
          "Define the seller's preferred timing, next-move needs, privacy requirements, and financial priorities."
        ]
      },
      {
        heading: "Preparation Plan",
        body:
          "Preparation should be driven by buyer impact, cost, delay, and risk—not by a generic renovation list. Before launch, Josh and the seller review repairs, paint, lighting, landscaping, cleaning, staging, disclosure readiness, photography, video needs, showing access, and the property's strongest visual story. Work that improves confidence or presentation is prioritized against work that may not return its time or cost.",
        checklist: [
          "Compare an as-is path with a prepared-launch path when the difference may be meaningful.",
          "Organize survey, improvement, warranty, association, utility, and disclosure-related information.",
          "Set the media date only after the property, exterior, access plan, and key documents are ready."
        ]
      },
      {
        heading: "Premium Launch",
        body:
          "A premium launch coordinates price, photography, video, listing copy, property facts, digital exposure, broker communication, showing instructions, and local positioning. The first impression should make the home's value hierarchy easy to understand: setting, architecture, flow, improvements, privacy, outdoor living, and access to the parts of The Woodlands that matter to the intended buyer.",
        checklist: [
          "Approve the price, image order, copy, exclusions, showing instructions, and factual claims before activation.",
          "Explain village and lifestyle value without relying on unverifiable superlatives or generic luxury language.",
          "Set the first reporting date and the market signals that would trigger a strategy discussion."
        ]
      },
      {
        heading: "Offer And Negotiation Review",
        body:
          "A seller should compare more than the headline price. Probable net proceeds, financing strength, appraisal exposure, option and inspection rights, closing date, leaseback needs, concessions, contingencies, and the buyer's ability to perform all shape the result. Josh organizes the terms so the seller can compare value, certainty, timing, and remaining risk before accepting.",
        checklist: [
          "Review estimated net proceeds and major contract terms side by side for every serious offer.",
          "Identify financing, appraisal, inspection, sale-of-other-property, and timing exposure.",
          "Define counteroffer priorities, response timing, backup strategy, and acceptable possession terms."
        ]
      },
      {
        heading: "Showing And Feedback Control",
        body:
          "Showing access, notice requirements, security, occupied-home routines, buyer qualification expectations, open-house decisions, and feedback follow-up should be planned before launch. The process should protect the seller while making the property reasonably accessible to qualified prospects. Feedback becomes useful when it reveals a repeated objection, presentation issue, or competitive weakness—not when one isolated opinion drives the strategy.",
        checklist: [
          "Confirm notice, access, pet, alarm, privacy, valuables, and occupancy procedures before the first showing.",
          "Track showing volume, repeat interest, buyer questions, agent feedback, and comparable activity together.",
          "Distinguish fixable presentation friction from a price, condition, or market-position problem."
        ]
      },
      {
        heading: "Contract And Due-Diligence Management",
        body:
          "Acceptance is the start of contract management, not the end of negotiation. Deadlines for earnest money, option fees, inspection, repair discussions, appraisal, financing, title, survey, association or Township documents, and other obligations require active tracking. The seller should understand which risks remain open, what information is needed, and what decision is due next.",
        checklist: [
          "Maintain a shared timeline for option, financing, appraisal, title, document, and closing milestones.",
          "Evaluate repair or credit requests in the context of contract rights, evidence, alternatives, and net outcome.",
          "Keep backup and relaunch options visible until the transaction's major contingencies are resolved."
        ]
      },
      {
        heading: "Appraisal And Closing Readiness",
        body:
          "When financing requires an appraisal, relevant property documentation, improvements, comparable context, and access should be organized without attempting to influence the appraiser improperly. As closing approaches, the transaction shifts toward final figures, agreed work, title requirements, move-out logistics, utilities, keys, access devices, final walk-through, and the exact possession terms in the contract.",
        checklist: [
          "Prepare accurate improvement and property information that may help explain meaningful differences.",
          "Confirm agreed repairs and documentation before the buyer's final walk-through window.",
          "Review settlement figures, payoff information, wire-safety procedures, possession, and handoff details."
        ]
      },
      {
        heading: "A Final Net And Certainty Review",
        body:
          "The process should finish with the same priorities that shaped the launch. Review estimated net proceeds, credits, prorations, payoff information, closing costs, timing, possession, and any remaining obligations so the seller understands both the financial result and the path to a completed handoff. A strong outcome is one the seller can evaluate—not simply a sale price without context.",
        checklist: [
          "Compare the final figures with the most recent seller net estimate and resolve unexplained differences.",
          "Confirm closing, funding, possession, keys, access devices, utilities, and any leaseback responsibilities.",
          "Retain the signed transaction and property records the seller may need after closing."
        ]
      }
    ],
    faqs: [
      {
        question: "How early should I speak with a listing agent before selling in The Woodlands?",
        answer:
          "Start before committing to repairs, a list price, or a public launch date. An early review creates time to compare an as-is sale with targeted preparation, organize property records, understand current competition, and build the next move around a realistic timeline."
      },
      {
        question: "How is a Woodlands home listing price determined?",
        answer:
          "Pricing should use the most relevant closed sales, pending activity when available, active buyer alternatives, property condition, lot and location, improvements, floor plan, price band, and current demand. Price per square foot is context, not a complete pricing method."
      },
      {
        question: "Does selling a luxury home require a different process?",
        answer:
          "The core transaction steps are similar, but premium properties often require more preparation, documentation, privacy planning, media direction, buyer qualification context, appraisal support, and careful comparison because custom homes may have fewer close substitutes."
      },
      {
        question: "Should a seller always accept the highest offer?",
        answer:
          "Not automatically. Compare probable net proceeds, financing, appraisal risk, inspection and termination rights, contingencies, closing timing, concessions, leaseback or possession terms, and the buyer's ability to close. A slightly lower offer may provide a stronger expected outcome."
      },
      {
        question: "How will I know whether the listing strategy is working?",
        answer:
          "Use an agreed reporting rhythm that combines showing activity, repeat interest, buyer and agent questions, feedback patterns, competing listings, price changes, pending homes, and seller deadlines. Strategy changes should respond to evidence and priorities rather than one isolated comment."
      },
      {
        question: "Can I start the seller process before I am certain I want to move?",
        answer:
          "Yes. A private valuation and preparation conversation can clarify likely value, work that may matter, net-proceeds scenarios, timing, and next-move constraints without requiring an immediate public listing."
      }
    ]
  }
];

export function getTrustPage(slug: string) {
  return trustPages.find((page) => page.slug === slug);
}
