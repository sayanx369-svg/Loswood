import { ImageResponse } from "next/og";

export const alt =
  "Losewood — Digital Experiences. Crafted with Purpose.";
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
          backgroundColor: "#171411",
          color: "#F5EFE6",
          padding: "64px 72px",
          border: "1px solid rgba(215, 190, 157, 0.16)",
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
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <svg
              width="62"
              height="62"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="og-champagne"
                  x1="12"
                  y1="11"
                  x2="67"
                  y2="67"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#F2E7D6" />
                  <stop offset="55%" stopColor="#D7BE9D" />
                  <stop offset="100%" stopColor="#B69370" />
                </linearGradient>
              </defs>
              <path
                d="M12 11C23.5 19.5 31 31.5 27.5 43.5C24.5 52.5 17.5 58 12 61.5V11Z"
                fill="url(#og-champagne)"
              />
              <path
                d="M17.5 57.5C25.5 42.5 41.5 37.5 64 37.5C61 46.5 49.5 49.5 33 50.5C25.5 51 20.5 53.5 17.5 57.5Z"
                fill="url(#og-champagne)"
              />
              <path
                d="M12 67H42C55.5 67 64 59.2 66.5 48C54 51.8 39 51.8 23.5 58.2C18.5 60.4 14.5 63.2 12 67Z"
                fill="url(#og-champagne)"
              />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "34px",
                  fontWeight: 400,
                  letterSpacing: "-0.02em",
                  color: "#F5EFE6",
                }}
              >
                Losewood
              </span>
              <span
                style={{
                  fontSize: "13px",
                  color: "#B9A996",
                  letterSpacing: "0.08em",
                  marginTop: "4px",
                }}
              >
                Digital Experiences. Crafted with Purpose.
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "8px",
              border: "1px solid rgba(215, 190, 157, 0.25)",
              backgroundColor: "rgba(255, 255, 255, 0.04)",
              fontSize: "15px",
              color: "#D7BE9D",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                backgroundColor: "#D7BE9D",
              }}
            />
            <span>Packages from ₹999</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "940px" }}>
          <div
            style={{
              fontSize: "58px",
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              fontWeight: 400,
              color: "#F5EFE6",
            }}
          >
            Websites, storefronts, and practical AI workflows built to hold up
          </div>
          <div
            style={{
              marginTop: "22px",
              fontSize: "23px",
              lineHeight: 1.45,
              color: "#B9A996",
            }}
          >
            Custom Next.js websites, e-commerce stores, workflow automation, and
            dependable maintenance for growing businesses.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(215, 190, 157, 0.16)",
            paddingTop: "24px",
            fontSize: "16px",
            color: "#D4C7B7",
          }}
        >
          <span>losewood.store · Basic · Professional · Premium · E-commerce · AI</span>
          <span style={{ color: "#D7BE9D", fontWeight: 500 }}>
            hellolosewood@gmail.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
