import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "GTMN", template: "%s - GTMN" },
  description: "Georgia Tech Musicians Network",
  icons: { apple: "/images/GTMaNcolored.jpg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
