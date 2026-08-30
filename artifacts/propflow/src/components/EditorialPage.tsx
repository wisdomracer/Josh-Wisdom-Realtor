import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { agentName, agentPhone, agentPhoneHref, valuationFormHref } from "../lib/site";
import { TrackedLink } from "./TrackedLink";

export function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-neutral-600">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link className="underline-offset-4 hover:underline" href="/">Home</Link></li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-ink">{current}</li>
      </ol>
    </nav>
  );
}

export function EditorialPageHeader({ eyebrow, title, intro, current }: { eyebrow: string; title: string; intro: string; current: string }) {
  return (
    <header className="section-shell">
      <Breadcrumbs current={current} />
      <p className="eyebrow mt-12 text-bronze">{eyebrow}</p>
      <h1 className="editorial-heading mt-6 max-w-5xl text-5xl leading-[1.02] md:text-7xl">{title}</h1>
      <p className="mt-7 max-w-3xl text-lg leading-8 text-neutral-600 md:text-xl md:leading-9">{intro}</p>
    </header>
  );
}

export function FinalSellerCta({ title = "Considering a move? Begin with a private conversation.", placement }: { title?: string; placement: string }) {
  return (
    <section className="bg-ink text-white">
      <div className="section-shell text-center">
        <p className="eyebrow text-[#dfc894]">Private Consultation</p>
        <h2 className="editorial-heading mx-auto mt-5 max-w-4xl text-5xl leading-[1.02] md:text-7xl">{title}</h2>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <TrackedLink href={valuationFormHref} eventName="click_home_value" eventParams={{ placement }} className="button-primary">
            Request a Private Home Valuation <ArrowRight size={17} aria-hidden="true" />
          </TrackedLink>
          <TrackedLink href={agentPhoneHref} eventName="click_call" eventParams={{ placement }} className="button-secondary-dark">
            <Phone size={17} aria-hidden="true" /> Call {agentName} · {agentPhone}
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
