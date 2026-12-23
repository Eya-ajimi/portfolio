import type { Metadata } from "next";
import "./globals.css";
import "./theme.css";

export const metadata: Metadata = {
  title: "Eya Lajimi — AI Engineer & Data Science",
  description: "Portfolio of Eya Lajimi, final-year Data Science Engineering student focused on AI, GenAI, RAG and intelligent applications.",
  metadataBase: new URL("https://example.com")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..500;1,9..144,300..500&display=swap" /></head><body>{children}</body></html>;
}
