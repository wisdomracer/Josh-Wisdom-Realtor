"use client";

import type { ReactNode } from "react";
import { trackEvent } from "../lib/tracking";

type TrackedLinkProps = {
  href: string;
  eventName: string;
  eventParams?: Record<string, string | number | boolean | undefined>;
  className?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  rel?: string;
  children: ReactNode;
};

export function TrackedLink({ href, eventName, eventParams = {}, className, target, rel, children }: TrackedLinkProps) {
  return (
    <a href={href} className={className} target={target} rel={rel} onClick={() => trackEvent(eventName, eventParams)}>
      {children}
    </a>
  );
}
