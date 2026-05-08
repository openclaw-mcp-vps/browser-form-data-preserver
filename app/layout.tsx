import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormGuard — Never Lose Form Data Again",
  description: "Auto-save form inputs across browser sessions and crashes with instant recovery alerts. $9/mo."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bc787c6b-fe1f-48e2-9b08-9fa3a4829e2c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
