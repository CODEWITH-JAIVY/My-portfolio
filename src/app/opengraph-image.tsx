import { ImageResponse } from "next/og";
import { person as p } from "../data/portfolio";
export const alt = p.name + " · " + p.role;
export const size = { width: 1200, height: 630 };
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#0B0E11",
        color: "#F4F5F7",
        width: "100%",
        height: "100%",
        padding: 90,
        fontSize: 80,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 34,
          color: "#62E6B5",
          marginBottom: 42,
        }}
      >
        {p.role} · {p.specialty}
      </div>
      {p.name}
    </div>,
    size,
  );
}
