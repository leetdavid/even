import { ImageResponse } from "next/og";

export const alt = "Even: split expenses with friends";
export const contentType = "image/png";
export const size = { height: 630, width: 1200 };

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(180deg, #2e026d, #15162c)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "center",
          padding: "72px",
          width: "100%",
        }}
      >
        <div
          style={{ display: "flex", fontSize: 120, letterSpacing: "-0.04em" }}
        >
          <span style={{ color: "#cc66ff", marginRight: 28 }}>Even</span>
          <span>the Score</span>
        </div>
        <div style={{ color: "#cfc9dc", fontSize: 38, marginTop: 24 }}>
          Split expenses with friends, roommates and groups.
        </div>
      </div>
    ),
    size,
  );
}
