import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "TrailForge",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@100;200;300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header className="site">
          <Link href="/" className="brand">TrailForge</Link>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/products/summit-pack">Gear</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
