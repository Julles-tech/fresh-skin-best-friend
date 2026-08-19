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
        }}
      >
        <svg width="20" height="20" viewBox="0 0 40 40" fill="none">
          <path
            d="M20 10c-5 4-7 8-7 11.5A7 7 0 0 0 20 30a7 7 0 0 0 7-8.5C27 18 25 14 20 10Z"
            fill="#f8f4ea"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
