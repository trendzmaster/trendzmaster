import { ImageResponse } from "next/og";

export const runtime = "edge";
export const contentType = "image/png";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          color: "#ffffff",
          background: "linear-gradient(125deg, #080d23 0%, #172c52 58%, #2d6076 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ position: "absolute", right: -80, top: -150, width: 650, height: 650, borderRadius: 400, border: "2px solid rgba(130,225,230,.18)", display: "flex" }} />
        <div style={{ position: "absolute", right: 10, top: -95, width: 500, height: 500, borderRadius: 300, border: "2px solid rgba(130,225,230,.16)", display: "flex" }} />
        <div style={{ position: "absolute", right: 105, top: -35, width: 310, height: 310, borderRadius: 200, background: "radial-gradient(circle, rgba(80,210,220,.28), rgba(80,210,220,0))", display: "flex" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 225, background: "linear-gradient(90deg, rgba(5,15,34,.98), rgba(12,30,53,.72))", display: "flex", flexDirection: "column", borderTop: "3px solid rgba(228,195,128,.65)" }}>
          <div style={{ height: 25, margin: "0 70px", display: "flex", justifyContent: "space-between" }}>
            {["#d5b878", "#e7ecee", "#89bfd0", "#d5b878", "#e7ecee", "#89bfd0", "#d5b878"].map((color, i) => (
              <div key={i} style={{ width: 10, height: 195, background: color, opacity: .6 }} />
            ))}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 24, background: "#050b18" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "68px 0 0 72px", width: 760, zIndex: 2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#a8dfe6", fontSize: 18, fontWeight: 700, letterSpacing: 4 }}>
            <div style={{ width: 9, height: 28, background: "#59d0d9", borderRadius: 5 }} />
            TRENDZMASTER  /  WORLD NEWS
          </div>
          <div style={{ marginTop: 45, fontSize: 78, fontWeight: 900, lineHeight: 1.02, letterSpacing: -3 }}>G20 SUMMIT</div>
          <div style={{ marginTop: 2, fontSize: 96, fontWeight: 900, lineHeight: 1, letterSpacing: -4, color: "#e7c989" }}>2026</div>
          <div style={{ marginTop: 28, width: 430, height: 3, background: "#59d0d9" }} />
          <div style={{ marginTop: 23, fontSize: 31, fontWeight: 800, letterSpacing: 3 }}>MIAMI, FLORIDA</div>
          <div style={{ marginTop: 10, fontSize: 21, color: "#b9ccdf", letterSpacing: 3 }}>DECEMBER 14–15</div>
          <div style={{ marginTop: 22, fontSize: 17, color: "#d5e5ef", letterSpacing: 1.3 }}>TRADE  •  AI  •  UKRAINE  •  GLOBAL ECONOMY</div>
        </div>
        <div style={{ position: "absolute", right: 120, top: 125, width: 265, height: 265, borderRadius: 200, border: "3px solid rgba(114,218,226,.6)", background: "radial-gradient(circle at 35% 30%, rgba(116,211,220,.46), rgba(15,49,82,.08) 66%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 175, height: 245, borderRadius: "50%", border: "2px solid rgba(193,238,239,.42)", display: "flex" }} />
          <div style={{ position: "absolute", width: 240, height: 2, background: "rgba(193,238,239,.35)" }} />
          <div style={{ position: "absolute", width: 2, height: 240, background: "rgba(193,238,239,.35)" }} />
        </div>
        <div style={{ position: "absolute", right: 92, bottom: 75, width: 350, height: 35, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {["#c9474d", "#f2f3f0", "#2c73a4", "#e1b84e", "#2e9866", "#ffffff", "#d94b4f"].map((color, i) => (
            <div key={i} style={{ width: 38, height: 26, borderRadius: 3, background: color, border: "1px solid rgba(255,255,255,.4)" }} />
          ))}
        </div>
        <div style={{ position: "absolute", right: 70, bottom: 28, fontSize: 14, fontWeight: 700, letterSpacing: 2, color: "#b7dce2" }}>TRENDZMASTER</div>
      </div>
    ),
    { width: 1200, height: 675 }
  );
}
