import localFont from "next/font/local";
import AccessibilityToggle from "../components/accessibility-toggle";
import "../index.css";
import "../accessibility.css";

const dmSans = localFont({
  src: "../assets/fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--font-body",
});

const playfair = localFont({
  src: [
    { path: "../assets/fonts/playfair-display.woff2", weight: "400 900", style: "normal" },
    { path: "../assets/fonts/playfair-display-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-display",
  adjustFontFallback: "Times New Roman",
});

export const metadata = {
  // Use one tab icon throughout the site.
  icons: {
    icon: { url: "/kuttingtrim-k.png", type: "image/png", sizes: "96x96" },
    apple: { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
  title: "Kuttingtrim | Private Barber Studio in Virginia Beach, VA",
  description:
    "Book an appointment with Damonte at Kuttingtrim, a private barber studio in Virginia Beach, VA. Specializing in fades, traditional haircuts and beard grooming since 2005.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>
        <a className="skip-link" href="#home">Skip to main content</a>
        <AccessibilityToggle />
        {children}
      </body>
    </html>
  );
}
