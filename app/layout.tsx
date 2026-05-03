import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlagiarismGuard – Detect Plagiarism Risk Before Submission",
  description:
    "Real-time plagiarism detection for educators. Monitor student writing patterns during drafting and flag risks before final submission."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="0a41d962-6d56-48bc-a5d6-82e41eb4e74c"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
