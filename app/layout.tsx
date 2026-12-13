import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "finintel — Financial Intelligence & Evidence Engine",
  description: "Deterministic SEC filing analysis, anomaly detection, and claim verification"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-obsidian text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}