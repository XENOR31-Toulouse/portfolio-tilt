import { ImageResponse } from "next/og";
import { C } from "@/lib/og";

export const size = { width: 64, height: 64 };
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
          background: C.bg,
          borderRadius: 16,
          color: C.ink,
          fontSize: 50,
          fontWeight: 700,
          letterSpacing: -3,
          paddingBottom: 8,
        }}
      >
        a<span style={{ color: C.accent }}>.</span>
      </div>
    ),
    size,
  );
}
