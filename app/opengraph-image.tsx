import { ImageResponse } from "next/og";

export const alt = "Mokash Kumar, software and applied AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#ffd400", color: "#141414" }}>
        <div style={{ display: "flex", fontSize: 36 }}>Mokash Kumar</div>
        <div style={{ display: "flex", fontSize: 80, lineHeight: 1.1, maxWidth: 1000 }}>Software and applied AI for problems close to home.</div>
        <div style={{ display: "flex" }}>
          <div style={{ display: "flex", background: "#141414", color: "#ffd400", padding: "14px 24px", borderRadius: 10, fontSize: 30 }}>1st place, DITE Hackathon ’26</div>
        </div>
      </div>
    ),
    size,
  );
}
