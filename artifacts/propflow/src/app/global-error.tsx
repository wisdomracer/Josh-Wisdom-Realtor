"use client";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <head>
        <title>Page Error | Josh Wisdom Realtor</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body className="bg-white text-ink">
        <main className="grid min-h-screen place-items-center px-6 text-center">
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold">Temporary page error</p>
            <h1 className="mb-5 text-4xl font-semibold tracking-tight md:text-6xl">This page could not load.</h1>
            <p className="mb-8 text-lg leading-8 text-neutral-600">
              Try the page again, or return to the Josh Wisdom Realtor homepage for Woodlands buyer and seller guidance.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-12 items-center justify-center border border-ink bg-ink px-6 text-sm font-semibold uppercase tracking-[0.18em] text-white"
              >
                Try Again
              </button>
              <a
                href="/"
                className="inline-flex h-12 items-center justify-center border border-ink px-6 text-sm font-semibold uppercase tracking-[0.18em] text-ink"
              >
                Back Home
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
