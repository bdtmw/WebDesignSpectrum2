import { contactFaqs } from '@/components/contact/Faq';
import { homeFaqs } from '@/components/home/Faq';
import { wyomingFaqs } from '@/components/wyoming/Faq';
import { FAQS as mvpFaqs } from '@/components/mvp/data';
import { FAQS as receptionistFaqs } from '@/components/receptionist/data';
import { PACKAGE_TABS } from '@/lib/packages';

const provider = {
  "@type": "ProfessionalService",
  "name": "Web Design Spectrum",
  "url": "https://webdesignspectrum.com/",
  "telephone": "+1-307-218-3240",
  "email": "info@webdesignspectrum.com"
};

const faqEntities = (faqs: { q: string; a: string }[]) =>
  faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }));

const crumbs = (name: string, path: string) => ({
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://webdesignspectrum.com/" },
    { "@type": "ListItem", "position": 2, "name": name, "item": `https://webdesignspectrum.com${path}` }
  ]
});

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://webdesignspectrum.com/#business",
      "name": "Web Design Spectrum",
      "alternateName": "Web Design Spectrum | Texas Web Design Agency",
      "url": "https://webdesignspectrum.com/",
      "logo": "https://webdesignspectrum.com/brand/logo.png",
      "image": "https://webdesignspectrum.com/opengraph-image.png",
      "telephone": "+1-307-218-3240",
      "email": "info@webdesignspectrum.com",
      "description": "Texas web design agency, based near Houston, building affordable, SEO-friendly websites for small businesses, plus ecommerce stores, SEO and branding.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "2211 Rayford Rd Ste 111",
        "addressLocality": "Spring",
        "addressRegion": "TX",
        "postalCode": "77386",
        "addressCountry": "US"
      },
      "areaServed": [
        { "@type": "State", "name": "Texas" },
        { "@type": "City", "name": "Houston", "containedInPlace": { "@type": "State", "name": "Texas" } },
        { "@type": "City", "name": "Spring", "containedInPlace": { "@type": "State", "name": "Texas" } },
        { "@type": "Country", "name": "United States" }
      ],
      "knowsAbout": ["Texas web design", "Houston web design", "Small business web design", "SEO-friendly web design", "Ecommerce web development", "Local SEO"],
      "sameAs": [
        "https://clutch.co/profile/web-design-spectrum-0",
        "https://www.g2.com/products/web-design-spectrum/reviews",
        "https://www.goodfirms.co/company/web-design-spectrum",
        "https://www.trustpilot.com/review/webdesignspectrum.com"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://webdesignspectrum.com/#website",
      "url": "https://webdesignspectrum.com/",
      "name": "Web Design Spectrum",
      "publisher": { "@id": "https://webdesignspectrum.com/#business" }
    },
    { "@type": "FAQPage", "mainEntity": faqEntities(homeFaqs) }
  ]
};

export const seoPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://webdesignspectrum.com/seo-friendly-web-design#service",
      "name": "SEO-Friendly Web Design",
      "serviceType": "SEO-friendly website design",
      "url": "https://webdesignspectrum.com/seo-friendly-web-design",
      "description": "SEO-friendly web design for small businesses: fast, mobile-first websites with clean structure, on-page SEO and schema markup built in.",
      "areaServed": "US",
      "provider": {
        "@type": "ProfessionalService",
        "name": "Web Design Spectrum",
        "url": "https://webdesignspectrum.com/",
        "telephone": "+1-307-218-3240",
        "email": "info@webdesignspectrum.com"
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://webdesignspectrum.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "SEO-Friendly Web Design",
          "item": "https://webdesignspectrum.com/seo-friendly-web-design"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is SEO-friendly web design?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It's a way of designing and building a website so search engines and AI tools can easily crawl, understand and trust it. That means fast load times, a mobile-first layout, clean code, clear page structure, on-page SEO and schema markup, all built in from the start instead of patched on later."
          }
        },
        {
          "@type": "Question",
          "name": "Is SEO-friendly web design the same as SEO services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. SEO-friendly design is the technical and structural foundation of your website. Ongoing SEO, such as new content, local citations and reviews, builds on that foundation over time. Every site we build includes the foundation; ongoing SEO is available as a monthly plan."
          }
        },
        {
          "@type": "Question",
          "name": "How long does it take to rank on Google?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your competition and location. Many local businesses start to see movement for their service and area searches within a few months of launch, but nobody can honestly guarantee rankings or a #1 spot, and we don't."
          }
        },
        {
          "@type": "Question",
          "name": "Can you make my existing website SEO-friendly?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually, yes. We start with an audit of your current site. Sometimes targeted fixes are enough; if the platform or structure is holding you back, a redesign is faster and better value. We'll tell you which."
          }
        },
        {
          "@type": "Question",
          "name": "Does SEO-friendly design help with ChatGPT and Google AI Overviews?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. AI tools draw on pages that are fast, clearly structured and use schema markup, with direct answers to common questions. We structure and write your pages that way, and keep your business details consistent across the web."
          }
        }
      ]
    }
  ]
};

export const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://webdesignspectrum.com/contact#page",
      "name": "Contact Web Design Spectrum",
      "url": "https://webdesignspectrum.com/contact",
      "about": provider
    },
    crumbs("Contact", "/contact"),
    { "@type": "FAQPage", "mainEntity": faqEntities(contactFaqs) }
  ]
};

export const wyomingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://webdesignspectrum.com/wyoming-web-design#service",
      "name": "Web Design in Wyoming",
      "serviceType": "Website design",
      "url": "https://webdesignspectrum.com/wyoming-web-design",
      "description": "Affordable, SEO-friendly web design for Wyoming small businesses, served statewide.",
      "areaServed": { "@type": "State", "name": "Wyoming" },
      "provider": provider
    },
    crumbs("Web Design in Wyoming", "/wyoming-web-design"),
    { "@type": "FAQPage", "mainEntity": faqEntities(wyomingFaqs) }
  ]
};

export const mvpSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://webdesignspectrum.com/mvp-development#service",
      "name": "MVP Development",
      "serviceType": "Startup MVP development",
      "url": "https://webdesignspectrum.com/mvp-development",
      "description": "Custom MVP development for startups starting at $999, with source code ownership and an estimated 2–3 week delivery.",
      "areaServed": "US",
      "provider": provider,
      "offers": { "@type": "Offer", "price": "999", "priceCurrency": "USD", "priceSpecification": { "@type": "PriceSpecification", "minPrice": "999", "priceCurrency": "USD" } }
    },
    crumbs("MVP Development", "/mvp-development"),
    { "@type": "FAQPage", "mainEntity": faqEntities(mvpFaqs) }
  ]
};

export const pricingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      "name": "Web Design Spectrum packages and pricing",
      "url": "https://webdesignspectrum.com/pricing",
      "itemListElement": PACKAGE_TABS.flatMap(t => t.plans.map(p => ({ tab: t.title, plan: p }))).map((x, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "item": {
          "@type": "Offer",
          "name": `${x.tab}: ${x.plan.name}`,
          "price": x.plan.price.replace(/[^0-9.]/g, ''),
          "priceCurrency": "USD",
          "url": "https://webdesignspectrum.com/pricing",
          "seller": provider
        }
      }))
    },
    crumbs("Pricing", "/pricing")
  ]
};

export const aiReceptionistSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://webdesignspectrum.com/ai-receptionist#service",
      "name": "AI Receptionist",
      "serviceType": "AI phone answering and appointment booking setup",
      "url": "https://webdesignspectrum.com/ai-receptionist",
      "description": "AI receptionist setup for small businesses: call answering, appointment booking, lead capture and call transfer.",
      "areaServed": "US",
      "provider": provider
    },
    crumbs("AI Receptionist", "/ai-receptionist"),
    { "@type": "FAQPage", "mainEntity": faqEntities(receptionistFaqs) }
  ]
};
