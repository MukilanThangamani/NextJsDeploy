import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextJS EC2 Deploy",
  description: "Dockerized Next.js app deployed to EC2 via GitHub Actions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
