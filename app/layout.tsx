import type { Metadata } from "next";
import { Bottom } from "@/components/market/Market";
import "./globals.css";
import "./market.css";
import "./studio.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://gamadynamics.com.au"),
  title: "GAMA Dynamics",
  description: "Independent Australian software and games.",
  icons: { icon: "/11-gama-favicon-32.webp", apple: "/brand/logo-transp.png" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU">
      <body>
        <a className="skip-site legacy-skip" href="#main-content">
          Skip to content
        </a>
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Bottom />
      </body>
    </html>
  );
}
