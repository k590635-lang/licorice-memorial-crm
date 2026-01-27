import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Licorice Memorial CRM",
  description: "Licorice Memorial CRM Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
