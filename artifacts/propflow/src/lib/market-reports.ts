export type MarketMetric = {
  label: string;
  value: number | null;
  displayValue: string | null;
  definition: string;
};

export type MarketReport = {
  slug: string;
  geography: string;
  status: "verified" | "awaiting-data" | "stale";
  reportingPeriod: string | null;
  priceSegment: string | null;
  activeListings: MarketMetric;
  pendingListings: MarketMetric;
  closedSales: MarketMetric;
  medianSalePrice: MarketMetric;
  averageSalePrice: MarketMetric;
  medianDaysOnMarket: MarketMetric;
  saleToListRatio: MarketMetric;
  monthsOfInventory: MarketMetric;
  notablePriceReductions: string | null;
  joshCommentary: string | null;
  dataSource: string | null;
  sourceUrl: string | null;
  updatedAt: string | null;
  methodology: string;
};

function emptyMetric(label: string, definition: string): MarketMetric {
  return { label, value: null, displayValue: null, definition };
}

export const marketReports: MarketReport[] = [
  {
    slug: "the-woodlands-market-report",
    geography: "The Woodlands, Texas",
    status: "awaiting-data",
    reportingPeriod: null,
    priceSegment: null,
    activeListings: emptyMetric("Active listings", "Properties actively offered in the verified geography and segment at the reporting cutoff."),
    pendingListings: emptyMetric("Pending listings", "Properties under contract in the verified geography and segment at the reporting cutoff."),
    closedSales: emptyMetric("Closed sales", "Completed sales within the defined reporting period and segment."),
    medianSalePrice: emptyMetric("Median sale price", "The midpoint of verified closed sale prices in the report set."),
    averageSalePrice: emptyMetric("Average sale price", "The arithmetic mean of verified closed sale prices in the report set."),
    medianDaysOnMarket: emptyMetric("Median days on market", "The midpoint of published days-on-market values for verified closed sales."),
    saleToListRatio: emptyMetric("Sale-to-list ratio", "Closed sale price divided by the defined list-price field; original and final list ratios must not be mixed."),
    monthsOfInventory: emptyMetric("Months of inventory", "Active inventory divided by the agreed recent monthly sales pace."),
    notablePriceReductions: null,
    joshCommentary: null,
    dataSource: null,
    sourceUrl: null,
    updatedAt: null,
    methodology: "Figures publish only after geography, status set, property type, price segment, reporting period, calculation rules, source permission and retrieval date are documented. Small samples may be suppressed."
  }
];

export function getMarketReport(slug: string) {
  return marketReports.find((report) => report.slug === slug);
}

export function getReportMetrics(report: MarketReport) {
  return [
    report.activeListings,
    report.pendingListings,
    report.closedSales,
    report.medianSalePrice,
    report.averageSalePrice,
    report.medianDaysOnMarket,
    report.saleToListRatio,
    report.monthsOfInventory
  ];
}
