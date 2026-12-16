import type { Metadata } from "next";
import { Anek_Devanagari } from "next/font/google";
import "./globals.css";

const anek = Anek_Devanagari({ subsets: ["latin"], axes: ["wdth"] });

const title = "Yogesh Hingway, software engineer in Indore";
const description =
  "Over three years of .NET and SAP systems, and an air-quality forecasting platform built for an M.Tech. See the work, download the résumé, or write to me.";

export const metadata: Metadata = {
  metadataBase: new URL("https://yogesh-hingway.vercel.app"),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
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
    <html lang="en" className={anek.className} suppressHydrationWarning>
      <head>
        {/* Applies a saved theme before the first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("portfolio-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
