import { ImageResponse } from "next/og";

export const alt = "BUN THEORY — Burgers, Reimagined. | Losewood Concept";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0B0B",
          color: "#F5F0E6",
          padding: "64px 72px",
          border: "1px solid rgba(255,212,71,0.28)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <svg
              width="48"
              height="48"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 13C5 8.02944 9.92487 4 16 4C22.0751 4 27 8.02944 27 13H5Z"
                fill="#FFD447"
              />
              <rect x="4" y="15.5" width="24" height="3.5" rx="1.75" fill="#F5F0E6" />
              <path
                d="M5 21.5H27V23.5C27 25.9853 24.9853 28 22.5 28H9.5C7.01472 28 5 25.9853 5 23.5V21.5Z"
                fill="#FFD447"
              />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "28px", fontWeight: 700 }}>
                BUN THEORY
              </span>
              <span style={{ fontSize: "14px", color: "#A6A6A6" }}>
                Burgers, Reimagined · Siliguri Concept
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              backgroundColor: "#FFD447",
              color: "#0B0B0B",
              fontSize: "15px",
              fontWeight: 700,
            }}
          >
            Concept Project · Losewood
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "880px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              color: "#F5F0E6",
            }}
          >
            NOT JUST A BURGER.
          </div>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              color: "#FFD447",
            }}
          >
            A WHOLE THEORY.
          </div>
          <div
            style={{
              marginTop: "22px",
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#C9C3B8",
            }}
          >
            Interactive menu, custom 6-layer burger builder, persistent cart,
            and simulated checkout flow.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(245,240,230,0.14)",
            paddingTop: "22px",
            fontSize: "16px",
            color: "#A6A6A6",
          }}
        >
          <span>Menu from ₹99 · Siliguri Demonstration</span>
          <span style={{ color: "#FFD447" }}>Designed by Losewood</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
