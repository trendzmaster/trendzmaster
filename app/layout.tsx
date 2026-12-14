import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrendzMaster — Movies, Dramas & Entertainment",
  description: "Discover movies, dramas, web series and entertainment updates on TrendzMaster.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
