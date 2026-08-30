export type ContentStatus = "verified-existing" | "requires-josh-approval" | "not-supplied";

export const businessProfileStatus = {
  publicName: { value: "Josh Wisdom", status: "verified-existing" as ContentStatus },
  brokerage: { value: "VIP Realty", status: "verified-existing" as ContentStatus },
  phone: { value: "832-981-8920", status: "verified-existing" as ContentStatus },
  email: { value: "WisdomRacer@gmail.com", status: "verified-existing" as ContentStatus },
  brokerageApprovedBiography: { value: "", status: "not-supplied" as ContentStatus },
  legalProfessionalName: { value: "", status: "requires-josh-approval" as ContentStatus },
  licenseDisclosure: { value: "", status: "not-supplied" as ContentStatus },
  investorExperienceWording: { value: "", status: "not-supplied" as ContentStatus },
  professionalDomainEmail: { value: "", status: "not-supplied" as ContentStatus },
  headshot: { value: "", status: "not-supplied" as ContentStatus },
  heroPhotography: { value: "", status: "not-supplied" as ContentStatus },
  selectedTransactions: { value: "", status: "not-supplied" as ContentStatus },
  genuineTestimonials: { value: "", status: "not-supplied" as ContentStatus },
  marketDataSource: { value: "", status: "not-supplied" as ContentStatus },
  leadDelivery: { value: "", status: "not-supplied" as ContentStatus },
  analytics: { value: "", status: "not-supplied" as ContentStatus }
} as const;

export const missingBusinessInputs = Object.entries(businessProfileStatus)
  .filter(([, item]) => item.status !== "verified-existing")
  .map(([key]) => key);
