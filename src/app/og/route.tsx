import { ImageResponse } from "next/og";

export const runtime = "edge";

function clean(value: string | null, max: number): string {
  return (value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title =
    clean(searchParams.get("title"), 90) ||
    "Kill the Student SaaS Tax with Open Source";
  const subtitle =
    clean(searchParams.get("subtitle"), 150) ||
    "309 verified open-source tools, 103 paid SaaS swaps, 8GB RAM checks and Docker Compose snippets.";
  const tag = clean(searchParams.get("tag"), 40) || "ossvault.xyz";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 68px 46px",
          backgroundColor: "#08080a",
          backgroundImage:
            "radial-gradient(circle at 88% 8%, rgba(250,204,21,0.24), transparent 44%), radial-gradient(circle at 4% 96%, rgba(250,204,21,0.12), transparent 38%)",
          color: "#fafafa",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 46,
                height: 46,
                borderRadius: 13,
                backgroundColor: "#FACC15",
                color: "#08080a",
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              O
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 29,
                fontWeight: 700,
                letterSpacing: -0.5,
              }}
            >
              Oss<span style={{ color: "#FACC15" }}>Vault</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid rgba(250,204,21,0.4)",
              borderRadius: 999,
              padding: "9px 18px",
              fontSize: 17,
              fontWeight: 700,
              color: "#FACC15",
            }}
          >
            {tag}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 58,
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: -2.2,
              maxWidth: 1040,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 25,
              lineHeight: 1.36,
              color: "#a1a1aa",
              maxWidth: 1020,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 20,
            fontSize: 20,
            color: "#d4d4d8",
          }}
        >
          <div style={{ display: "flex", color: "#FACC15", fontWeight: 700 }}>
            ossvault.xyz
          </div>
          <div style={{ display: "flex" }}>
            309 tools · 103 paid swaps · 19 categories
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    }
  );
}
