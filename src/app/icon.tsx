import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#7d7d4a",
          borderRadius: 7,
          fontFamily: "serif",
          fontSize: 20,
          fontWeight: 600,
          color: "#f8f4ea",
        }}
      >
        F
      </div>
    ),
    { ...size }
  );
}
