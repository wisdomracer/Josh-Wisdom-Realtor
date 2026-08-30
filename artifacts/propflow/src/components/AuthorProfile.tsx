import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  agentName,
  agentPhone,
  agentPhoneHref,
  brokerageAddress,
  brokerageName,
  complianceConfig
} from "../lib/site";

type AuthorProfileProps = {
  updated?: string;
  context?: "article" | "guide" | "answers" | "tool";
};

const contextLabels = {
  article: "About The Author",
  guide: "Guide Author",
  answers: "Local Answers By",
  tool: "Tool Prepared By"
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${value}T12:00:00Z`));
}

export function AuthorProfile({ updated, context = "article" }: AuthorProfileProps) {
  return (
    <section aria-labelledby={`author-profile-${context}`} className="border border-neutral-200 bg-bone p-6 md:p-8">
      <div className="grid gap-6 sm:grid-cols-[auto_1fr]">
        {complianceConfig.headshotUrl ? (
          <img
            src={complianceConfig.headshotUrl}
            alt={`${agentName}, real estate agent with ${brokerageName}`}
            width={112}
            height={112}
            loading="lazy"
            className="size-28 object-cover"
          />
        ) : (
          <div className="grid size-20 place-items-center bg-ink text-xl font-semibold tracking-[0.18em] text-gold-soft sm:size-28" aria-hidden="true">
            JW
          </div>
        )}

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{contextLabels[context]}</p>
          <h2 id={`author-profile-${context}`} className="mt-3 text-3xl font-semibold tracking-tight">{agentName}</h2>
          <p className="mt-3 leading-7 text-neutral-600">
            Josh is a real estate agent with {brokerageName} focused on listing strategy, luxury-home due diligence,
            property-specific research, and practical buyer and seller guidance for The Woodlands and North Houston.
            Site content separates verified facts, current research, and professional referrals from assumptions that
            require address-level confirmation.
          </p>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            <Link href="/about-josh" className="inline-flex items-center gap-2">
              Professional profile <ArrowRight size={16} className="text-gold" aria-hidden="true" />
            </Link>
            <Link href="/trust/media-credits" className="inline-flex items-center gap-2">
              Editorial standards <ShieldCheck size={16} className="text-gold" aria-hidden="true" />
            </Link>
            <a href={agentPhoneHref} className="inline-flex items-center gap-2">
              Call {agentPhone} <Phone size={16} className="text-gold" aria-hidden="true" />
            </a>
          </div>

          {complianceConfig.harProfileUrl || complianceConfig.googleBusinessProfileUrl ? (
            <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold">
              {complianceConfig.harProfileUrl ? (
                <a href={complianceConfig.harProfileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                  HAR profile <ExternalLink size={15} className="text-gold" aria-hidden="true" />
                </a>
              ) : null}
              {complianceConfig.googleBusinessProfileUrl ? (
                <a href={complianceConfig.googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                  Google business profile <ExternalLink size={15} className="text-gold" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : null}

          <div className="mt-5 flex flex-col gap-2 border-t border-neutral-200 pt-4 text-xs leading-6 text-neutral-500 sm:flex-row sm:flex-wrap sm:gap-x-6">
            <span className="inline-flex items-start gap-2"><MapPin size={15} className="mt-1 shrink-0 text-gold" aria-hidden="true" /> {brokerageName}, {brokerageAddress}</span>
            {complianceConfig.licenseInfo ? <span>{complianceConfig.licenseInfo}</span> : null}
            {updated ? <span>Content reviewed {formatDate(updated)}</span> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
