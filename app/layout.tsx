import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog Customer Impact Analyzer",
  description: "Analyze customer impact of code changes. Scan changelogs and git commits to predict which customers will be affected by breaking changes or new features."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2cf351ee-3d9c-4ce7-85e5-0745b6129804"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
