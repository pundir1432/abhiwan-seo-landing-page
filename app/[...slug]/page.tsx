import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getSeoPage } from "@/lib/getSeoPage";
import SeoPageTemplate from "@/components/templates/SeoPageTemplate";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const slugPath = slug.join("/");
  const pageData = getSeoPage(slugPath);

  if (!pageData) {
    return {
      title: "Page Not Found - Abhiwan Technology",
      description: "The requested service, industry, or location page could not be found.",
    };
  }

  const canonicalUrl = pageData.meta.canonical || `https://www.abhiwan.com/${slugPath}`;
  const metaTitle = pageData.meta.title;
  const metaDescription = pageData.meta.description;
  const metaKeywords = pageData.meta.keywords;
  const ogImage = pageData.hero.image || "https://www.abhiwan.com/images/DigitalShiftimg.png";

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: metaKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName: "Abhiwan Technology",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function DynamicSeoPage({ params }: PageProps) {
  const { slug } = await params;
  const slugPath = slug.join("/");
  const pageData = getSeoPage(slugPath);

  if (!pageData) {
    notFound(); // Triggers TC-14 invalid slug 404 response
  }

  // Schema.org JSON-LD Structured Data for Google Rich Snippets & FAQ Snippets
  const canonicalUrl = pageData.meta.canonical || `https://www.abhiwan.com/${slugPath}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": canonicalUrl,
        "url": canonicalUrl,
        "name": pageData.meta.title,
        "description": pageData.meta.description,
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.abhiwan.com"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": pageData.meta.title,
              "item": canonicalUrl
            }
          ]
        }
      },
      {
        "@type": "Service",
        "name": pageData.meta.title,
        "serviceType": pageData.category,
        "provider": {
          "@type": "Organization",
          "name": "Abhiwan Technology",
          "url": "https://www.abhiwan.com",
          "logo": "https://www.abhiwan.com/images/headerlogo.png"
        },
        "areaServed": {
          "@type": "AdministrativeArea",
          "name": pageData.city
        },
        "description": pageData.meta.description
      },
      ...(pageData.faqs && pageData.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "mainEntity": pageData.faqs.map((faq) => ({
                "@type": "Question",
                "name": faq.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.a
                }
              }))
            }
          ]
        : [])
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoPageTemplate data={pageData} />
    </>
  );
}
