import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

const fontDir = join(process.cwd(), "assets/fonts")
/** Lexend, the site's typeface, read once per build (OFL, see OFL.txt). */
const fonts = Promise.all([
  readFile(join(fontDir, "Lexend-Regular.ttf")),
  readFile(join(fontDir, "Lexend-Bold.ttf")),
])

export const ogSize = { width: 1200, height: 630 }

/**
 * The social preview: a headline on the left and the staircase climbing to
 * the amber flag on the right, in the brand blues.
 */
export async function brandImage({ title, kicker }: { title: string; kicker?: string }) {
  const steps = [44, 58, 72, 86, 100]
  const [regular, bold] = await fonts
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#ffffff",
          color: "#020626",
          fontFamily: "Lexend",
          padding: "64px 64px 0 64px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 600, paddingBottom: 64 }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 14 }}>
            <svg width="54" height="52" viewBox="0 0 137 132">
              <path fill="#0460e9" d="M1 110h136v21H1zM25 88h112v21H25zM42 65h95v21H42zM59 42h78v21H59zM132 1h5v41h-5z" />
              <path fill="#0460e9" d="M95 1h37v21H95z" />
            </svg>
            <div style={{ fontSize: 40, fontWeight: 700, color: "#0460e9", lineHeight: 1 }}>Ollyymag</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
            {kicker ? (
              <div style={{ fontSize: 27, color: "#4a5272", marginBottom: 18 }}>{kicker}</div>
            ) : null}
            <div style={{ fontSize: title.length > 34 ? 60 : 74, fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.04em" }}>
              {title}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", flex: 1, marginLeft: 40 }}>
          <div style={{ display: "flex", justifyContent: "flex-end", height: 96 }}>
            <div style={{ width: 70, height: 40, background: "#f2b01e" }} />
            <div style={{ width: 8, height: 96, background: "#0460e9" }} />
          </div>
          {/* Narrowest under the flag, widening to the full base */}
          {steps.map((w) => (
            <div
              key={w}
              style={{ width: `${w}%`, height: 64, marginLeft: "auto", marginTop: 6, background: "#0460e9" }}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Lexend", data: regular, weight: 400, style: "normal" },
        { name: "Lexend", data: bold, weight: 700, style: "normal" },
      ],
    }
  )
}
