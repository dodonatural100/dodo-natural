import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://dodo-natural-hvtx.vercel.app"),
  title: {
    default: "Dodo Natural | Thoughtful Hair & Skin Care",
    template: "%s | Dodo Natural",
  },
  description: "Thoughtful hair and skin care, made in small batches. عناية بالشعر والبشرة بتفاصيل مدروسة.",
  applicationName: "Dodo Natural",
  openGraph: {
    type: "website",
    siteName: "Dodo Natural",
    title: "Dodo Natural | Thoughtful Hair & Skin Care",
    description: "Thoughtful hair and skin care, made in small batches.",
    url: "/",
    images: [{ url: "/hero-banner.jpg", width: 1200, height: 630, alt: "Dodo Natural" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dodo Natural | Thoughtful Hair & Skin Care",
    description: "Thoughtful hair and skin care, made in small batches.",
    images: ["/hero-banner.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
