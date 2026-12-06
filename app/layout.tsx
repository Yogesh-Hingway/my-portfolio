import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yogesh-hingway.vercel.app"),
  title: "Yogesh Hingway — Software Engineer | AI/ML",
  description:
    "Yogesh Hingway is a versatile software engineer building backend and web applications, data-driven products, and AI/ML projects. Experienced with .NET, Python, APIs, and enterprise systems.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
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
