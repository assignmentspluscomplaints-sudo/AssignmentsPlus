export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://assigmentsplus.in"
).replace(/\/+$/, "");

export const SISTER_SITES = {
  helpWithMyAssignments: {
    name: "Help With My Assignments",
    url: "https://helpwithmyassignments.com",
    founderUrl: "https://helpwithmyassignments.com/founder",
    auUrl: "https://helpwithmyassignments.com/countries/au",
    ukUrl: "https://helpwithmyassignments.com/countries/uk",
    tagline: "Global ethical academic tutoring, proofreading & study guides.",
  },
  assigmentsPlusIn: {
    name: "Assigments Plus",
    url: "https://assigmentsplus.in",
    tagline: "Official AssignmentsPlus domain serving Australia, UK, and global learners.",
  },
} as const;

export const FOUNDER = {
  name: "Umesh Kumar",
  alternateName: "Umesh Kumar Malik",
  pronouns: "He/Him",
  role: "Founder & Senior Content Writer",
  location: "Bhiwani, Haryana, India",
  locality: "Bhiwani",
  region: "Haryana",
  country: "IN",
  linkedinUrl: "https://www.linkedin.com/in/umeshkumarmalik/",
  profilePath: "/umesh-kumar/",
  profileUrl: `${SITE_URL}/umesh-kumar/`,
  imagePath: "/images/umesh-kumar-founder-portrait.webp",
  imageUrl: `${SITE_URL}/images/umesh-kumar-founder-portrait.webp`,
  shortBio:
    "Umesh Kumar is the founder of AssignmentsPlus, Help With My Assignments, and Assigments Plus — a Senior Content Writer specializing in Management, Commerce, Business Analytics (Power BI), SEO, and web technologies.",
  sameAs: [
    "https://www.linkedin.com/in/umeshkumarmalik/",
    "https://helpwithmyassignments.com/founder",
    "https://assigmentsplus.in/",
  ],
  experience: [
    {
      role: "Senior Content Writer",
      org: "Stellar Consultancy 17",
      period: "Jul 2025 – Present",
      location: "India · Hybrid · Full-time",
      skills: ["Search Engine Optimization (SEO)", "WordPress", "Editorial Strategy"],
      summary:
        "Leading SEO-focused digital and editorial content strategy, WordPress publishing workflows, and structured business research content.",
    },
    {
      role: "Senior Content Writer",
      org: "Superior Assignments UK",
      period: "Jul 2023 – Jul 2025",
      location: "India · Remote · Full-time",
      skills: ["Commerce", "Management", "Business Analytics", "SEO", "Copywriting"],
      summary:
        "Specialized in Commerce, Management, Business Analytics, and technical academic content aligned with UK university standards, blending structured research with HTML, CSS, JavaScript, and Power BI literacy.",
    },
    {
      role: "Content Writer",
      org: "Superior Assignments Australia",
      period: "Jun 2022 – Jun 2023",
      location: "Maharashtra, India · Remote · Full-time",
      skills: ["Australian Academic Standards", "AutoCAD", "Web Content Creation"],
      summary:
        "Developed well-researched content aligned with Australian university guidelines across essays, reports, case studies, and analytical research guides.",
    },
  ],
  education: [
    {
      degree: "Master of Computer Applications (MCA) — Computer Engineering",
      institution: "Kurukshetra University (KUK)",
      period: "Postgraduate",
      detail:
        "Technical foundation spanning C++, Python, software engineering principles, and analytical problem-solving.",
    },
    {
      degree: "Bachelor of Library Science (BLIS) — Library Science",
      institution: "Indira Gandhi National Open University (IGNOU), Delhi",
      period: "Jul 2023 – Jun 2024 · Grade: 60.5%",
      detail:
        "Trained in information management, digital archiving, cataloging, knowledge organization, and structured academic research curation.",
    },
  ],
  certifications: [
    {
      title: "Generative AI Overview for Project Managers",
      issuer: "Project Management Institute (PMI)",
      issued: "Issued Sep 2026",
      dateCreated: "2026-09",
      credential: null as string | null,
    },
    {
      title: "Getting Started with Microsoft Excel AI Automation",
      issuer: "Coursera",
      issued: "Issued Oct 2026",
      dateCreated: "2026-10",
      credential: "ZNIKCA818U7U",
    },
  ],
  skills: [
    "Management",
    "Commerce",
    "Business Analytics",
    "Power BI",
    "Microsoft Excel & AI Automation",
    "Search Engine Optimization (SEO)",
    "WordPress",
    "HTML, CSS & JavaScript",
    "Python",
    "C++",
    "Information Management",
    "Digital Archiving & Cataloging",
    "Academic Research Guidance",
    "Copywriting",
  ],
  causes: [
    "Education",
    "Science and Technology",
    "Civil Rights and Social Action",
    "Human Rights",
    "Environment",
    "Poverty Alleviation",
    "Disaster and Humanitarian Relief",
    "Social Services",
  ],
} as const;

export const SITE = {
  name: "AssignmentsPlus",
  shortName: "AssignmentsPlus",
  legalName: "AssignmentsPlus Academic Support",
  tagline: "Academic Studio for Australia & the United Kingdom",
  description:
    "Ethical assignment help, essay feedback & proofreading for AU (HD, AGLC4, APA 7th) and UK (First-Class/2:1, OSCOLA, Harvard) undergraduate students.",
  ethicalPromise:
    "AssignmentsPlus provides 1-on-1 tutoring, structural draft feedback, proofreading, study planning, and referencing coaching. We do not complete assessed work for submission — you always remain the author of your coursework.",
  email: "assignmentsplus@assigmentsplus.in",
  supportEmail: "assignmentsplus@assigmentsplus.in",
  phone: "+91 830 744 9029",
  phoneHref: "tel:+918307449029",
  whatsappHref: "https://api.whatsapp.com/send?phone=918307449029",
  web3FormsKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
    "babd3816-d34e-4f4e-9f24-404238062261",
  foundingDate: "2022-06-01",
  logoUrl: `${SITE_URL}/logo.png`,
  highlights: [
    { value: "24/7", label: "AU & UK Time Zones" },
    { value: "100+", label: "University Subjects" },
    { value: "7+", label: "Referencing Styles" },
    { value: "AUD / GBP", label: "Live Quote Studio" },
  ],
  sameAs: [
    SISTER_SITES.helpWithMyAssignments.url,
    FOUNDER.linkedinUrl,
  ],
} as const;

export const HOME_FAQS = [
  {
    q: "How does AssignmentsPlus work for Australian and UK university students?",
    a: "Choose your subject, academic level, word or slide count, deadline, and currency (AUD or GBP) in our live calculator to see an instant estimate. Then share your brief, rubric, and current draft via our secure contact form to book 1-on-1 tutoring, draft feedback, proofreading, or referencing coaching aligned with your university's conventions.",
  },
  {
    q: "Can you help improve my undergraduate essay to High Distinction (AU) or First-Class (UK)?",
    a: "Yes — ethically and without writing for you. We map your working draft against Australian High Distinction (HD) / Distinction rubrics or UK First-Class (70%+) and 2:1 marking descriptors, pinpointing gaps in critical analysis, thesis structure, counter-arguments, and referencing so you can revise confidently in your own voice.",
  },
  {
    q: "Is AssignmentsPlus ethical and compliant with academic integrity rules?",
    a: "Yes. We provide tutoring, structural feedback, proofreading, referencing checks (AGLC4, APA 7th, Australian Harvard, UK Cite Them Right Harvard, OSCOLA, MHRA), and research planning. We do not submit or complete assessed coursework on your behalf — you always remain the author.",
  },
  {
    q: "Which referencing styles and English conventions do you cover?",
    a: "For Australia we cover AGLC4, APA 7th, Australian Harvard, Chicago, and Vancouver with Australian English spelling. For the United Kingdom we cover OSCOLA, Cite Them Right Harvard, MHRA, APA 7th, and Vancouver with British English spelling.",
  },
  {
    q: "How is the price calculator quote calculated?",
    a: "Quotes scale transparently from base AUD per-1,000-word rates (starting at AUD $16.50 / GBP £8.58 equivalent for coursework), adjusted by academic level (High School 0.85×, Undergraduate 1.0×, Masters 1.35×, PhD 1.7×) and deadline urgency (21+ days 0.95× to 24 hours 1.6×). Presentations use a base rate of ₹120 INR per slide converted into your chosen currency, and an optional +5% referral discount is included.",
  },
  {
    q: "Who founded AssignmentsPlus?",
    a: "AssignmentsPlus was founded by Umesh Kumar (also known as Umesh Kumar Malik), a Bhiwani-based Senior Content Writer, Business Analytics specialist, and founder of sister platforms Help With My Assignments (helpwithmyassignments.com) and Assigments Plus (assigmentsplus.in). Full credentials are published on /umesh-kumar/.",
  },
  {
    q: "Are my drafts and personal details kept confidential?",
    a: "Yes. Enquiries are transmitted securely over HTTPS and never shared with third parties, universities, or public repositories.",
  },
] as const;

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE.name,
        alternateName: ["Assignments Plus", "Assigments Plus", "AssignmentsPlus AU & UK"],
        legalName: SITE.legalName,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: SITE.logoUrl,
          contentUrl: SITE.logoUrl,
          width: 205,
          height: 197,
          caption: SITE.name,
        },
        image: `${SITE_URL}/images/blog/campus.webp`,
        description: SITE.description,
        slogan: SITE.tagline,
        foundingDate: SITE.foundingDate,
        founder: {
          "@id": `${SITE_URL}/umesh-kumar/#person`,
        },
        email: SITE.email,
        telephone: SITE.phone,
        knowsLanguage: ["English"],
        knowsAbout: [
          "Academic Tutoring",
          "Undergraduate Essay Proofreading & Draft Feedback",
          "Coursework Guidance UK & Australia",
          "High Distinction (HD) Rubric Feedback",
          "First-Class & 2:1 Critical Analysis Coaching",
          "AGLC4 Referencing",
          "OSCOLA Referencing",
          "APA 7th Referencing",
          "Cite Them Right Harvard Referencing",
          "Australian Harvard Referencing",
          "Dissertation Coaching",
          "Business Analytics & Power BI",
        ],
        publishingPrinciples: `${SITE_URL}/about/`,
        address: {
          "@type": "PostalAddress",
          addressLocality: FOUNDER.locality,
          addressRegion: FOUNDER.region,
          addressCountry: FOUNDER.country,
        },
        areaServed: [
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "United Kingdom" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: SITE.email,
            telephone: SITE.phone,
            availableLanguage: ["English"],
            areaServed: ["AU", "GB"],
            url: `${SITE_URL}/contact/`,
            hoursAvailable: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "00:00",
              closes: "23:59",
            },
          },
        ],
        sameAs: [...SITE.sameAs],
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${SITE_URL}/#localbusiness`,
        name: SITE.name,
        url: `${SITE_URL}/`,
        logo: SITE.logoUrl,
        image: `${SITE_URL}/images/blog/campus.webp`,
        description: SITE.description,
        priceRange: "$$",
        currenciesAccepted: "AUD, GBP, NZD, USD, CAD, INR",
        paymentAccepted: "Bank Transfer, Card, UPI",
        telephone: SITE.phone,
        email: SITE.email,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        founder: { "@id": `${SITE_URL}/umesh-kumar/#person` },
        address: {
          "@type": "PostalAddress",
          addressLocality: FOUNDER.locality,
          addressRegion: FOUNDER.region,
          addressCountry: FOUNDER.country,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        areaServed: [
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "United Kingdom" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Academic Support & Presentation Coaching Packages",
          url: `${SITE_URL}/shop/`,
          numberOfItems: 50,
        },
        sameAs: [...SITE.sameAs],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/umesh-kumar/#person`,
        name: FOUNDER.name,
        alternateName: [FOUNDER.alternateName],
        url: `${SITE_URL}/umesh-kumar/`,
        image: FOUNDER.imageUrl,
        jobTitle: FOUNDER.role,
        sameAs: [...FOUNDER.sameAs],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/guides/?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
  idSuffix = "",
  includeContext = true
) {
  const norm = (p: string) => {
    if (!p || p === "/") return `${SITE_URL}/`;
    const clean = p.startsWith("/") ? p : `/${p}`;
    return `${SITE_URL}${clean.endsWith("/") ? clean : `${clean}/`}`;
  };
  const lastPath = items[items.length - 1]?.path || "/";
  return {
    ...(includeContext ? { "@context": "https://schema.org" } : {}),
    "@type": "BreadcrumbList",
    "@id": `${norm(lastPath)}#breadcrumb${idSuffix}`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: norm(item.path),
    })),
  };
}

export function buildCompactOrgNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE.name,
    url: `${SITE_URL}/`,
    logo: SITE.logoUrl,
  };
}

export function buildCompactWebsiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE.name,
    url: `${SITE_URL}/`,
  };
}

export function buildCompactPersonNode() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/umesh-kumar/#person`,
    name: FOUNDER.name,
    url: `${SITE_URL}/umesh-kumar/`,
  };
}
