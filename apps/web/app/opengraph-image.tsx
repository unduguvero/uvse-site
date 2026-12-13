import { ImageResponse } from "next/og";

export const alt = "Undugu Vero, a community platform supporting Undugu Kawangware and Undugu Imara.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: 68, position: "relative", overflow: "hidden", background: "linear-gradient(125deg, #f6f4f1 0%, #f6f4f1 61%, #e8efdf 100%)", color: "#1c1f1d", fontFamily: "Arial, sans-serif" }}>
      <div style={{ position: "absolute", right: -145, top: -150, width: 590, height: 910, borderRadius: "50%", background: "linear-gradient(160deg, #006850, #004f2e)" }} />
      <div style={{ position: "absolute", right: 100, top: 105, width: 300, height: 300, borderRadius: "50%", border: "2px solid rgba(244, 196, 48, .7)" }} />
      <div style={{ display: "flex", flexDirection: "column", position: "relative", width: "100%", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 34 }}>
          <span style={{ display: "flex", width: 54, height: 54, alignItems: "center", justifyContent: "center", borderRadius: "50%", border: "3px solid #e8ae2d", background: "#ffffff", color: "#2e6d44", fontSize: 34, fontWeight: 700 }}>U</span>
          <span style={{ fontSize: 29, fontWeight: 700, letterSpacing: -1 }}>Undugu Vero</span>
        </div>
        <div style={{ color: "#006850", fontSize: 18, fontWeight: 700, letterSpacing: 3, marginBottom: 18 }}>COMMUNITY, PURPOSE, PARTICIPATION</div>
        <div style={{ maxWidth: 850, fontSize: 68, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5 }}>Growing stronger, together.</div>
        <div style={{ display: "flex", maxWidth: 780, marginTop: 28, color: "#405449", fontSize: 23, lineHeight: 1.4 }}>A community platform supporting Undugu Kawangware and Undugu Imara.</div>
      </div>
      <div style={{ display: "flex", position: "absolute", right: 0, bottom: 0, width: 470, height: 18, background: "#f4c430" }} />
    </div>,
    size,
  );
}
