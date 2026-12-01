import { ImageResponse } from "next/og";

export const alt =
  "Losewood — Custom Websites, Storefronts & Practical AI Automation";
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
          backgroundColor: "#f7f4ee",
          color: "#1f1b16",
          padding: "64px 72px",
          border: "1px solid rgba(31,27,22,0.12)",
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
                x="4"
                y="4"
                width="56"
                height="56"
                rx="12"
                fill="#f7f4ee"
                stroke="#1f1b16"
                strokeWidth="3"
              />
              <path d="M16 14H26V38H48V48H16V14Z" fill="#1f1b16" />
              <path
                d="M32 14H48V30H39V23H32V14Z"
                fill="#1f1b16"
                fillOpacity="0.22"
              />
              <rect x="32" y="24" width="10" height="10" rx="2" fill="#a23f1c" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                }}
              >
                LOSEWOOD
              </span>
              <span
                style={{
                  fontSize: "13px",
                  color: "#5e554a",
                  letterSpacing: "0.06em",
                }}
              >
                DIGITAL STUDIO · LOSEWOOD.STORE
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
              backgroundColor: "#efe9df",
              fontSize: "15px",
              color: "#1f1b16",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                backgroundColor: "#a23f1c",
              }}
            />
            <span>Packages from ₹14,999</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "62px",
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              fontWeight: 500,
              color: "#1f1b16",
            }}
          >
            Websites, storefronts, and practical AI workflows built to hold up
          </div>
          <div
            style={{
              marginTop: "22px",
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#5e554a",
            }}
          >
            Custom Next.js websites, e-commerce stores, WhatsApp &amp; enquiry
            automation, and dependable maintenance for growing businesses.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(31,27,22,0.14)",
            paddingTop: "24px",
            fontSize: "16px",
            color: "#5e554a",
          }}
        >
          <span>Basic · Professional · Premium · E-commerce · AI Automation</span>
          <span style={{ color: "#a23f1c", fontWeight: 600 }}>
            hello@losewood.store
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
