import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { business } from "@/config/business";

export const alt =
  "804 Tax — Clarity for every financial decision. Toronto tax and accounting.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "src/assets/og-fonts");

export default async function OgImage() {
  const [manrope, inter, interSemi, logo] = await Promise.all([
    readFile(join(fontDir, "Manrope-SemiBold.ttf")),
    readFile(join(fontDir, "Inter-Regular.ttf")),
    readFile(join(fontDir, "Inter-SemiBold.ttf")),
    readFile(join(process.cwd(), "public/images/logo-804-mark.png")),
  ]);

  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#062c20",
          color: "#ffffff",
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            opacity: 0.55,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -80,
            top: 40,
            width: 380,
            height: 380,
            borderRadius: 999,
            background: "rgba(0,107,60,0.45)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -40,
            bottom: -70,
            display: "flex",
            fontFamily: "Manrope",
            fontSize: 280,
            fontWeight: 600,
            color: "rgba(255,255,255,0.035)",
            letterSpacing: -14,
            lineHeight: 1,
          }}
        >
          804
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
            padding: "36px 48px 40px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              backgroundColor: "#ffffff",
              borderRadius: 999,
              padding: "8px 16px",
            }}
          >
            <img
              src={logoSrc}
              width={92}
              height={40}
              alt=""
              style={{ objectFit: "contain" }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flex: 1,
              alignItems: "center",
              marginTop: 18,
              gap: 36,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                width: 560,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  alignSelf: "flex-start",
                  border: "1px solid rgba(255,255,255,0.16)",
                  backgroundColor: "rgba(255,255,255,0.06)",
                  borderRadius: 999,
                  padding: "7px 14px",
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: 2.4,
                  color: "rgba(255,255,255,0.72)",
                  textTransform: "uppercase",
                }}
              >
                Toronto tax & accounting
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  marginTop: 22,
                  fontFamily: "Manrope",
                  fontSize: 62,
                  fontWeight: 600,
                  lineHeight: 0.98,
                  letterSpacing: -2.6,
                  color: "#ffffff",
                }}
              >
                Clarity for every financial decision.
              </div>

              <div
                style={{
                  display: "flex",
                  marginTop: 22,
                  fontSize: 20,
                  lineHeight: 1.45,
                  color: "rgba(255,255,255,0.68)",
                  maxWidth: 520,
                }}
              >
                Thoughtful tax, accounting, and advisory for individuals and businesses across Toronto and the GTA.
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginTop: 28,
                  gap: 16,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "#ffffff",
                    color: "#14221b",
                    borderRadius: 999,
                    padding: "12px 22px",
                    fontSize: 18,
                    fontWeight: 600,
                    fontFamily: "Manrope",
                  }}
                >
                  Book a consultation
                </div>
                <div
                  style={{
                    display: "flex",
                    fontSize: 18,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.88)",
                  }}
                >
                  {business.phone}
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                width: 508,
                backgroundColor: "#f5f8f5",
                borderRadius: 28,
                border: "1px solid rgba(255,255,255,0.12)",
                padding: 28,
                color: "#14221b",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  paddingBottom: 18,
                  borderBottom: "1px solid #e2e8e4",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <div
                    style={{
                      display: "flex",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: 2,
                      color: "#006b3c",
                      textTransform: "uppercase",
                    }}
                  >
                    How we can help
                  </div>
                  <div
                    style={{
                      display: "flex",
                      marginTop: 8,
                      fontFamily: "Manrope",
                      fontSize: 28,
                      fontWeight: 600,
                      lineHeight: 1.15,
                      letterSpacing: -0.8,
                    }}
                  >
                    One team. A clearer financial picture.
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    backgroundColor: "#006b3c",
                    color: "#ffffff",
                    fontFamily: "Manrope",
                    fontSize: 13,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  804
                </div>
              </div>

              {serviceRow("Personal tax", "Returns, planning, and tax credits")}
              {serviceRow("Business accounting", "Corporate tax, payroll, and bookkeeping")}
              {serviceRow("Advisory & CRA support", "Clear guidance when the stakes are high")}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: 10,
                  backgroundColor: "#062c20",
                  borderRadius: 14,
                  padding: "14px 16px",
                  color: "#ffffff",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <div
                    style={{
                      display: "flex",
                      fontSize: 16,
                      fontWeight: 600,
                      fontFamily: "Manrope",
                    }}
                  >
                    Toronto office
                  </div>
                  <div
                    style={{
                      display: "flex",
                      marginTop: 2,
                      fontSize: 13,
                      color: "rgba(255,255,255,0.55)",
                    }}
                  >
                    Serving clients across the GTA
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.75)",
                  }}
                >
                  804tax.ca
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", data: manrope, style: "normal", weight: 600 },
        { name: "Inter", data: inter, style: "normal", weight: 400 },
        { name: "Inter", data: interSemi, style: "normal", weight: 600 },
      ],
    },
  );
}

function serviceRow(title: string, copy: string) {
  return (
    <div
      key={title}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "12px 4px",
      }}
    >
      <div
        style={{
          display: "flex",
          width: 40,
          height: 40,
          borderRadius: 10,
          backgroundColor: "#eaf5ef",
          alignItems: "center",
          justifyContent: "center",
          color: "#006b3c",
          fontFamily: "Manrope",
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        {title === "Personal tax" ? "T1" : title === "Business accounting" ? "T2" : "CRA"}
      </div>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            display: "flex",
            fontSize: 16,
            fontWeight: 600,
            color: "#14221b",
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 2,
            fontSize: 13,
            color: "#5c6b64",
          }}
        >
          {copy}
        </div>
      </div>
    </div>
  );
}
