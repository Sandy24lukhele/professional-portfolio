
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mxolisi Sandile Lukhele | ICT Professional & Software Developer",
  description:
    "Professional portfolio of Mxolisi Sandile Lukhele — ICT support specialist, software developer, computer science educator and technology enthusiast based in Eswatini.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <main className="portfolio-background">
          <div className="portfolio-bg-image"></div>
          <div className="portfolio-bg-overlay"></div>

          <div className="portfolio-content">
            <Navbar />

            {children}

            <footer className="site-footer">
              <div className="container">
                <p>
                  © {new Date().getFullYear()} Mxolisi Sandile Lukhele.
                  All rights reserved.
                </p>
              </div>
            </footer>
          </div>
        </main>
      </body>
    </html>
  );
}
