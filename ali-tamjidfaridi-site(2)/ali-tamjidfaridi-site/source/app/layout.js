import "./globals.css";
import { readStore } from "../lib/store";

export async function generateMetadata() {
  const { profile } = readStore();
  return {
    title: `${profile.name} — ${profile.role}`,
    description: profile.bio,
  };
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f9f8",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&family=Manrope:wght@400..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
