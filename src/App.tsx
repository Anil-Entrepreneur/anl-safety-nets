/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { RecentWorks } from "./components/RecentWorks";
import { ServicesSection } from "./components/ServicesSection";
import { InvisibleGrillsFeature } from "./components/InvisibleGrillsFeature";
import { AboutUs } from "./components/AboutUs";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { ContactAndQuote } from "./components/ContactAndQuote";
import { Footer } from "./components/Footer";
import { FloatingActions } from "./components/FloatingActions";
import { LandingPageView } from "./components/LandingPageView";
import { NotFoundPage } from "./components/NotFoundPage";
import { getLandingPageBySlug } from "./config/pages";
import { SEO_CONFIG } from "./config/seo";
import { BUSINESS_CONFIG } from "./config/business";
import { initAnalyticsAndVerification, trackServicePageView } from "./utils/analytics";

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return `/${pathname.replace(/^\/+|\/+$/g, "")}`;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== "undefined" ? normalizePath(window.location.pathname) : "/"
  );
  const [selectedServiceForQuote, setSelectedServiceForQuote] =
    useState<string>("Balcony Safety Nets");
  const [selectedLocalityForQuote, setSelectedLocalityForQuote] =
    useState<string>(BUSINESS_CONFIG.primaryLocalities[0]);

  useEffect(() => {
    initAnalyticsAndVerification();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const landingPage = currentPath !== "/" ? getLandingPageBySlug(currentPath) : undefined;
  const isHome = currentPath === "/";
  const isNotFound = !isHome && !landingPage;

  // Synchronize document metadata, canonical URL, and robots meta on route change
  useEffect(() => {
    const pageTitle = isHome
      ? SEO_CONFIG.defaultTitle
      : landingPage
      ? landingPage.seoTitle
      : "Page Not Found | ANL Safety Nets Tambaram";

    const pageDescription = isHome
      ? SEO_CONFIG.defaultDescription
      : landingPage
      ? landingPage.metaDescription
      : "The requested page could not be found on ANL Safety Nets Tambaram.";

    document.title = pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", pageDescription);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", pageTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", pageDescription);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", pageTitle);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", pageDescription);

    const canonicalUrl = isNotFound
      ? SEO_CONFIG.getCanonicalUrl("/")
      : SEO_CONFIG.getCanonicalUrl(currentPath);

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute("href", canonicalUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", canonicalUrl);

    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) {
      robotsMeta.setAttribute(
        "content",
        isNotFound
          ? "noindex, nofollow"
          : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      );
    }

    if (landingPage) {
      setSelectedServiceForQuote(landingPage.defaultServiceForForm);
      setSelectedLocalityForQuote(landingPage.defaultLocalityForForm);
      trackServicePageView(landingPage.slug, landingPage.seoTitle);
    } else if (isHome) {
      trackServicePageView("/", SEO_CONFIG.defaultTitle);
    }
  }, [currentPath, isHome, isNotFound, landingPage]);

  const navigate = useCallback((path: string, hashId?: string) => {
    const targetPath = normalizePath(path);
    if (targetPath !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, "", hashId ? `${targetPath}#${hashId}` : targetPath);
      setCurrentPath(targetPath);
    }

    if (hashId) {
      setTimeout(() => {
        const el = document.getElementById(hashId);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleSelectService = (serviceTitle: string, locality?: string) => {
    setSelectedServiceForQuote(serviceTitle);
    if (locality) setSelectedLocalityForQuote(locality);
    const contactElem = document.getElementById("contact");
    if (contactElem) {
      const top = contactElem.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 scroll-smooth relative">
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation */}
        <Navbar currentPath={currentPath} onNavigate={navigate} />

        {/* Main Content */}
        <main className="flex-grow">
          {isHome && (
            <>
              <Hero />

              <div className="relative w-full">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

                <div className="relative">
                  <RecentWorks />
                  <ServicesSection
                    onSelectService={handleSelectService}
                    onNavigate={navigate}
                  />
                  <InvisibleGrillsFeature onNavigate={navigate} />
                  <AboutUs onNavigate={navigate} />
                  <WhyChooseUs />
                </div>
              </div>

              <ContactAndQuote
                initialService={selectedServiceForQuote}
                initialLocality={selectedLocalityForQuote}
              />
            </>
          )}

          {landingPage && (
            <>
              <LandingPageView
                page={landingPage}
                onNavigate={navigate}
                onRequestQuote={handleSelectService}
              />
              <ContactAndQuote
                initialService={selectedServiceForQuote}
                initialLocality={selectedLocalityForQuote}
              />
            </>
          )}

          {isNotFound && <NotFoundPage onNavigate={navigate} />}
        </main>

        {/* Footer */}
        <Footer onNavigate={navigate} />

        {/* Floating Call, WhatsApp & Email Action Buttons */}
        <FloatingActions />
      </div>
    </div>
  );
}
