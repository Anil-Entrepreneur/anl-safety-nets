import React from "react";
import { ArrowLeft, Phone, ShieldAlert, ChevronRight } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";
import { LANDING_PAGES } from "../config/pages";
import { trackPhoneClick } from "../utils/analytics";

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  const popularLinks = LANDING_PAGES.slice(0, 6);

  return (
    <section className="pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider mb-5">
          <ShieldAlert className="h-4 w-4 text-primary" />
          <span>404 – Page Not Found</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight mb-4">
          Sorry, This Page Could Not Be Found
        </h1>

        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          The link you visited may have moved or is unavailable. Return to ANL Safety Nets Tambaram or explore our balcony safety net, pigeon protection, and invisible grill pages below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary to-orange-500 text-white font-bold text-sm shadow-lg shadow-orange-500/20 hover:scale-102 transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go to Homepage</span>
          </a>

          <a
            href={BUSINESS_CONFIG.callUrl}
            onClick={() => trackPhoneClick("404_page")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 font-bold text-sm hover:bg-orange-50 transition-all"
          >
            <Phone className="h-4 w-4 text-primary" />
            <span>Call {BUSINESS_CONFIG.displayPhone}</span>
          </a>
        </div>

        <div className="text-left bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <h2 className="text-lg font-display font-bold text-slate-900 mb-4">
            Popular Safety Net Services in Tambaram
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {popularLinks.map((item) => (
              <a
                key={item.slug}
                href={item.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.slug);
                }}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-orange-50 border border-slate-100 text-sm font-semibold text-slate-800 hover:text-primary transition-colors"
              >
                <span>{item.shortLabel}</span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
