import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#050505",
          color: "#ffffff",
          padding: 72,
          fontFamily: "Arial"
        }}
      >
        <div style={{ display: "flex", color: "#b89246", fontSize: 26, letterSpacing: 8, textTransform: "uppercase" }}>
          TheWoodlandsListingAgent.com
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 0.92, fontWeight: 700, letterSpacing: -4 }}>
            The Woodlands Listing Agent
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              maxWidth: 820,
              color: "rgba(255,255,255,.78)",
              fontSize: 32,
              lineHeight: 1.35
            }}
          >
            Luxury seller strategy, valuation guidance, and premium listing marketing with Josh Wisdom Realtor.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#b89246", fontSize: 24 }}>
          <span>The Woodlands</span>
          <span>Tomball</span>
          <span>Greater Houston</span>
        </div>
      </div>
    ),
    size
  );
}
