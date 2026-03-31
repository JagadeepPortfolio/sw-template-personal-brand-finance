import { Manrope, Lora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Preloader from "@/components/Preloader";
import ScrollReveal from "@/components/ScrollReveal";
import SmoothScroll from "@/components/SmoothScroll";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://sw-template-personal-brand-finance.vercel.app"),
  title: {
    default: "Vikram Rao — Certified Financial Planner | Hyderabad",
    template: "%s | Vikram Rao CFP",
  },
  description:
    "SEBI Registered Investment Adviser in Hyderabad. Fee-only financial planning, life & health insurance advisory, mutual funds, retirement planning. 800+ families served.",
  keywords:
    "financial planner hyderabad, SEBI registered investment adviser, CFP india, insurance advisor hyderabad, mutual fund advisor, retirement planning",
  openGraph: {
    title: "Vikram Rao — Certified Financial Planner",
    description: "Fee-only financial planning for families in Hyderabad. 12+ years. 800+ families. ₹150Cr+ assets guided.",
    type: "website",
    locale: "en_IN",
    siteName: "Vikram Rao CFP",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${lora.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FinancialService",
              name: "Vikram Rao — Certified Financial Planner",
              description: "SEBI Registered Investment Adviser offering fee-only financial planning, insurance advisory, and wealth management in Hyderabad.",
              url: "https://vikramrao.in",
              telephone: "+919876512340",
              address: {
                "@type": "PostalAddress",
                streetAddress: "4th Floor, Krishe Sapphire, Road No. 36",
                addressLocality: "Jubilee Hills, Hyderabad",
                addressRegion: "Telangana",
                addressCountry: "IN",
                postalCode: "500033",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "10:00",
                  closes: "19:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "10:00",
                  closes: "14:00",
                },
              ],
              priceRange: "₹₹",
            }),
          }}
        />
      </head>
      <body>
        <Preloader />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <ScrollReveal />
        <SmoothScroll />
      </body>
    </html>
  );
}
