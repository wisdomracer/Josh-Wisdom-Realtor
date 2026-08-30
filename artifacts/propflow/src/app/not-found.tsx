import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-white px-6 text-center text-ink">
      <div className="max-w-xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold">Page not found</p>
        <h1 className="mb-5 text-4xl font-semibold tracking-tight md:text-6xl">This page is not available.</h1>
        <p className="mb-8 text-lg leading-8 text-neutral-600">
          Return to The Woodlands Listing Agent homepage for buyer and seller guidance, valuation requests, and local
          market resources.
        </p>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center border border-ink bg-ink px-6 text-sm font-semibold uppercase tracking-[0.18em] text-white"
        >
          Back Home
        </Link>
      </div>
    </main>
  );
}
