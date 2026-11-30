import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { ConsentProvider } from './site/consent';
import { CookieConsent } from './site/CookieConsent';
import { SiteLayout } from './site/SiteLayout';
import { AboutPage } from './site/pages/AboutPage';
import { CookiesPage } from './site/pages/CookiesPage';
import { FreeInvoicePage } from './site/pages/FreeInvoicePage';
import { GstInvoicePage } from './site/pages/GstInvoicePage';
import { HomePage } from './site/pages/HomePage';
import { HowItWorksPage } from './site/pages/HowItWorksPage';
import { InvoiceFormatPage } from './site/pages/InvoiceFormatPage';
import { NotFoundPage } from './site/pages/NotFoundPage';
import { PrivacyPage } from './site/pages/PrivacyPage';
import { TermsPage } from './site/pages/TermsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function AppRouter() {
  return (
    <HelmetProvider>
      <ConsentProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route element={<SiteLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/gst-invoice-generator" element={<GstInvoicePage />} />
              <Route path="/free-invoice-generator" element={<FreeInvoicePage />} />
              <Route path="/invoice-format" element={<InvoiceFormatPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/cookies" element={<CookiesPage />} />
            </Route>
            <Route path="/app" element={<App />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <CookieConsent />
        </BrowserRouter>
      </ConsentProvider>
    </HelmetProvider>
  );
}
