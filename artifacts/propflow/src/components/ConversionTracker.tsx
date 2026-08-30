"use client";

import { useEffect } from "react";
import { trackEvent } from "../lib/tracking";

type ConversionTrackerProps = {
  eventName: string;
  params?: Record<string, string | number | boolean | undefined>;
};

export function ConversionTracker({ eventName, params = {} }: ConversionTrackerProps) {
  useEffect(() => {
    trackEvent(eventName, params);
  }, [eventName, params]);

  return null;
}
