import { ImageResponse } from "next/og";

export const alt =
  "The Ember & Oak — Luxury Specialty Coffee House | Siliguri";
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
          backgroundColor: "#17120F",
          color: "#F4E9DA",
          padding: "64px 72px",
          border: "1px solid rgba(198,139,82,0.28)",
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
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg
              width="52"
              height="52"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="3"
                y="3"
                width="58"
                height="58"
                rx="29"
                fill="#17120F"
                stroke="#C68B52"
                strokeWidth="2.5"
              />
              <path
                d="M32 14C22.5 19.5 18 27.5 18 35.5C18 43.5 24.2 50 32 50C39.8 50 46 43.5 46 35.5C46 27.5 41.5 19.5 32 14Z"
                stroke="#F4E9DA"
                strokeWidth="2.5"
              />
              <path
                d="M32 17C29 25 35 37 32 47"
                stroke="#C68B52"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "26px", letterSpacing: "0.06em" }}>
                THE EMBER &amp; OAK
              </span>
              <span
                style={{
                  fontSize: "13px",
                  color: "#B9A895",
                  letterSpacing: "0.18em",
                }}
              >
                SPECIALTY COFFEE HOUSE · SILIGURI
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "8px 16px",
              borderRadius: "9999px",
              border: "1px solid rgba(198,139,82,0.45)",
              color: "#C68B52",
              fontSize: "14px",
            }}
          >
            Concept Showcase · Losewood
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "880px" }}>
          <div
            style={{
              fontSize: "70px",
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              color: "#F4E9DA",
            }}
          >
            A Ritual Worth Slowing Down For.
          </div>
          <div
            style={{
              marginTop: "22px",
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#B9A895",
            }}
          >
            Single-origin pours, smoked oak signature lattes, and unhurried
            evening sessions in Siliguri, West Bengal.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244,233,218,0.14)",
            paddingTop: "24px",
            fontSize: "16px",
            color: "#B9A895",
          }}
        >
          <span>Mon–Fri 8 AM – 10 PM · Sat–Sun 8 AM – 11 PM</span>
          <span style={{ color: "#C68B52" }}>Designed by Losewood</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
