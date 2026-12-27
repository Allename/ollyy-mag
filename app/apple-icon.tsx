import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

/** Home-screen icon: the staircase mark on white with room around it. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
        <svg width="120" height="116" viewBox="0 0 137 132">
          <path fill="#0460e9" d="M1 110h136v21H1zM25 88h112v21H25zM42 65h95v21H42zM59 42h78v21H59zM132 1h5v41h-5z" />
          <path fill="#f2b01e" d="M95 1h37v21H95z" />
        </svg>
      </div>
    ),
    size
  )
}
