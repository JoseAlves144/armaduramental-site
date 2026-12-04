import { ImageResponse } from "next/og";

// Ícone da tela inicial do iPhone (180×180, PNG): brasão dourado sobre Night, como a foto de perfil.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0B0E17",
      }}
    >
      <svg viewBox="0 0 100 118" width="112" height="132">
        <path
          d="M50 4 L92 18 V58 C92 86 72 104 50 114 C28 104 8 86 8 58 V18 Z"
          fill="none"
          stroke="#E8B95A"
          strokeWidth="4.5"
        />
        <path
          d="M50 26 C63 26 71 36 71 51 V74 C71 81 67 86 61 89 L58 78 C57 75 55 74 53 74 V60 C57 58 62 58 66 59 L66 53 C60 51 55 51 50 52 C45 51 40 51 34 53 L34 59 C38 58 43 58 47 60 V74 C45 74 43 75 42 78 L39 89 C33 86 29 81 29 74 V51 C29 36 37 26 50 26 Z"
          fill="#E8B95A"
        />
      </svg>
    </div>,
    size,
  );
}
