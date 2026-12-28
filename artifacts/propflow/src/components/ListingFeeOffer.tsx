import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { listingFeeEnabled, listingFeePath } from "../lib/listing-fee";

export function ListingFeeOffer() {
  if (!listingFeeEnabled) return null;
  return (
    <section aria-labelledby="listing-fee-offer" className="border-y border-stone-200 bg-[#e8e0d2]">
      <div className="section-shell grid gap-7 md:grid-cols-[1.3fr_.7fr] md:items-center">
        <div>
          <p className="eyebrow text-bronze">Seller representation · VIP Realty</p>
          <h2 id="listing-fee-offer" className="editorial-heading mt-4 text-4xl leading-tight md:text-5xl">Exceptional representation. A 1% listing fee.</h2>
          <p className="mt-4 max-w-xl leading-7 text-neutral-700">Compare a property-specific pricing and marketing strategy with a straightforward listing-side fee for qualifying homes.</p>
          <Link href={listingFeePath} className="button-primary mt-6">Calculate your potential savings <ArrowRight size={17} aria-hidden="true"/></Link>
        </div>
        <div className="border border-stone-400 p-6">
          <p className="editorial-heading text-6xl text-ink">1%</p>
          <p className="mt-3 font-semibold">Listing-side fee · $3,000 minimum</p>
          <p className="mt-2 text-sm leading-6 text-neutral-700">Qualifying homes and written agreement. Buyer-agent compensation and other sale costs are separate. All commissions are negotiable.</p>
        </div>
      </div>
    </section>
  );
}
