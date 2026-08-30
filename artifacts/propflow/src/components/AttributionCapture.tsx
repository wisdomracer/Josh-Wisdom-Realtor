"use client";

import { useEffect } from "react";
import { captureLeadAttribution } from "../lib/tracking";

export function AttributionCapture() {
  useEffect(() => {
    captureLeadAttribution();
  }, []);

  return null;
}
