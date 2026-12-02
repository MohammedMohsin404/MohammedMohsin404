import Head from "next/head"

const siteUrl = "https://mohammed-mohsin.vercel.app"
const title = "Mohammed Mohsin | Founder, Mohsin Momentum — Web Developer & SEO Specialist"
const description =
  "Mohammed Mohsin is the founder of Mohsin Momentum, based in Bangladesh and working remotely worldwide. He builds fast websites and local SEO that help local service businesses get more calls and bookings."

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Mohammed Mohsin",
      alternateName: "Mohammed Mafiz Mohsin",
      description,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: `${siteUrl}/`,
      name: title,
      description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Mohammed Mohsin",
      alternateName: "Mohammed Mafiz Mohsin",
      url: `${siteUrl}/`,
      image: "https://avatars.githubusercontent.com/u/212501288?v=4",
      jobTitle: "Founder, Mohsin Momentum; Web Developer & SEO Specialist",
      description,
      email: "mohsinmomentum@gmail.com",
      telephone: "+8801540118127",
      address: {
        "@type": "PostalAddress",
        addressCountry: "BD",
      },
      worksFor: { "@id": "https://mohsin-momentum.vercel.app/#organization" },
      sameAs: [
        "https://www.linkedin.com/in/mohammed-mohsin404/",
        "https://github.com/MohammedMohsin404",
        "https://mohsin-momentum.vercel.app/",
        "https://www.linkedin.com/company/mohsinmomentum",
      ],
      knowsAbout: [
        "Website design",
        "Web development",
        "Local SEO",
        "Technical SEO",
        "Google Business Profile",
        "Google Search Console",
        "AEO",
        "GEO",
        "AI search visibility",
        "Next.js",
        "React.js",
        "WordPress",
      ],
    },
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://mohsin-momentum.vercel.app/#organization",
      name: "Mohsin Momentum",
      url: "https://mohsin-momentum.vercel.app/",
      email: "mohsinmomentum@gmail.com",
      telephone: "+8801540118127",
      founder: { "@id": `${siteUrl}/#person` },
      sameAs: ["https://www.linkedin.com/company/mohsinmomentum"],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Mohammed Mohsin?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Mohammed Mohsin is the founder of Mohsin Momentum, a website design and local SEO service for local service businesses. He is based in Bangladesh and works remotely worldwide.",
          },
        },
        {
          "@type": "Question",
          name: "What does Mohammed Mohsin do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "He builds fast, mobile-first websites and provides local SEO, technical SEO and AI-search visibility work that helps local service businesses get more calls and bookings.",
          },
        },
        {
          "@type": "Question",
          name: "How can I contact Mohammed Mohsin?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Contact Mohammed Mohsin on WhatsApp at +880 1540-118127 or by email at mohsinmomentum@gmail.com.",
          },
        },
      ],
    },
  ],
}

export default function Seo() {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="keywords"
        content="Mohammed Mohsin, Mohammed Mafiz Mohsin, Mohsin Momentum founder, web developer Bangladesh, SEO specialist Bangladesh, local SEO, technical SEO, AEO, GEO, AI search visibility"
      />
      <meta name="author" content="Mohammed Mohsin" />
      <meta
        name="google-site-verification"
        content="EjBBXrd8YGMgkkb_t1eE-yiFpzvGuXN2rfo0YvVsWJQ"
      />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta name="theme-color" content="#0e3d2e" />
      <link rel="canonical" href={`${siteUrl}/`} />
      <link rel="icon" href="/favicon.ico" />
      <link rel="manifest" href="/site.webmanifest" />
      <meta property="og:type" content="profile" />
      <meta property="og:site_name" content="Mohammed Mohsin" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={`${siteUrl}/`} />
      <meta property="og:image" content={`${siteUrl}/og-image.svg`} />
      <meta property="profile:first_name" content="Mohammed" />
      <meta property="profile:last_name" content="Mohsin" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}/og-image.svg`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </Head>
  )
}
