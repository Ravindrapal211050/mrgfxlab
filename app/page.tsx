import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import BackToTop from "./components/layout/BackToTop";
import Hero from "./components/sections/Hero";
import Marquee from "./components/sections/Marquee";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Process from "./components/sections/Process";
import Industries from "./components/sections/Industries";
import WhyUs from "./components/sections/WhyUs";
import Team from "./components/sections/Team";
import Partners from "./components/sections/Partners";
import Toolkit from "./components/sections/Toolkit";
import Faq from "./components/sections/Faq";
import Contact from "./components/sections/Contact";
import { FAQ, SEO, SITE, SOCIALS, TEAM } from "./lib/siteContent";
import { SERVICES } from "./lib/serviceData";

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;
const OG_IMAGE = `${SITE.url}/opengraph-image`;

/* Structured data: validate with https://search.google.com/test/rich-results */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": ORG_ID,
      name: SITE.name,
      alternateName: SITE.shortName,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/icon.png`, width: 512, height: 512 },
      image: OG_IMAGE,
      description: SITE.description,
      slogan: SITE.tagline,
      email: SITE.email,
      telephone: SITE.phones[0],
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        postalCode: SITE.postalCode,
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 23.2599, longitude: 77.4126 },
      areaServed: [
        { "@type": "City", name: SITE.city },
        { "@type": "State", name: SITE.region },
        { "@type": "Country", name: "India" },
        "Worldwide",
      ],
      knowsAbout: [
        "Digital marketing",
        "Search engine optimization",
        "Google Ads",
        "Meta Ads",
        "Social media marketing",
        "Web development",
        "Software development",
        "Branding",
        "Graphic design",
        "Video editing",
        "Motion graphics",
        "Marketing automation",
      ],
      sameAs: SOCIALS.map((s) => s.href),
      employee: TEAM.map((m) => ({
        "@type": "Person",
        name: m.name,
        jobTitle: m.role,
        ...(m.photo ? { image: `${SITE.url}${m.photo}` } : {}),
        sameAs: [m.href],
        worksFor: { "@id": ORG_ID },
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital marketing and development services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.description, provider: { "@id": ORG_ID }, areaServed: "IN" },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: SITE.url,
      name: SITE.name,
      description: SEO.description,
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE.url}/#webpage`,
      url: SITE.url,
      name: SEO.title,
      description: SEO.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE, width: 1200, height: 630 },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Process />
        <Industries />
        <WhyUs />
        <Team />
        <Partners />
        <Toolkit />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
