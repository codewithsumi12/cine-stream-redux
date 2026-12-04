import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StoreProvider from "./StoreProvider";
import ThemeWrapper from "./components/ThemeWrapper";

// default SEO tags for the whole app
export const metadata: Metadata = {
  title: "Cine-Stream",
  description:
    "Discover trending movies, search for your favorites, and save them for later."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <StoreProvider>
          <ThemeWrapper>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </ThemeWrapper>
        </StoreProvider>
      </body>
    </html>
  );
}
