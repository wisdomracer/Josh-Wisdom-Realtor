// Draft pricing terms; do not enable until VIP Realty and Josh confirm in writing.
export const listingFeeEnabled = process.env.LISTING_FEE_OFFER_ENABLED === "true";
export const listingFeeRate = 0.01;
export const listingFeeMinimum = 3000;
export const listingFeePath = "/the-woodlands-1-percent-listing-agent";
export const listingFeeTomballPath = "/tomball-1-percent-listing-agent";

export function compareListingFees(price: number, comparisonPercent: number, minimum = listingFeeMinimum) {
  if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(comparisonPercent) ||
      comparisonPercent < 0 || comparisonPercent > 100 || !Number.isFinite(minimum) || minimum < 0) {
    return null;
  }
  const proposed = Math.round(Math.max(price * listingFeeRate, minimum) * 100) / 100;
  const comparison = Math.round(price * comparisonPercent) / 100;
  return { proposed, comparison, difference: Math.round((comparison - proposed) * 100) / 100 };
}
