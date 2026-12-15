import React from "react";
import {
  Phone,
  MessageSquare,
  CheckCircle2,
  MapPin,
  ChevronRight,
  HelpCircle,
  ArrowLeft,
  ShieldCheck
} from "lucide-react";
import { LandingPageData, LANDING_PAGES } from "../config/pages";
import { BUSINESS_CONFIG } from "../config/business";
import { OptimizedImage } from "./OptimizedImage";
import { trackPhoneClick, trackWhatsAppClick } from "../utils/analytics";

interface LandingPageViewProps {
  page: LandingPageData;
  onNavigate: (path: string) => void;
  onRequestQuote: (service: string, locality: string) => void;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({
  page,
  onNavigate,
  onRequestQuote
}) => {
  const relatedPages = page.relatedSlugs
    .map((slug) => LANDING_PAGES.find((p) => p.slug === slug))
    .filter((p): p is LandingPageData => Boolean(p));

  const whatsappUrl = BUSINESS_CONFIG.getWhatsAppMessageUrl(
    `Hello ANL Safety Nets, I am interested in ${page.shortLabel} (${page.areaName}). Please share quotation details.`
  );

  return (
    <article className="pt-28 pb-12 sm:pt-36 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 mb-6"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="hover:text-primary font-medium transition-colors"
          >
            Home
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <a
            href="/safety-nets-in-tambaram"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/safety-nets-in-tambaram");
            }}
            className="hover:text-primary font-medium transition-colors"
          >
            {page.pageType === "service" ? "Services in Tambaram" : "Service Areas"}
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-slate-900 font-semibold">{page.shortLabel}</span>
        </nav>

        {/* Hero Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/90 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span>{page.eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-display font-extrabold text-slate-900 tracking-tight leading-[1.2] mb-5">
              {page.h1}
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-7">
              {page.intro}
            </p>

            {/* Primary Conversion Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onRequestQuote(page.defaultServiceForForm, page.defaultLocalityForForm)
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-primary to-orange-500 hover:from-primary-hover hover:to-orange-600 rounded-xl shadow-lg shadow-orange-500/25 transition-all hover:scale-102 cursor-pointer"
              >
                <ShieldCheck className="h-5 w-5" />
                <span>Request a Free Quote</span>
              </button>

              <a
                href={BUSINESS_CONFIG.callUrl}
                onClick={() => trackPhoneClick(`landing_hero_${page.slug}`)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-bold text-slate-800 bg-white hover:bg-orange-50 border border-slate-200 rounded-xl shadow-sm transition-all"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span>Call {BUSINESS_CONFIG.displayPhone}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick(`landing_hero_${page.slug}`, page.shortLabel)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-all"
              >
                <MessageSquare className="h-4 w-4 text-emerald-600" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 aspect-[4/3]">
              <OptimizedImage
                src={page.image}
                alt={page.imageAlt}
                width={page.imageWidth}
                height={page.imageHeight}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Detailed Service / Local Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 mb-5">
              {page.sectionHeading}
            </h2>
            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
              {page.detailedParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-orange-100 shadow-sm">
              <h2 className="text-lg font-display font-bold text-slate-900 mb-4">
                {page.specificationsHeading}
              </h2>
              <ul className="space-y-3">
                {page.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-md">
              <h3 className="text-base font-display font-bold mb-3">
                {page.applicationsHeading}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {page.applications.map((app, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm mb-14">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 mb-5 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            <span>Frequently Asked Questions – {page.shortLabel}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {page.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-100"
              >
                <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base mb-2">
                  {faq.q}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Services & Nearby Areas (Structured Internal Linking) */}
        {relatedPages.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 mb-5">
              Explore Related Services &amp; Nearby Service Areas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedPages.map((rel) => (
                <a
                  key={rel.slug}
                  href={rel.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(rel.slug);
                  }}
                  className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-primary/50 hover:shadow-md transition-all flex items-center justify-between group"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 block mb-0.5">
                      {rel.pageType === "service" ? "Safety Net Service" : "Local Service Area"}
                    </span>
                    <span className="font-display font-bold text-slate-900 group-hover:text-primary transition-colors text-sm sm:text-base">
                      {rel.shortLabel}
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-primary shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="pt-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to ANL Safety Nets Homepage</span>
          </a>
        </div>
      </div>
    </article>
  );
};
