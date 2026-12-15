/**
 * Post-build Static SEO Generator for ANL Safety Nets
 *
 * Uses the Vite-built dist/index.html shell to produce:
 * 1. Dedicated per-route static HTML files (dist/<slug>/index.html) with unique
 *    titles, meta descriptions, canonical URLs, Open Graph, Twitter cards, and
 *    page-specific JSON-LD (LocalBusiness, Organization, WebSite, WebPage, Service,
 *    BreadcrumbList, FAQPage) with zero invented data.
 * 2. Optional GSC verification & GA4/GTM tags ONLY when configured in businessProfile.ts.
 * 3. Custom dist/404.html with noindex, nofollow.
 * 4. Valid XML sitemap at dist/sitemap.xml and public/sitemap.xml covering all genuine
 *    canonical indexable URLs.
 */

import fs from "node:fs";
import path from "node:path";
import { LANDING_PAGES, LandingPageData } from "../src/config/pages";
import { BUSINESS_PROFILE } from "../src/config/businessProfile";
import { SEO_CONFIG } from "../src/config/seo";

const DIST_DIR = path.resolve(process.cwd(), "dist");
const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const TEMPLATE_PATH = path.join(DIST_DIR, "index.html");
const LASTMOD_DATE = new Date().toISOString().split("T")[0];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildOptionalVerificationAndAnalyticsTags(): string {
  const tags: string[] = [];

  if (BUSINESS_PROFILE.googleVerificationCode.trim()) {
    tags.push(
      `    <meta name="google-site-verification" content="${escapeHtml(
        BUSINESS_PROFILE.googleVerificationCode.trim()
      )}" />`
    );
  }

  return tags.join("\n");
}

function buildPageJsonLd(page: LandingPageData): string {
  const canonicalUrl = `${BUSINESS_PROFILE.productionDomain}${page.slug}`;
  const imageUrl = `${BUSINESS_PROFILE.productionDomain}${page.image}`;
  const logoUrl = `${BUSINESS_PROFILE.productionDomain}${BUSINESS_PROFILE.logoUrl}`;

  const orgNode: Record<string, unknown> = {
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness", "Organization"],
    "@id": `${BUSINESS_PROFILE.productionDomain}/#organization`,
    name: BUSINESS_PROFILE.businessName,
    url: `${BUSINESS_PROFILE.productionDomain}/`,
    logo: logoUrl,
    telephone: BUSINESS_PROFILE.phoneUri,
    email: BUSINESS_PROFILE.email,
    hasMap: BUSINESS_PROFILE.googleMapsUrl,
    address: {
      "@type": "PostalAddress",
      ...(BUSINESS_PROFILE.businessAddress
        ? { streetAddress: BUSINESS_PROFILE.businessAddress }
        : {}),
      addressLocality: BUSINESS_PROFILE.primaryCity,
      addressRegion: BUSINESS_PROFILE.primaryState,
      ...(BUSINESS_PROFILE.postalCode
        ? { postalCode: BUSINESS_PROFILE.postalCode }
        : {}),
      addressCountry: "IN"
    }
  };

  if (BUSINESS_PROFILE.businessHours.trim()) {
    orgNode.openingHours = BUSINESS_PROFILE.businessHours.trim();
  }
  if (BUSINESS_PROFILE.googleBusinessProfileUrl.trim()) {
    orgNode.sameAs = [BUSINESS_PROFILE.googleBusinessProfileUrl.trim()];
  }

  const graph: Record<string, unknown>[] = [
    orgNode,
    {
      "@type": "WebSite",
      "@id": `${BUSINESS_PROFILE.productionDomain}/#website`,
      url: `${BUSINESS_PROFILE.productionDomain}/`,
      name: BUSINESS_PROFILE.businessName,
      publisher: { "@id": `${BUSINESS_PROFILE.productionDomain}/#organization` },
      inLanguage: "en-IN"
    },
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.seoTitle,
      description: page.metaDescription,
      isPartOf: { "@id": `${BUSINESS_PROFILE.productionDomain}/#website` },
      about: { "@id": `${BUSINESS_PROFILE.productionDomain}/#organization` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: imageUrl
      },
      inLanguage: "en-IN"
    },
    {
      "@type": "Service",
      "@id": `${canonicalUrl}#service`,
      name: page.shortLabel,
      serviceType: page.shortLabel,
      description: page.metaDescription,
      provider: { "@id": `${BUSINESS_PROFILE.productionDomain}/#organization` },
      areaServed: {
        "@type": "Place",
        name: page.areaName
      },
      url: canonicalUrl
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${BUSINESS_PROFILE.productionDomain}/`
        },
        {
          "@type": "ListItem",
          position: 2,
          name: page.pageType === "service" ? "Services in Tambaram" : "Service Areas",
          item: `${BUSINESS_PROFILE.productionDomain}/safety-nets-in-tambaram`
        },
        {
          "@type": "ListItem",
          position: 3,
          name: page.shortLabel,
          item: canonicalUrl
        }
      ]
    }
  ];

  if (page.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a
        }
      }))
    });
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2);
}

function replaceMetaTags(
  html: string,
  options: {
    title: string;
    description: string;
    keywords?: string;
    canonical: string;
    ogImage: string;
    ogImageAlt: string;
    robots: string;
    jsonLd: string;
    extraMeta?: string;
  }
): string {
  let out = html;

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(options.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(options.description)}" />`
  );
  if (options.keywords) {
    out = out.replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/,
      `<meta name="keywords" content="${escapeHtml(options.keywords)}" />`
    );
  }
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${escapeHtml(options.robots)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(options.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(options.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(options.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(options.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeHtml(options.ogImage)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:alt" content="${escapeHtml(options.ogImageAlt)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:url" content="${escapeHtml(options.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(options.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(options.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${escapeHtml(options.ogImage)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image:alt" content="${escapeHtml(options.ogImageAlt)}" />`
  );
  out = out.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${options.jsonLd}\n    </script>`
  );

  if (options.extraMeta) {
    out = out.replace("</head>", `${options.extraMeta}\n  </head>`);
  }

  return out;
}

function generateSitemapXml(): string {
  const urls = [
    `${BUSINESS_PROFILE.productionDomain}/`,
    ...LANDING_PAGES.map((page) => `${BUSINESS_PROFILE.productionDomain}${page.slug}`)
  ];

  const entries = urls
    .map(
      (loc) => `  <url>
    <loc>${escapeHtml(loc)}</loc>
    <lastmod>${LASTMOD_DATE}</lastmod>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function main(): void {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error("dist/index.html not found. Run vite build first.");
  }

  const baseHtml = fs.readFileSync(TEMPLATE_PATH, "utf8");
  const extraMeta = buildOptionalVerificationAndAnalyticsTags();

  // Inject optional GSC tag onto homepage HTML if configured
  if (extraMeta) {
    const updatedHome = baseHtml.replace("</head>", `${extraMeta}\n  </head>`);
    fs.writeFileSync(TEMPLATE_PATH, updatedHome, "utf8");
  }

  // Generate dedicated static HTML for each service/location landing page
  for (const page of LANDING_PAGES) {
    const slugFolder = page.slug.replace(/^\/+/, "");
    const targetDir = path.join(DIST_DIR, slugFolder);
    fs.mkdirSync(targetDir, { recursive: true });

    const pageHtml = replaceMetaTags(baseHtml, {
      title: page.seoTitle,
      description: page.metaDescription,
      keywords: page.keywords.join(", "),
      canonical: `${BUSINESS_PROFILE.productionDomain}${page.slug}`,
      ogImage: `${BUSINESS_PROFILE.productionDomain}${page.image}`,
      ogImageAlt: page.imageAlt,
      robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      jsonLd: buildPageJsonLd(page),
      extraMeta
    });

    fs.writeFileSync(path.join(targetDir, "index.html"), pageHtml, "utf8");
  }

  // Generate custom 404.html with noindex, nofollow
  const notFoundHtml = replaceMetaTags(baseHtml, {
    title: "Page Not Found | ANL Safety Nets Tambaram",
    description:
      "The requested page could not be found. Return to ANL Safety Nets Tambaram for balcony safety nets, pigeon nets, and invisible grills.",
    canonical: `${BUSINESS_PROFILE.productionDomain}/`,
    ogImage: `${BUSINESS_PROFILE.productionDomain}${SEO_CONFIG.defaultOgImage}`,
    ogImageAlt: "ANL Safety Nets Tambaram",
    robots: "noindex, nofollow",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Page Not Found | ANL Safety Nets Tambaram",
        url: `${BUSINESS_PROFILE.productionDomain}/404.html`
      },
      null,
      2
    )
  });
  fs.writeFileSync(path.join(DIST_DIR, "404.html"), notFoundHtml, "utf8");

  // Write valid sitemap.xml to both dist/ and public/
  const sitemapXml = generateSitemapXml();
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf8");
  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), sitemapXml, "utf8");

  console.log(
    `Generated ${LANDING_PAGES.length} static SEO pages, 404.html, and sitemap.xml (${
      LANDING_PAGES.length + 1
    } URLs).`
  );
}

main();
