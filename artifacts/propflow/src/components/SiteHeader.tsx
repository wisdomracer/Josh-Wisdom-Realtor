import Link from "next/link";
import { Menu, MessageSquare, Phone, X } from "lucide-react";
import { agentPhone, agentPhoneHref, agentTextHref, valuationFormHref } from "../lib/site";
import { TrackedLink } from "./TrackedLink";

type SiteHeaderProps = {
  variant?: "overlay" | "light";
};

const navigation = [
  { label: "Sell", href: "/sell-with-josh" },
  { label: "Marketing", href: "/luxury-home-marketing" },
  { label: "Communities", href: "/communities" },
  { label: "Insights", href: "/market-insights" },
  { label: "About", href: "/about-josh" },
  { label: "Contact", href: "/contact" }
];

export function SiteHeader({ variant = "light" }: SiteHeaderProps) {
  const overlay = variant === "overlay";

  return (
    <header
      className={
        overlay
          ? "fixed inset-x-0 top-0 z-30 border-b border-white/15 bg-black/55 px-5 py-4 text-white backdrop-blur-xl md:px-10"
          : "relative z-30 border-b border-neutral-200 bg-white px-5 py-4 text-ink md:px-10"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link href="/" className="shrink-0 text-sm font-semibold uppercase tracking-[0.28em]">
          Josh Wisdom
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 text-[0.68rem] font-bold uppercase tracking-[0.16em] xl:flex">
          {navigation.map((item) => (
            item.href === "/contact" ? (
              <TrackedLink key={item.href} href={item.href} eventName="click_contact_path" eventParams={{ placement: "primary_navigation" }} className="transition hover:text-gold">
                {item.label}
              </TrackedLink>
            ) : (
              <Link key={item.href} href={item.href} className="transition hover:text-gold">{item.label}</Link>
            )
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <TrackedLink
            href={valuationFormHref}
            eventName="click_home_value"
            eventParams={{ placement: overlay ? "overlay_header" : "site_header" }}
            className={`hidden h-11 items-center justify-center border border-gold bg-gold px-4 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-black transition hover:bg-white sm:inline-flex ${
              overlay ? "hover:border-white" : ""
            }`}
          >
            Valuation Form
          </TrackedLink>

          <details className="group relative xl:hidden">
            <summary
              className={`flex h-11 cursor-pointer list-none items-center justify-center gap-2 border px-4 text-xs font-bold uppercase tracking-[0.16em] [&::-webkit-details-marker]:hidden ${
                overlay ? "border-white/50 bg-black/30 text-white" : "border-neutral-300 bg-white text-ink"
              }`}
              aria-label="Menu: open site navigation"
            >
              <Menu size={18} className="group-open:hidden" aria-hidden="true" />
              <X size={18} className="hidden group-open:block" aria-hidden="true" />
              <span className="hidden min-[390px]:inline">Menu</span>
            </summary>

            <div
              className={`absolute right-0 top-[calc(100%+0.75rem)] w-[min(21rem,calc(100vw-2.5rem))] border p-3 shadow-2xl ${
                overlay ? "border-white/20 bg-ink text-white" : "border-neutral-200 bg-white text-ink"
              }`}
            >
              <nav aria-label="Mobile navigation" className="grid">
                {navigation.map((item) => (
                  item.href === "/contact" ? (
                  <TrackedLink
                    key={item.href}
                    href={item.href}
                    eventName="click_contact_path"
                    eventParams={{ placement: "mobile_navigation" }}
                    className={`border-b px-4 py-3 font-semibold transition hover:text-gold ${
                      overlay ? "border-white/10" : "border-neutral-100"
                    }`}
                  >
                    {item.label}
                  </TrackedLink>
                  ) : (
                    <Link key={item.href} href={item.href} className={`border-b px-4 py-3 font-semibold transition hover:text-gold ${overlay ? "border-white/10" : "border-neutral-100"}`}>{item.label}</Link>
                  )
                ))}
              </nav>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <TrackedLink
                  href={agentPhoneHref}
                  eventName="click_call"
                  eventParams={{ placement: "mobile_menu" }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 bg-gold px-3 text-xs font-bold uppercase tracking-[0.12em] text-black"
                >
                  <Phone size={16} aria-hidden="true" /> Call
                </TrackedLink>
                <TrackedLink
                  href={agentTextHref}
                  eventName="click_text"
                  eventParams={{ placement: "mobile_menu" }}
                  className={`inline-flex min-h-12 items-center justify-center gap-2 border px-3 text-xs font-bold uppercase tracking-[0.12em] ${
                    overlay ? "border-white/30" : "border-neutral-300"
                  }`}
                >
                  <MessageSquare size={16} aria-hidden="true" /> Text
                </TrackedLink>
              </div>
              <p className={`mt-3 px-2 text-center text-xs ${overlay ? "text-white/60" : "text-neutral-500"}`}>
                Direct: {agentPhone}
              </p>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
